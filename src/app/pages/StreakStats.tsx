import { useEffect, useState } from "react";
import { IconFlame } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";
import { api, type DailyStat } from "../api";
import { useApp } from "../store";

const WEEKS = 12;
const MONTH_ABBR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmtIso(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

interface Cell {
  date: Date;
  iso: string;
  active: boolean;
}

function buildWeeks(activeDays: Set<string>): Cell[][] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(today);
  start.setDate(start.getDate() - (WEEKS * 7 - 1));
  // Back up to the Monday on/before start, so full weeks line up as columns.
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));

  const cells: Cell[] = [];
  const cursor = new Date(start);
  while (cursor <= today) {
    const iso = fmtIso(cursor);
    cells.push({ date: new Date(cursor), iso, active: activeDays.has(iso) });
    cursor.setDate(cursor.getDate() + 1);
  }

  const weeks: Cell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export function StreakStats() {
  const { user } = useApp();
  const [days, setDays] = useState<DailyStat[] | null>(null);

  useEffect(() => {
    api
      .getStats()
      .then((r) => setDays(r.days))
      .catch(() => setDays([]));
  }, []);

  if (!user) return null;

  const activeDays = new Set((days ?? []).map((d) => d.day));
  const weeks = buildWeeks(activeDays);
  const today = fmtIso(new Date());

  let lastMonth = -1;
  const monthLabels = weeks.map((week) => {
    const m = week[0].date.getMonth();
    if (m === lastMonth) return "";
    lastMonth = m;
    return MONTH_ABBR[m];
  });

  return (
    <div className="page stats-page">
      <PageHeader title="Day streak" />

      <section className="stats-row">
        <div className="stat-chip">
          <span className="stat-icon"><IconFlame /></span>
          <b>{user.streak}</b>
          <span className="stat-label">current</span>
        </div>
        <div className="stat-chip">
          <span className="stat-icon"><IconFlame /></span>
          <b>{user.bestStreak}</b>
          <span className="stat-label">best</span>
        </div>
      </section>

      <div className="card">
        {days === null ? (
          <p className="stats-empty">Loading…</p>
        ) : (
          <div className="streak-grid">
            {weeks.map((week, wi) => (
              <div className="streak-week" key={wi}>
                <span className="streak-month-label">{monthLabels[wi]}</span>
                {week.map((cell) => (
                  <span
                    key={cell.iso}
                    className={`streak-cell ${cell.active ? "streak-active" : ""} ${
                      cell.iso === today ? "streak-today" : ""
                    }`}
                    title={cell.iso}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
