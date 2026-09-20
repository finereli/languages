import { Hono } from "hono";
import type { AppContext, Env } from "./types";
import { authRoutes } from "./auth";
import { SESSION_COOKIE, readCookie, verifySession } from "./session";
import { synthesize } from "./tts";
import { createCheckoutSession, verifyStripeSignature, type StripeWebhookEvent } from "./stripe";

function isTesterEmail(env: Env, email: string): boolean {
  return (env.TESTER_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
    .includes(email.toLowerCase());
}

const app = new Hono<AppContext>();

app.route("/api/auth", authRoutes);

app.get("/api/config", (c) =>
  c.json({
    googleConfigured: Boolean(c.env.GOOGLE_CLIENT_ID),
    devLogin: c.env.DEV_LOGIN === "1",
  })
);

// Public: funnel instrumentation for the ad test. No auth - most of the
// funnel (landing, first exercise) happens before anyone signs in.
app.post("/api/event", async (c) => {
  const body = await c.req.json<{
    anonId?: string;
    type?: string;
    utmSource?: string;
    utmCampaign?: string;
    utmContent?: string;
  }>().catch(() => ({}) as Record<string, never>);
  const anonId = String(body.anonId ?? "").slice(0, 64);
  const type = String(body.type ?? "").slice(0, 40);
  if (!anonId || !type) return c.json({ error: "anonId and type required" }, 400);

  const token = readCookie(c.req.header("Cookie"), SESSION_COOKIE);
  const session = token ? await verifySession(token, c.env.SESSION_SECRET) : null;

  await c.env.DB.prepare(
    `INSERT INTO funnel_events (anon_id, user_id, type, utm_source, utm_campaign, utm_content)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6)`
  )
    .bind(
      anonId,
      session?.uid ?? null,
      type,
      body.utmSource?.slice(0, 100) ?? null,
      body.utmCampaign?.slice(0, 100) ?? null,
      body.utmContent?.slice(0, 100) ?? null
    )
    .run();

  return c.json({ ok: true });
});

// Public: Stripe calls this directly, no session cookie. Signature-verified
// against the raw body instead.
app.post("/api/stripe/webhook", async (c) => {
  const raw = await c.req.text();
  const ok = c.env.STRIPE_WEBHOOK_SECRET
    ? await verifyStripeSignature(raw, c.req.header("Stripe-Signature"), c.env.STRIPE_WEBHOOK_SECRET)
    : false;
  if (!ok) return c.json({ error: "invalid signature" }, 400);

  const event = JSON.parse(raw) as StripeWebhookEvent;
  if (event.type === "checkout.session.completed") {
    const meta = event.data.object.metadata ?? {};
    const uid = Number(meta.uid);
    if (uid) {
      await c.env.DB.prepare("UPDATE users SET unlocked = 1 WHERE id = ?1").bind(uid).run();
      await c.env.DB.prepare(
        `INSERT INTO funnel_events (anon_id, user_id, type, utm_source, utm_campaign, utm_content)
         VALUES (?1, ?2, 'unlock', ?3, ?4, ?5)`
      )
        .bind(meta.anon_id || "unknown", uid, meta.utm_source || null, meta.utm_campaign || null, meta.utm_content || null)
        .run();
    }
  }
  return c.json({ ok: true });
});

// Everything below requires a valid session.
app.use("/api/*", async (c, next) => {
  const token = readCookie(c.req.header("Cookie"), SESSION_COOKIE);
  const session = token ? await verifySession(token, c.env.SESSION_SECRET) : null;
  if (!session) return c.json({ error: "unauthorized" }, 401);
  c.set("session", session);
  await next();
});

app.get("/api/me", async (c) => {
  const { uid } = c.get("session");
  const user = await c.env.DB.prepare(
    "SELECT id, email, name, picture, show_hebrew, show_russian, show_bulgarian, xp, streak, best_streak, last_active_day, unlocked, is_guest FROM users WHERE id = ?1"
  )
    .bind(uid)
    .first<{
      id: number;
      email: string;
      name: string;
      picture: string;
      show_hebrew: number;
      show_russian: number;
      show_bulgarian: number;
      xp: number;
      streak: number;
      best_streak: number;
      last_active_day: string | null;
      unlocked: number;
      is_guest: number;
    }>();
  if (!user) return c.json({ error: "user not found" }, 401);

  const progress = await c.env.DB.prepare(
    "SELECT lesson_id, next_item, total_items, correct, wrong, completed_at FROM lesson_progress WHERE user_id = ?1"
  )
    .bind(uid)
    .all<{
      lesson_id: string;
      next_item: number;
      total_items: number;
      correct: number;
      wrong: number;
      completed_at: string | null;
    }>();

  return c.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      picture: user.picture,
      showHebrew: user.show_hebrew === 1,
      showRussian: user.show_russian === 1,
      showBulgarian: user.show_bulgarian === 1,
      xp: user.xp,
      streak: user.streak,
      bestStreak: user.best_streak,
      lastActiveDay: user.last_active_day,
      unlocked: user.unlocked === 1,
      isGuest: user.is_guest === 1,
      isTester: isTesterEmail(c.env, user.email),
    },
    progress: progress.results.map((p) => ({
      lessonId: p.lesson_id,
      nextItem: p.next_item,
      totalItems: p.total_items,
      correct: p.correct,
      wrong: p.wrong,
      completedAt: p.completed_at,
    })),
  });
});

