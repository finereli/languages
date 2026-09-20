import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../store";
import { useTranslitPref } from "../components/BgInput";
import { PageHeader } from "../components/PageHeader";
import { api, type FunnelStats } from "../api";

export function Settings() {
  const { user, setShowHebrew, setShowRussian, setShowBulgarian, signOut, refresh } = useApp();
  const [translit, setTranslit] = useTranslitPref();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <div className="page settings">
      <PageHeader title="Settings" />

      <section className="card profile">
        {user.isGuest ? (
          <div className="avatar avatar-fallback">G</div>
        ) : user.picture ? (
          <img src={user.picture} alt="" className="avatar" referrerPolicy="no-referrer" />
        ) : (
          <div className="avatar avatar-fallback">{user.name.charAt(0)}</div>
        )}
        <div>
          <div className="profile-name">{user.isGuest ? "Guest" : user.name}</div>
          {!user.isGuest && <div className="profile-email">{user.email}</div>}
          <div className="profile-best">Best streak: {user.bestStreak} days</div>
        </div>
      </section>

      {user.isGuest && (
        <section className="card">
          <div className="toggle-title">You're browsing as a guest</div>
          <div className="toggle-desc">
            Progress is saved to this device. Sign in with Google to keep it if you switch
            devices or clear your browser - it carries over, you won't start over.
          </div>
          <a className="btn btn-primary btn-google" href="/api/auth/login" style={{ marginTop: 12 }}>
            Sign in with Google
          </a>
        </section>
      )}

      <section className="card">
        <label className="toggle-row">
          <div>
            <div className="toggle-title">Hebrew parallels</div>
            <div className="toggle-desc">
              Show notes connecting Macedonian grammar to Hebrew concepts you already know.
            </div>
          </div>
          <input
            type="checkbox"
            checked={user.showHebrew}
            onChange={(e) => setShowHebrew(e.target.checked)}
          />
        </label>
        <label className="toggle-row">
          <div>
            <div className="toggle-title">Russian parallels</div>
            <div className="toggle-desc">
              Show extra notes comparing Macedonian with Russian (false friends, shared grammar).
              Leave off if you don't know Russian.
            </div>
          </div>
          <input
            type="checkbox"
            checked={user.showRussian}
            onChange={(e) => setShowRussian(e.target.checked)}
          />
        </label>
        <label className="toggle-row">
          <div>
            <div className="toggle-title">Bulgarian parallels</div>
            <div className="toggle-desc">
              Show notes contrasting Macedonian with Bulgarian - what carries over and what
              doesn't. Leave off if you don't know Bulgarian.
            </div>
          </div>
          <input
            type="checkbox"
            checked={user.showBulgarian}
            onChange={(e) => setShowBulgarian(e.target.checked)}
          />
        </label>
        <label className="toggle-row">
          <div>
            <div className="toggle-title">Latin → Cyrillic typing</div>
            <div className="toggle-desc">
              Convert Latin letters to Cyrillic as you type in exercises (gj→ѓ, kj→ќ, dzh→џ,
              j→ј…). Turn off if you use a Macedonian keyboard.
            </div>
          </div>
          <input
            type="checkbox"
            checked={translit}
            onChange={(e) => setTranslit(e.target.checked)}
          />
        </label>
      </section>

      {user.isTester && <TestingPanel unlocked={user.unlocked} onRelock={refresh} />}

      {!user.isGuest && (
        <section className="card">
          <button
            className="btn btn-ghost"
            onClick={() => {
              void signOut().then(() => navigate("/"));
            }}
          >
            Sign out
          </button>
        </section>
      )}
    </div>
  );
}

function TestingPanel({ unlocked, onRelock }: { unlocked: boolean; onRelock: () => Promise<void> }) {
  const [stats, setStats] = useState<FunnelStats | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void api.getFunnelStats().then(setStats).catch(() => setStats(null));
  }, []);

  const relock = async () => {
    setBusy(true);
    await api.relock().catch(() => {});
    await onRelock();
    setBusy(false);
  };

  return (
    <section className="card testing-panel">
      <div className="toggle-title">Testing (only you see this)</div>
      <div className="toggle-desc">
        Re-lock your own account to run through the paywall again without a new signup. Use
        Stripe test-mode card 4242 4242 4242 4242 to check out for free.
      </div>
      <button className="btn btn-ghost" onClick={relock} disabled={busy || !unlocked} style={{ marginTop: 8 }}>
        {unlocked ? "Re-lock my account" : "Already locked"}
      </button>

      {stats && (
        <div className="funnel-stats">
          <div className="funnel-heading">Funnel totals</div>
          <table className="funnel-table">
            <tbody>
              {stats.byType.map((row) => (
                <tr key={row.type}>
                  <td>{row.type}</td>
                  <td>{row.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {stats.byCampaign.length > 0 && (
            <>
              <div className="funnel-heading">By campaign</div>
              <table className="funnel-table">
                <tbody>
                  {stats.byCampaign.map((row, i) => (
                    <tr key={`${row.campaign}-${row.type}-${i}`}>
                      <td>{row.campaign}</td>
                      <td>{row.type}</td>
                      <td>{row.n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      )}
    </section>
  );
}
