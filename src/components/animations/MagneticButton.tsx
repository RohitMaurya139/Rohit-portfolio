"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

interface MagneticWrapProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle desktop-only magnetic hover wrapper for primary CTAs.
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.4 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduced ? undefined : { x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
