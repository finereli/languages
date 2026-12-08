import { IconCheck, IconLock, IconTrophy } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";
import { LEVELS, levelForXp, useApp } from "../store";

export function LevelStats() {
  const { user } = useApp();
  if (!user) return null;
  const current = levelForXp(user.xp);

  return (
    <div className="page stats-page">
      <PageHeader title="Levels" />
      <p className="stats-sub">
        {current.titleBg} · {current.titleEn} — {user.xp} XP
      </p>

      <div className="card level-list">
        {LEVELS.map((lvl, i) => {
          const floor = lvl.floor;
          const ceil = i + 1 < LEVELS.length ? LEVELS[i + 1].floor : null;
          const status = user.xp < floor ? "locked" : ceil !== null && user.xp >= ceil ? "done" : "current";
          return (
            <div key={lvl.titleEn} className={`level-row level-${status}`}>
              <span className="level-badge" aria-hidden>
                {status === "locked" ? (
                  <IconLock size={18} />
                ) : status === "done" ? (
                  <IconCheck size={18} />
                ) : (
                  <IconTrophy size={18} />
                )}
              </span>
              <div className="level-info">
                <div className="level-title">
                  {lvl.titleBg} <span className="level-title-en">{lvl.titleEn}</span>
                </div>
                <div className="level-range">
                  {status === "locked"
                    ? `Unlocks at ${floor} XP`
                    : ceil !== null
                      ? `${floor}–${ceil - 1} XP`
                      : `${floor}+ XP`}
                </div>
                {status === "current" && ceil !== null && (
                  <div className="level-bar" aria-hidden>
                    <div
                      className="level-bar-fill"
                      style={{ width: `${Math.min(100, ((user.xp - floor) / (ceil - floor)) * 100)}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
