import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import AnimatedCursor from "./components/AnimatedCursor";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import SpaceBackground from "./components/SpaceBackground";
import HomePage from "./pages/HomePage";

function App() {
  const [booted, setBooted] = useState(false);
  const handleBooted = useCallback(() => setBooted(true), []);

  // If the page was opened with a #section link, jump there once the site exists
  useEffect(() => {
    if (!booted || !window.location.hash) {
      return;
    }
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    target?.scrollIntoView();
  }, [booted]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="app-shell">
          {/* Stars run at warp speed during boot, then decelerate on arrival */}
          <SpaceBackground warp={!booted} />

          <AnimatePresence>
            {!booted ? <Loader key="boot" onComplete={handleBooted} /> : null}
          </AnimatePresence>

          {booted ? (
            <>
              <AnimatedCursor />
              <ScrollProgress />
              <Navbar />
              <main className="app-content">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                </Routes>
              </main>
            </>
          ) : null}
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
