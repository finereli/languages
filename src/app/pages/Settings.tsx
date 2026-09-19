import { useNavigate } from "react-router-dom";
import { useApp } from "../store";
import { useTranslitPref } from "../components/BgInput";
import { PageHeader } from "../components/PageHeader";

export function Settings() {
  const { user, setShowHebrew, setShowRussian, setShowBulgarian, signOut } = useApp();
  const [translit, setTranslit] = useTranslitPref();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <div className="page settings">
      <PageHeader title="Settings" />

      <section className="card profile">
        {user.picture ? (
          <img src={user.picture} alt="" className="avatar" referrerPolicy="no-referrer" />
        ) : (
          <div className="avatar avatar-fallback">{user.name.charAt(0)}</div>
        )}
        <div>
          <div className="profile-name">{user.name}</div>
          <div className="profile-email">{user.email}</div>
          <div className="profile-best">Best streak: {user.bestStreak} days</div>
        </div>
      </section>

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
    </div>
  );
}
