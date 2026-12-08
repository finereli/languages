import { Hono } from "hono";
import type { AppContext, Env } from "./types";
import { verifyLoginToken } from "./finereli-login";
import {
  SESSION_TTL_SECONDS,
  sessionCookieName,
  readCookie,
  sessionCookie,
  signSession,
  verifySession,
} from "./session";

const stateCookie = (env: Env) => `${env.APP_ID}_login_state`;

function randomHex(bytes: number): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Three cases, in order:
// 1. This Google account already has a row (returning login) - update and
//    use it. A guest session riding along on the same browser is left
//    behind; it holds at most a lesson or two of progress.
// 2. No row for this Google account yet, but the browser is currently a
//    guest session - graduate that same row in place (attach the real
//    identity, clear is_guest) so its id, progress, xp and streak carry
//    over untouched. This is the whole point of guest mode.
// 3. Neither - a fresh row.
async function upsertUser(
  env: Env,
  sub: string,
  email: string,
  name: string,
  picture: string,
  guestUid?: number
): Promise<number> {
  const existing = await env.DB.prepare("SELECT id FROM users WHERE google_sub = ?1")
    .bind(sub)
    .first<{ id: number }>();
  if (existing) {
    await env.DB.prepare("UPDATE users SET email = ?2, name = ?3, picture = ?4 WHERE id = ?1")
      .bind(existing.id, email, name, picture)
      .run();
    return existing.id;
  }

  if (guestUid) {
    const guest = await env.DB.prepare("SELECT id FROM users WHERE id = ?1 AND is_guest = 1")
      .bind(guestUid)
      .first<{ id: number }>();
    if (guest) {
      await env.DB.prepare(
        "UPDATE users SET google_sub = ?2, email = ?3, name = ?4, picture = ?5, is_guest = 0 WHERE id = ?1"
      )
        .bind(guestUid, sub, email, name, picture)
        .run();
      return guestUid;
    }
  }

  const row = await env.DB.prepare(
    `INSERT INTO users (google_sub, email, name, picture) VALUES (?1, ?2, ?3, ?4) RETURNING id`
  )
    .bind(sub, email, name, picture)
    .first<{ id: number }>();
  if (!row) throw new Error("failed to insert user");
  return row.id;
}

async function createGuestUser(env: Env): Promise<number> {
  const row = await env.DB.prepare(
    `INSERT INTO users (google_sub, email, name, picture, is_guest) VALUES (?1, '', 'Guest', '', 1) RETURNING id`
  )
    .bind(`guest:${randomHex(16)}`)
    .first<{ id: number }>();
  if (!row) throw new Error("failed to create guest user");
  return row.id;
}

function currentSessionUid(env: Env, cookieHeader: string | undefined): Promise<number | undefined> {
  const token = readCookie(cookieHeader, sessionCookieName(env.APP_ID));
  if (!token) return Promise.resolve(undefined);
  return verifySession(token, env.SESSION_SECRET).then((s) => s?.uid);
}

async function issueSession(
  c: { env: Env; req: { url: string } },
  uid: number,
  email: string,
  name: string,
  picture: string
): Promise<string> {
  const token = await signSession(
    { uid, email, name, picture, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS },
    c.env.SESSION_SECRET
  );
  const secure = new URL(c.req.url).protocol === "https:";
  return sessionCookie(c.env.APP_ID, token, SESSION_TTL_SECONDS, secure);
}

export const authRoutes = new Hono<AppContext>();

// Sign-in goes through login.finereli.com, the shared Google sign-in for
// every finereli app, so a course needs no Google client of its own. Its
// token's sub is the Google account id, the same value google_sub has always
// held, so accounts made with a course's own Google client carry over.
//
// /login sends the browser there with a one-time nonce in the return URL
// (and in a cookie), so a forged callback with someone else's code fails.
// /callback redeems the code server to server, checks the token against the
// service's public keys and this course's origin, then issues the course's
// own session cookie exactly as before.
const loginOrigin = (env: Env) => env.LOGIN_ORIGIN || "https://login.finereli.com";

authRoutes.get("/login", (c) => {
  const origin = new URL(c.req.url).origin;
  const nonce = randomHex(16);
  const start = new URL("/start", loginOrigin(c.env));
  start.searchParams.set("return", `${origin}/api/auth/callback?s=${nonce}`);
  start.searchParams.set("prompt", "select_account");
  c.header(
    "Set-Cookie",
    `${stateCookie(c.env)}=${nonce}; Path=/api/auth; HttpOnly; SameSite=Lax; Max-Age=600${
      origin.startsWith("https") ? "; Secure" : ""
    }`
  );
  return c.redirect(start.toString());
});

authRoutes.get("/callback", async (c) => {
  const url = new URL(c.req.url);
  const code = url.searchParams.get("finereli_code");
  const nonce = url.searchParams.get("s");
  const expected = readCookie(c.req.header("Cookie"), stateCookie(c.env));
  if (!nonce || !expected || nonce !== expected) {
    return c.text("Sign-in expired. Please try again.", 400);
  }
  if (!code) return c.redirect("/"); // cancelled at the login service

  const res = await fetch(`${loginOrigin(c.env)}/exchange`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  }).catch(() => null);
  const body = res?.ok ? ((await res.json()) as { token?: string }) : null;
  const claims = body?.token
    ? await verifyLoginToken(body.token, { audience: url.origin, issuer: loginOrigin(c.env) })
    : null;
  if (!claims?.sub) return c.text("Sign-in was not accepted. Please try again.", 502);
  const { sub, email = "" } = claims;
  const name = claims.name || email;
  const picture = claims.picture || "";

  // If this browser already holds a guest session, graduate it into the
  // real account instead of starting a second one, so anything done as a
  // guest (progress, xp, streak) survives signing in.
  const guestUid = await currentSessionUid(c.env, c.req.header("Cookie"));
  const uid = await upsertUser(c.env, sub, email, name, picture, guestUid);
  const cookie = await issueSession(c, uid, email, name, picture);
  c.header("Set-Cookie", cookie, { append: true });
  c.header("Set-Cookie", `${stateCookie(c.env)}=; Path=/api/auth; HttpOnly; Max-Age=0`, { append: true });
  return c.redirect("/");
});

// Local development helper: sign in without Google. Enabled only when
// DEV_LOGIN=1 (set it in .dev.vars; never set it in production vars).
authRoutes.get("/dev", async (c) => {
  if (c.env.DEV_LOGIN !== "1") return c.text("Not found", 404);
  const guestUid = await currentSessionUid(c.env, c.req.header("Cookie"));
  const uid = await upsertUser(c.env, "dev-user", "dev@example.com", "Dev User", "", guestUid);
  const cookie = await issueSession(c, uid, "dev@example.com", "Dev User", "");
  c.header("Set-Cookie", cookie);
  return c.redirect("/");
});

// A first visit with no session cookie gets a guest account instead of a
// login wall - it's a real users row (is_guest=1) so it reuses progress,
// xp, streaks and settings exactly like a signed-in account. Signing in
// with Google later graduates this same row (see upsertUser).
authRoutes.post("/guest", async (c) => {
  const uid = await createGuestUser(c.env);
  const cookie = await issueSession(c, uid, "", "Guest", "");
  c.header("Set-Cookie", cookie);
  return c.json({ ok: true });
});

authRoutes.post("/logout", (c) => {
  const secure = new URL(c.req.url).protocol === "https:";
  c.header("Set-Cookie", sessionCookie(c.env.APP_ID, "", 0, secure));
  return c.json({ ok: true });
});
