import { course } from "@course/course";
import { useApp } from "../store";

export function Login() {
  const { config } = useApp();
  const { Logo } = course;

  return (
    <div className="login">
      <div className="login-card">
        <Logo className="login-flag" />
        <h1>
          {course.appName}
          <span className="login-sub">{course.tagline}</span>
        </h1>
        <p>{course.loginIntro}</p>
        <ul className="login-points">
          {course.loginPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {config?.googleConfigured ? (
          <a className="btn btn-primary btn-google" href="/api/auth/login">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
              <path fill="#fff" d="M21.35 11.1H12v2.9h5.35c-.5 2.5-2.6 4.3-5.35 4.3a6.3 6.3 0 1 1 0-12.6c1.6 0 3.05.6 4.15 1.6l2.1-2.1A9.2 9.2 0 1 0 12 21.2c5.3 0 8.8-3.7 8.8-8.9 0-.4 0-.8-.1-1.2z"/>
            </svg>
            Continue with Google
          </a>
        ) : (
          <p className="login-warn">
            Google sign-in isn't configured yet — set <code>GOOGLE_CLIENT_ID</code> and{" "}
            <code>GOOGLE_CLIENT_SECRET</code> (see the README).
          </p>
        )}
        {config?.devLogin && (
          <a className="btn btn-ghost" href="/api/auth/dev">
            Dev login (local only)
          </a>
        )}
      </div>
    </div>
  );
}
