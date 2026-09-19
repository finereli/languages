export interface UserInfo {
  id: number;
  email: string;
  name: string;
  picture: string;
  showHebrew: boolean;
  showRussian: boolean;
  showBulgarian: boolean;
  xp: number;
  streak: number;
  bestStreak: number;
  lastActiveDay: string | null;
  unlocked: boolean;
}

export interface LessonProgress {
  lessonId: string;
  nextItem: number;
  totalItems: number;
  correct: number;
  wrong: number;
  completedAt: string | null;
}

export interface AppConfig {
  googleConfigured: boolean;
  devLogin: boolean;
}

export interface DailyStat {
  day: string;
  xp: number;
}

export interface ItemAttempt {
  index: number;
  type: string;
  outcome: string;
  attempts: number;
  hintUsed: boolean;
}

export interface ProgressUpdate {
  lessonId: string;
  nextItem: number;
  totalItems: number;
  correctDelta?: number;
  wrongDelta?: number;
  xpDelta?: number;
  completed?: boolean;
  item?: ItemAttempt;
}

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  return res.json() as Promise<T>;
}

function post(path: string, body: unknown): Promise<Response> {
  return fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function localDay(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export const api = {
  getConfig: () => fetch("/api/config").then((r) => json<AppConfig>(r)),

  getMe: async (): Promise<{ user: UserInfo; progress: LessonProgress[] } | null> => {
    const res = await fetch("/api/me");
    if (res.status === 401) return null;
    return json(res);
  },

  postProgress: (update: ProgressUpdate) =>
    post("/api/progress", { ...update, day: localDay() }).then((r) =>
      json<{ xp: number; streak: number; bestStreak: number }>(r)
    ),

  resetProgress: (lessonId: string) =>
    post("/api/progress/reset", { lessonId }).then((r) => json<{ ok: boolean }>(r)),

  getStats: () => fetch("/api/stats").then((r) => json<{ days: DailyStat[] }>(r)),

  setShowHebrew: (showHebrew: boolean) => post("/api/settings", { showHebrew }),
  setShowRussian: (showRussian: boolean) => post("/api/settings", { showRussian }),
  setShowBulgarian: (showBulgarian: boolean) => post("/api/settings", { showBulgarian }),

  checkout: (body: { anonId: string; utmSource?: string; utmCampaign?: string; utmContent?: string }) =>
    post("/api/checkout", body).then((r) => json<{ url?: string; error?: string }>(r)),

  logout: () => post("/api/auth/logout", {}),
};
