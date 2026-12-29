"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorMode = "default" | "link" | "view";

/**
 * Custom Neo-Brutalist SVG mouse pointer icon that smoothly follows the user's
 * mouse on desktop devices. Uses the active palette accent dynamically.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 420, damping: 32, mass: 0.3 });
  const y = useSpring(my, { stiffness: 420, damping: 32, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode("default");
        return;
      }
      if (target.closest("[data-cursor='view']")) {
        setMode("view");
      } else if (target.closest("a, button, [role='tab'], input, textarea")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mx, my]);

  if (!enabled) return null;

  const isView = mode === "view";
  const isLink = mode === "link";

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.86 : isLink ? 1.15 : 1,
        rotate: pressed ? -8 : 0,
      }}
      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[95] -mt-[2px] -ml-[2px] origin-top-left"
    >
      {isView ? (
        <span className="inline-flex items-center justify-center border-2 border-[#171717] bg-[var(--accent-lime)] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-[#171717] uppercase shadow-[3px_3px_0_#171717]">
          VIEW
        </span>
      ) : (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[2px_2px_0px_#171717]"
        >
          <path
            d="M4 3L19.5 11.2L12.1 13.4L9.2 20.5L4 3Z"
            fill={isLink ? "var(--accent-coral)" : "var(--accent-lime)"}
            stroke="#171717"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </motion.div>
  );
}
