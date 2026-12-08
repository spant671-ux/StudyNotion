import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import HomePage from "./pages/HomePage";

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname || "/");

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || "/");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigate(to) {
    if (!to || to === window.location.pathname) {
      return;
    }
    window.history.pushState({}, "", to);
    setPathname(to);
  }

  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <div className="flex min-h-screen flex-col bg-richblack-900 text-richblack-5">
      <Navbar pathname={pathname} onNavigate={navigate} />

      <main className="flex-1">
        {isDashboard ? (
          <DashboardPage pathname={pathname} onNavigate={navigate} />
        ) : (
          <HomePage />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
