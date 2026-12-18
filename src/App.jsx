import React, { useLayoutEffect, useState } from "react";
import Curtain from "./components/Curtain.jsx";
import { profile } from "./config/profile.js";
import ProfileCard from "./components/ProfileCard.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

export default function App() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  useLayoutEffect(() => {
    document.title = profile.name + " | " + profile.role + " · Jellyfolio";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("jellyfolio-theme", next);
    } catch {
      /* Keep in-memory selection. */
    }
    setTheme(next);
  }
  return (
    <div className="app-shell">
      <Curtain name={profile.name} />
      <header className="site-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Jellyfolio<span className="brand-period">.</span>
        </div>
        <ThemeToggle theme={theme} onToggle={toggle} />
      </header>
      <main className="main-content">
        <ProfileCard profile={profile} />
      </main>
    </div>
  );
}