app.get("/api/stats", async (c) => {
  const { uid } = c.get("session");
  const rows = await c.env.DB.prepare(
    "SELECT day, xp FROM daily_stats WHERE user_id = ?1 ORDER BY day ASC"
  )
    .bind(uid)
    .all<{ day: string; xp: number }>();
  return c.json({ days: rows.results ?? [] });
});

function previousDay(isoDay: string): string {
  const d = new Date(`${isoDay}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

app.post("/api/progress", async (c) => {
  const { uid } = c.get("session");
  const body = await c.req.json<{
    lessonId?: string;
    nextItem?: number;
    totalItems?: number;
    correctDelta?: number;
    wrongDelta?: number;
    xpDelta?: number;
    completed?: boolean;
    day?: string;
    item?: { index: number; type: string; outcome: string; attempts: number; hintUsed: boolean };
  }>();

  const lessonId = String(body.lessonId ?? "");
  if (!lessonId) return c.json({ error: "lessonId required" }, 400);

  // Modules 0-1 are free; everything else requires the one-time unlock.
  // Enforced server-side so bypassing the UI can't save paid-content
  // progress without paying - even though the lesson text itself still
  // ships in the client bundle.
  if (!/^m[01]l/.test(lessonId)) {
    const row = await c.env.DB.prepare("SELECT unlocked FROM users WHERE id = ?1")
      .bind(uid)
      .first<{ unlocked: number }>();
    if (!row?.unlocked) return c.json({ error: "locked" }, 403);
  }

  const nextItem = Math.max(0, Math.floor(Number(body.nextItem ?? 0)));
  const totalItems = Math.max(0, Math.floor(Number(body.totalItems ?? 0)));
  const correctDelta = Math.min(50, Math.max(0, Math.floor(Number(body.correctDelta ?? 0))));
  const wrongDelta = Math.min(50, Math.max(0, Math.floor(Number(body.wrongDelta ?? 0))));
  const xpDelta = Math.min(200, Math.max(0, Math.floor(Number(body.xpDelta ?? 0))));
  // The client sends its local calendar date so streaks follow the user's timezone.
  const day = /^\d{4}-\d{2}-\d{2}$/.test(String(body.day))
    ? String(body.day)
    : new Date().toISOString().slice(0, 10);

  const batch = [
    c.env.DB.prepare(
      `INSERT INTO lesson_progress (user_id, lesson_id, next_item, total_items, correct, wrong, completed_at, updated_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, CASE WHEN ?7 THEN datetime('now') ELSE NULL END, datetime('now'))
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET
         next_item = MAX(lesson_progress.next_item, ?3),
         total_items = ?4,
         correct = lesson_progress.correct + ?5,
         wrong = lesson_progress.wrong + ?6,
         completed_at = COALESCE(lesson_progress.completed_at, CASE WHEN ?7 THEN datetime('now') ELSE NULL END),
         updated_at = datetime('now')`
    ).bind(uid, lessonId, nextItem, totalItems, correctDelta, wrongDelta, body.completed ? 1 : 0),
  ];

  if (body.item) {
    batch.push(
      c.env.DB.prepare(
        `INSERT INTO item_attempts (user_id, lesson_id, item_index, item_type, outcome, attempts, hint_used)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`
      ).bind(uid, lessonId, body.item.index, body.item.type, body.item.outcome, body.item.attempts, body.item.hintUsed ? 1 : 0)
    );
  }

  // Same day value that drives the streak below, so the stats calendar/graph can never disagree with it.
  batch.push(
    c.env.DB.prepare(
      `INSERT INTO daily_stats (user_id, day, xp) VALUES (?1, ?2, ?3)
       ON CONFLICT(user_id, day) DO UPDATE SET xp = daily_stats.xp + excluded.xp`
    ).bind(uid, day, xpDelta)
  );

  await c.env.DB.batch(batch);

  const user = await c.env.DB.prepare(
    "SELECT xp, streak, best_streak, last_active_day FROM users WHERE id = ?1"
  )
    .bind(uid)
    .first<{ xp: number; streak: number; best_streak: number; last_active_day: string | null }>();
  if (!user) return c.json({ error: "user not found" }, 401);

  let streak = user.streak;
  if (user.last_active_day !== day) {
    streak = user.last_active_day === previousDay(day) ? user.streak + 1 : 1;
  } else if (streak === 0) {
    streak = 1;
  }
  const bestStreak = Math.max(user.best_streak, streak);
  const xp = user.xp + xpDelta;

  await c.env.DB.prepare(
    "UPDATE users SET xp = ?2, streak = ?3, best_streak = ?4, last_active_day = ?5 WHERE id = ?1"
  )
    .bind(uid, xp, streak, bestStreak, day)
    .run();

  return c.json({ xp, streak, bestStreak });
});

app.post("/api/progress/reset", async (c) => {
  const { uid } = c.get("session");
  const body = await c.req.json<{ lessonId?: string }>();
  const lessonId = String(body.lessonId ?? "");
  if (!lessonId) return c.json({ error: "lessonId required" }, 400);

  await c.env.DB.prepare(
    `UPDATE lesson_progress
     SET next_item = 0, correct = 0, wrong = 0, completed_at = NULL, updated_at = datetime('now')
     WHERE user_id = ?1 AND lesson_id = ?2`
  )
    .bind(uid, lessonId)
    .run();

  return c.json({ ok: true });
});

app.post("/api/settings", async (c) => {
  const { uid } = c.get("session");
  const body = await c.req.json<{ showHebrew?: boolean; showRussian?: boolean; showBulgarian?: boolean }>();
  const sets: string[] = [];
  const vals: (number | string)[] = [uid];
  let idx = 2;
  if (body.showHebrew !== undefined) {
    sets.push(`show_hebrew = ?${idx}`);
    vals.push(body.showHebrew ? 1 : 0);
    idx++;
  }
  if (body.showRussian !== undefined) {
    sets.push(`show_russian = ?${idx}`);
    vals.push(body.showRussian ? 1 : 0);
    idx++;
  }
  if (body.showBulgarian !== undefined) {
    sets.push(`show_bulgarian = ?${idx}`);
    vals.push(body.showBulgarian ? 1 : 0);
    idx++;
  }
  if (sets.length > 0) {
    await c.env.DB.prepare(`UPDATE users SET ${sets.join(", ")} WHERE id = ?1`)
      .bind(...vals)
      .run();
  }
  return c.json({ ok: true });
});

app.post("/api/tts", async (c) => {
  const body = await c.req.json<{ text?: string }>();
  return synthesize(c.env, String(body.text ?? ""));
});

app.post("/api/checkout", async (c) => {
  const { uid, email } = c.get("session");
  const guestRow = await c.env.DB.prepare("SELECT is_guest FROM users WHERE id = ?1")
    .bind(uid)
    .first<{ is_guest: number }>();
  if (guestRow?.is_guest) return c.json({ error: "sign in first" }, 403);

  const body = await c.req.json<{
    anonId?: string;
    utmSource?: string;
    utmCampaign?: string;
    utmContent?: string;
  }>().catch(() => ({}) as Record<string, never>);

  const result = await createCheckoutSession(c.env, {
    uid,
    email,
    origin: new URL(c.req.url).origin,
    anonId: String(body.anonId ?? "unknown"),
    utmSource: body.utmSource,
    utmCampaign: body.utmCampaign,
    utmContent: body.utmContent,
  });
  if ("error" in result) return c.json(result, 502);

  await c.env.DB.prepare(
    `INSERT INTO funnel_events (anon_id, user_id, type, utm_source, utm_campaign, utm_content)
     VALUES (?1, ?2, 'checkout_started', ?3, ?4, ?5)`
  )
    .bind(body.anonId || "unknown", uid, body.utmSource ?? null, body.utmCampaign ?? null, body.utmContent ?? null)
    .run();

  return c.json(result);
});

// Tester-only: lets a tagged email re-run the paywall flow on the same
// real account instead of needing a fresh signup for every test.
app.post("/api/tester/relock", async (c) => {
  const { uid, email } = c.get("session");
  if (!isTesterEmail(c.env, email)) return c.json({ error: "not a tester" }, 403);
  await c.env.DB.prepare("UPDATE users SET unlocked = 0 WHERE id = ?1").bind(uid).run();
  return c.json({ ok: true });
});

app.get("/api/tester/funnel", async (c) => {
  const { email } = c.get("session");
  if (!isTesterEmail(c.env, email)) return c.json({ error: "not a tester" }, 403);
  const byType = await c.env.DB.prepare(
    "SELECT type, COUNT(*) as n FROM funnel_events GROUP BY type ORDER BY n DESC"
  ).all<{ type: string; n: number }>();
  const byCampaign = await c.env.DB.prepare(
    `SELECT COALESCE(utm_campaign, '(none)') as campaign, type, COUNT(*) as n
     FROM funnel_events GROUP BY campaign, type ORDER BY campaign, n DESC`
  ).all<{ campaign: string; type: string; n: number }>();
  return c.json({ byType: byType.results ?? [], byCampaign: byCampaign.results ?? [] });
});

app.all("/api/*", (c) => c.json({ error: "not found" }, 404));

export default app;
