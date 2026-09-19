import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { IconGear, LogoSun } from "./components/Icons";
import { AppProvider, useApp } from "./store";
import { Login } from "./pages/Login";
import { Home } from "./pages/Home";
import { LessonPage } from "./pages/LessonPage";
import { Settings } from "./pages/Settings";
import { Method } from "./pages/Method";
import { StreakStats } from "./pages/StreakStats";
import { XpStats } from "./pages/XpStats";
import { LevelStats } from "./pages/LevelStats";
import { Unlock, UnlockSuccess } from "./pages/Unlock";
import { captureUtm, trackOnce } from "./funnel";

function Shell() {
  const { loading, user } = useApp();
  const location = useLocation();
  const inLesson = location.pathname.startsWith("/lesson/");

  useEffect(() => {
    captureUtm();
    trackOnce("landing");
  }, []);

  useEffect(() => {
    // Guests are created automatically, so "signed in" only means
    // something once they've actually attached a Google account.
    if (user && !user.isGuest) trackOnce("signed_in");
  }, [user]);

  if (loading) {
    return (
      <div className="splash">
        <LogoSun className="splash-flag" />
        <p>Ајде!</p>
      </div>
    );
  }

  if (!user) return <Login />;

  return (
    <>
      {!inLesson && (
        <nav className="topbar">
          <Link to="/" className="brand">
            <LogoSun className="brand-flag" />
            Ајде!
          </Link>
          <div className="topbar-links">
            <Link to="/method">Method</Link>
            <Link to="/settings" aria-label="Settings"><IconGear /></Link>
          </div>
        </nav>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lesson/:id" element={<LessonPage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/method" element={<Method />} />
        <Route path="/stats/streak" element={<StreakStats />} />
        <Route path="/stats/xp" element={<XpStats />} />
        <Route path="/stats/level" element={<LevelStats />} />
        <Route path="/unlock" element={<Unlock />} />
        <Route path="/unlock/success" element={<UnlockSuccess />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </AppProvider>
  );
}
