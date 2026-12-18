import { useEffect, useRef } from "react";

const motion = "(prefers-reduced-motion: no-preference)";

// Only move the illustration. Text and pointer targets stay anchored.
export function useJellyPointer() {
  const card = useRef(null);
  useEffect(() => {
    const area = card.current;
    const jelly = area.querySelector(".bounce");
    const enabled = matchMedia(
      motion + " and (hover: hover) and (pointer: fine)",
    );
    let frame;
    function reset() {
      cancelAnimationFrame(frame);
      jelly.style.removeProperty("translate");
    }
    function follow({ pointerType, clientX, clientY }) {
      if (!enabled.matches || pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { left, top, width, height } = area.getBoundingClientRect();
        const x = ((clientX - left) / width - 0.5) * 14;
        const y = ((clientY - top) / height - 0.5) * 8;
        jelly.style.translate = `${x}px ${y}px`;
      });
    }
    area.addEventListener("pointermove", follow);
    area.addEventListener("pointerleave", reset);
    enabled.addEventListener("change", reset);
    return () => {
      reset();
      area.removeEventListener("pointermove", follow);
      area.removeEventListener("pointerleave", reset);
      enabled.removeEventListener("change", reset);
    };
  }, []);
  return card;
}
