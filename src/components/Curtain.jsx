import React, { useEffect, useState } from "react";

const reduced = "(prefers-reduced-motion: reduce)";

export default function Curtain({ name }) {
  const [active, setActive] = useState(
    () => !window.matchMedia(reduced).matches,
  );

  useEffect(() => {
    if (!active) return;
    const motion = window.matchMedia(reduced);
    const finish = () => setActive(false);
    // Keep navigation available even if CSS or animation events fail.
    const timeout = window.setTimeout(finish, 1750);
    motion.addEventListener("change", finish);
    window.addEventListener("focusin", finish);
    window.addEventListener("pointerdown", finish);
    return () => {
      clearTimeout(timeout);
      motion.removeEventListener("change", finish);
      window.removeEventListener("focusin", finish);
      window.removeEventListener("pointerdown", finish);
    };
  }, [active]);

  if (!active) return null;
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return (
    <div
      className="curtain"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.animationName === "revealEnd") setActive(false);
      }}
    >
      <span>{initials}</span>
    </div>
  );
}
