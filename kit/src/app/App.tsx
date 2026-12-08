import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { course } from "@course/course";
import { IconGear } from "./components/Icons";
import { AppProvider, useApp } from "./store";
import { Login } from "./pages/Login";
import { Home } from "./pages/Home";
import { LessonPage } from "./pages/LessonPage";
import { Settings } from "./pages/Settings";
import { Method } from "./pages/Method";
import { StreakStats } from "./pages/StreakStats";
import { XpStats } from "./pages/XpStats";
import { LevelStats } from "./pages/LevelStats";

function Shell() {
  const { loading, user } = useApp();
  const location = useLocation();
  const inLesson = location.pathname.startsWith("/lesson/");

  const { Logo } = course;

  if (loading) {
    return (
      <div className="splash">
        <Logo className="splash-flag" />
        <p>{course.appName}</p>
      </div>
    );
  }

  if (!user) return <Login />;

  return (
    <>
      {!inLesson && (
        <nav className="topbar">
          <Link to="/" className="brand">
            <Logo className="brand-flag" />
            {course.appName}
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
