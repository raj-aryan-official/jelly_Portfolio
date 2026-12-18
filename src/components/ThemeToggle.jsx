import React from "react";
import Icon from "./Icon.jsx";

export default function ThemeToggle({ theme, onToggle }) {
  const next = theme === "light" ? "dark" : "light";
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`${theme} mode. Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <Icon key={theme} name={theme === "light" ? "sun" : "moon"} size={19} />
      <span>{theme === "light" ? "Light" : "Dark"} mode</span>
    </button>
  );
}
