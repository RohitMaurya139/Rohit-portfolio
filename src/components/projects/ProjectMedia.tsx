"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Project } from "@/types/portfolio";
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ProjectMediaProps {
  project: Project;
  aspectClass?: string;
  priority?: boolean;
  showChrome?: boolean;
}

export function ProjectMedia({
  project,
  aspectClass = "aspect-[16/9]",
  priority = false,
  showChrome = true,
}: ProjectMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [2.4, -2.4]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-2.8, 2.8]), {
    stiffness: 260,
    damping: 26,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  const hostLabel =
    project.liveStatus === "live" && project.liveUrl
      ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : `github.com/RohitMaurya139/${project.name.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <motion.div
      ref={ref}
      data-cursor="view"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
      }
      className="overflow-hidden border-2 border-[var(--border)] bg-[var(--surface)] nb-shadow-lg transition-shadow duration-200 group-hover:shadow-[8px_8px_0_0_var(--shadow-color)]"
    >
      {showChrome ? (
        <div className="flex items-center justify-between border-b-2 border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 border border-[var(--border)] bg-[var(--accent-coral)]" />
            <span className="h-2.5 w-2.5 border border-[var(--border)] bg-[var(--accent-lime)]" />
            <span className="h-2.5 w-2.5 border border-[var(--border)] bg-[var(--accent-blue)]" />
          </div>
          <span className="max-w-[65%] truncate font-mono text-[10.5px] font-semibold text-[var(--text-primary)]">
            {hostLabel}
          </span>
          <span className="font-mono text-[10px] font-bold uppercase text-[var(--text-primary)]">
            {project.liveStatus === "live" ? "LIVE" : "REPO"}
          </span>
        </div>
      ) : null}

      <motion.div
        initial={reduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
        whileInView={reduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION.mask, ease: EASE_EDITORIAL }}
        className={cn("relative w-full overflow-hidden bg-[var(--bg-subtle)]", aspectClass)}
      >
        {project.screenshot ? (
          <Image
            src={project.screenshot}
            alt={`${project.name} — application screenshot`}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
        ) : null}
      </motion.div>
    </motion.div>
  );
}
