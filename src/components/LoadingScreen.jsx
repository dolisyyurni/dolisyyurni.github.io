import { useEffect, useState } from "react";
import "./LoadingScreen.css";

const LoadingScreen = () => {
  const [phase, setPhase] = useState("active");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("gone");
      return;
    }

    const leaveTimer = setTimeout(() => setPhase("leaving"), 420);
    const doneTimer = setTimeout(() => setPhase("gone"), 840);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`loading-screen ${phase === "leaving" ? "is-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="loading-content">
        <span className="loading-wordmark">Dolisy Yurni</span>
        <div className="loading-bar-track">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
