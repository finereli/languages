import { Link } from "react-router-dom";
import { course } from "@course/course";
import { allLessons, firstIncompleteIndex, lessonOrder, modules } from "../../content";
import { IconArrowRight, IconCheck, IconFlame, IconStar, IconTrophy } from "../components/Icons";
import { levelForXp, useApp } from "../store";
import { renderInline } from "../components/Rich";

export function Home() {
  const { user, progress } = useApp();
  if (!user) return null;
  const level = levelForXp(user.xp);

  const isCompleted = (id: string) => Boolean(progress.get(id)?.completedAt);
  const frontier = firstIncompleteIndex(isCompleted);
  const courseComplete = frontier >= allLessons.length;
  const atFrontier = courseComplete ? null : allLessons[frontier];
  const resumeProgress = atFrontier ? progress.get(atFrontier.id) : undefined;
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
          <b>{level.title}</b>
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

      {courseComplete ? (
        <div className="continue-card continue-done">
          <div>
            <div className="continue-kicker">Course complete</div>
            <div className="continue-title">Review anything below - {course.phrases.bravo}</div>
          </div>
        </div>
      ) : (
        atFrontier && (
          <Link to={`/lesson/${atFrontier.id}`} className="continue-card">
            <div>
              <div className="continue-kicker">
                {started ? "Continue where you left off" : completedCount === 0 ? "Start here" : "Up next"}
              </div>
              <div className="continue-title">{renderInline(atFrontier.title, "ct")}</div>
              {atFrontier.subtitle && <div className="continue-sub">{renderInline(atFrontier.subtitle, "cs")}</div>}
            </div>
            <span className="continue-arrow" aria-hidden><IconArrowRight size={24} /></span>
          </Link>
        )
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
                const idx = lessonOrder.get(lesson.id) ?? -1;
                // Not reached yet: the course builds lesson on lesson.
                const orderLocked = !completed && idx > frontier;

                if (orderLocked) {
                  return (
                    <div key={lesson.id} className="lesson-row lesson-disabled">
                      <span className="lesson-status" aria-hidden />
                      <span className="lesson-titles">
                        <span className="lesson-title">{renderInline(lesson.title, "lt")}</span>
                        {lesson.subtitle && <span className="lesson-sub">{renderInline(lesson.subtitle, "ls")}</span>}
                      </span>
                    </div>
                  );
                }

                return (
                  <Link
                    key={lesson.id}
                    to={`/lesson/${lesson.id}`}
                    className="lesson-row"
                  >
                    <span
                      className={`lesson-status ${completed ? "done" : inProgress ? "part" : ""}`}
                      aria-hidden
                    >
                      {completed ? (
                        <IconCheck size={14} />
                      ) : inProgress ? (
                        "…"
                      ) : (
                        ""
                      )}
                    </span>
                    <span className="lesson-titles">
                      <span className="lesson-title">{renderInline(lesson.title, "lt")}</span>
                      {lesson.subtitle && <span className="lesson-sub">{renderInline(lesson.subtitle, "ls")}</span>}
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
