import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { course } from "@course/course";
import { parallels } from "@course/language";
import { api, type AppConfig, type LessonProgress, type ProgressUpdate, type UserInfo } from "./api";

export interface Level {
  index: number;
  title: string;
  titleEn: string;
  floor: number;
  ceil: number | null;
}

export const LEVELS = course.levels;

export function levelForXp(xp: number): Level {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].floor) idx = i;
  }
  return {
    index: idx + 1,
    title: LEVELS[idx].title,
    titleEn: LEVELS[idx].titleEn,
    floor: LEVELS[idx].floor,
    ceil: idx + 1 < LEVELS.length ? LEVELS[idx + 1].floor : null,
  };
}

interface AppState {
  loading: boolean;
  config: AppConfig | null;
  user: UserInfo | null;
  progress: Map<string, LessonProgress>;
  recordProgress: (update: ProgressUpdate) => void;
  resetLesson: (lessonId: string) => void;
  /** Whether a parallel's notes show, falling back to the course default. */
  parallelOn: (code: string) => boolean;
  setParallel: (code: string, on: boolean) => void;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [progress, setProgress] = useState<Map<string, LessonProgress>>(new Map());

  const refresh = useCallback(async () => {
    const [cfg, meFirst] = await Promise.all([
      api.getConfig().catch(() => ({ googleConfigured: false, devLogin: false })),
      api.getMe().catch(() => null),
    ]);
    setConfig(cfg);

    // No session at all yet - become a guest instead of showing a login
    // wall. A guest is a real users row, so this only needs one extra
    // round trip, never a second data model.
    let me = meFirst;
    if (!me) {
      await api.createGuest().catch(() => {});
      me = await api.getMe().catch(() => null);
    }

    if (me) {
      setUser(me.user);
      setProgress(new Map(me.progress.map((p) => [p.lessonId, p])));
    } else {
      setUser(null);
      setProgress(new Map());
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const recordProgress = useCallback((update: ProgressUpdate) => {
    // Optimistic local update; server response reconciles xp/streak.
    setProgress((prev) => {
      const next = new Map(prev);
      const existing = next.get(update.lessonId);
      next.set(update.lessonId, {
        lessonId: update.lessonId,
        nextItem: Math.max(existing?.nextItem ?? 0, update.nextItem),
        totalItems: update.totalItems,
        correct: (existing?.correct ?? 0) + (update.correctDelta ?? 0),
        wrong: (existing?.wrong ?? 0) + (update.wrongDelta ?? 0),
        completedAt:
          existing?.completedAt ?? (update.completed ? new Date().toISOString() : null),
      });
      return next;
    });
    setUser((u) => (u ? { ...u, xp: u.xp + (update.xpDelta ?? 0) } : u));
    api
      .postProgress(update)
      .then((res) =>
        setUser((u) =>
          u ? { ...u, xp: res.xp, streak: res.streak, bestStreak: res.bestStreak } : u
        )
      )
      .catch(() => {
        // Offline or transient failure — local state already reflects the work.
      });
  }, []);

  const parallelOn = useCallback(
    (code: string) => user?.parallels[code] ?? parallels.find((p) => p.code === code)?.defaultOn ?? false,
    [user]
  );

  const setParallel = useCallback((code: string, on: boolean) => {
    setUser((u) => (u ? { ...u, parallels: { ...u.parallels, [code]: on } } : u));
    void api.setParallel(code, on).catch(() => {});
  }, []);

  const resetLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const next = new Map(prev);
      next.delete(lessonId);
      return next;
    });
    api.resetProgress(lessonId).catch(() => {});
  }, []);

  const signOut = useCallback(async () => {
    await api.logout().catch(() => {});
    setUser(null);
    setProgress(new Map());
  }, []);

  const value = useMemo(
    () => ({ loading, config, user, progress, recordProgress, resetLesson, parallelOn, setParallel, signOut, refresh }),
    [loading, config, user, progress, recordProgress, resetLesson, parallelOn, setParallel, signOut, refresh]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp outside AppProvider");
  return ctx;
}
