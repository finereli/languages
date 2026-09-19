import { useEffect, useState } from "react";
import { IconStar } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";
import { api, type DailyStat } from "../api";
import { useApp } from "../store";

const VIEW_W = 320;
const VIEW_H = 140;
const PAD_TOP = 12;
const PAD_BOTTOM = 10;

function fmtLabel(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function XpStats() {
  const { user } = useApp();
  const [days, setDays] = useState<DailyStat[] | null>(null);

  useEffect(() => {
    api
      .getStats()
      .then((r) => setDays(r.days))
      .catch(() => setDays([]));
  }, []);

  if (!user) return null;

  let running = 0;
  const series = (days ?? []).map((d) => {
    running += d.xp;
    return { day: d.day, xp: running };
  });
  const hasEnough = series.length >= 2;
  const maxXp = Math.max(1, ...series.map((p) => p.xp));

  const points = series.map((p, i) => ({
    x: hasEnough ? (i / (series.length - 1)) * VIEW_W : 0,
    y: VIEW_H - PAD_BOTTOM - (p.xp / maxXp) * (VIEW_H - PAD_TOP - PAD_BOTTOM),
  }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = hasEnough
    ? `${linePath} L${points[points.length - 1].x.toFixed(1)},${VIEW_H - PAD_BOTTOM} L${points[0].x.toFixed(1)},${VIEW_H - PAD_BOTTOM} Z`
    : "";

  return (
    <div className="page stats-page">
      <PageHeader title="XP growth" />

      <section className="stats-row">
        <div className="stat-chip">
          <span className="stat-icon"><IconStar /></span>
          <b>{user.xp}</b>
          <span className="stat-label">total XP</span>
        </div>
      </section>

      <div className="card">
        {days === null ? (
          <p className="stats-empty">Loading…</p>
        ) : !hasEnough ? (
          <p className="stats-empty">Finish a few more exercises and your growth curve shows up here.</p>
        ) : (
          <>
            <svg className="xp-chart" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="xpFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" className="xp-stop-start" />
                  <stop offset="100%" className="xp-stop-end" />
                </linearGradient>
              </defs>
              <line x1="0" y1={VIEW_H - PAD_BOTTOM} x2={VIEW_W} y2={VIEW_H - PAD_BOTTOM} className="xp-baseline" />
              <path d={areaPath} className="xp-area" fill="url(#xpFill)" />
              <path d={linePath} className="xp-line" fill="none" />
            </svg>
            <div className="xp-range">
              <span>{fmtLabel(series[0].day)}</span>
              <span>{fmtLabel(series[series.length - 1].day)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
