"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Subtle route transition applied across Next.js App Router navigations.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
