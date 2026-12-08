import { useNavigate } from "react-router-dom";
import { language, parallels } from "@course/language";
import { useApp } from "../store";
import { useTranslitPref } from "../components/AnswerInput";
import { PageHeader } from "../components/PageHeader";

export function Settings() {
  const { user, parallelOn, setParallel, signOut } = useApp();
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

      {(parallels.length > 0 || language.translit) && (
        <section className="card">
          {parallels.map((p) => (
            <label className="toggle-row" key={p.code}>
              <div>
                <div className="toggle-title">{p.label} parallels</div>
                <div className="toggle-desc">{p.description}</div>
              </div>
              <input
                type="checkbox"
                checked={parallelOn(p.code)}
                onChange={(e) => setParallel(p.code, e.target.checked)}
              />
            </label>
          ))}
          {language.translit && (
            <label className="toggle-row">
              <div>
                <div className="toggle-title">{language.translit.label}</div>
                <div className="toggle-desc">{language.translit.description}</div>
              </div>
              <input
                type="checkbox"
                checked={translit}
                onChange={(e) => setTranslit(e.target.checked)}
              />
            </label>
          )}
        </section>
      )}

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
