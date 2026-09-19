import { Link } from "react-router-dom";
import { allLessons, isFreeLesson, modules } from "../../content";
import { IconArrowRight, IconCheck, IconFlame, IconLock, IconStar, IconTrophy } from "../components/Icons";
import { levelForXp, useApp } from "../store";

export function Home() {
  const { user, progress } = useApp();
  if (!user) return null;
  const level = levelForXp(user.xp);

  const reachable = user.unlocked ? allLessons : allLessons.filter((l) => isFreeLesson(l.id));
  const firstUnfinished = reachable.find((l) => !progress.get(l.id)?.completedAt) ?? null;
  const resumeProgress = firstUnfinished ? progress.get(firstUnfinished.id) : undefined;
  const started = (resumeProgress?.nextItem ?? 0) > 0 && !resumeProgress?.completedAt;
  const completedCount = allLessons.filter((l) => progress.get(l.id)?.completedAt).length;

  return (
    <div className="page home">
      <section className="stats-row">
        <Link to="/stats/streak" className="stat-chip" title="Day streak">
          <span className="stat-icon"><IconFlame /></span>
          <b>{user.streak}</b>
          <span className="stat-label">day streak</span>
        </Link>
        <Link to="/stats/xp" className="stat-chip" title="Experience points">
          <span className="stat-icon"><IconStar /></span>
          <b>{user.xp}</b>
          <span className="stat-label">XP</span>
        </Link>
        <Link to="/stats/level" className="stat-chip" title={`Level ${level.index}: ${level.titleEn}`}>
          <span className="stat-icon"><IconTrophy /></span>
          <b>{level.titleBg}</b>
          <span className="stat-label">{level.titleEn}</span>
        </Link>
      </section>

      {level.ceil !== null && (
        <div className="level-bar" aria-hidden>
          <div
            className="level-bar-fill"
            style={{ width: `${Math.min(100, ((user.xp - level.floor) / (level.ceil - level.floor)) * 100)}%` }}
          />
        </div>
      )}

      {firstUnfinished ? (
        <Link to={`/lesson/${firstUnfinished.id}`} className="continue-card">
          <div>
            <div className="continue-kicker">
              {completedCount === allLessons.length
                ? "Course complete — review anything"
                : started
                  ? "Continue where you left off"
                  : completedCount === 0
                    ? "Start here"
                    : "Up next"}
            </div>
            <div className="continue-title">{firstUnfinished.title}</div>
            {firstUnfinished.subtitle && (
              <div className="continue-sub">{firstUnfinished.subtitle}</div>
            )}
          </div>
          <span className="continue-arrow" aria-hidden><IconArrowRight size={24} /></span>
        </Link>
      ) : (
        <Link to="/unlock" className="continue-card">
          <div>
            <div className="continue-kicker">Modules 0-1 complete</div>
            <div className="continue-title">Unlock the rest of the course</div>
            <div className="continue-sub">$29 once - wanting, having, people, time, and a full reading passage</div>
          </div>
          <span className="continue-arrow" aria-hidden><IconArrowRight size={24} /></span>
        </Link>
      )}

      {modules.map((mod) => {
        const done = mod.lessons.filter((l) => progress.get(l.id)?.completedAt).length;
        return (
          <section key={mod.id} className="module">
            <header className="module-header">
              <h2>{mod.title}</h2>
              <span className="module-count">
                {done}/{mod.lessons.length}
              </span>
            </header>
            <p className="module-blurb">{mod.blurb}</p>
            <div className="lesson-list">
              {mod.lessons.map((lesson) => {
                const p = progress.get(lesson.id);
                const completed = Boolean(p?.completedAt);
                const inProgress = !completed && (p?.nextItem ?? 0) > 0;
                const locked = !user.unlocked && !isFreeLesson(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    to={locked ? "/unlock" : `/lesson/${lesson.id}`}
                    className={`lesson-row${locked ? " lesson-locked" : ""}`}
                  >
                    <span
                      className={`lesson-status ${completed ? "done" : inProgress ? "part" : ""}`}
                      aria-hidden
                    >
                      {locked ? (
                        <IconLock size={14} />
                      ) : completed ? (
                        <IconCheck size={14} />
                      ) : inProgress ? (
                        "…"
                      ) : (
                        ""
                      )}
                    </span>
                    <span className="lesson-titles">
                      <span className="lesson-title">{lesson.title}</span>
                      {lesson.subtitle && <span className="lesson-sub">{lesson.subtitle}</span>}
                    </span>
                    {inProgress && p && (
                      <span className="lesson-pct">
                        {Math.round((p.nextItem / lesson.items.length) * 100)}%
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
