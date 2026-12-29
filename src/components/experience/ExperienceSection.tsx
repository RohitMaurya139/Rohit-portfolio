"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionBackground } from "@/components/background/GeometricDecorations";
import { DURATION, EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string>("writecream");
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 60%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative overflow-x-clip border-b-2 border-[var(--border)] py-20 sm:py-24"
    >
      <SectionBackground variant="experience" />

      <div className="relative z-10 mx-auto max-w-[1220px] px-6 sm:px-8">
        <SectionHeading
          index="04"
          label="Experience"
          title="Work history."
          description="Verified roles, employment dates, and responsibilities drawn directly from my latest resume."
          accent="coral"
        />

        <div ref={trackRef} className="relative mt-12 pl-7 sm:pl-10">
          {/* Scroll-linked continuous line-drawing spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-[3px] bg-[var(--border)]/20 sm:left-[11px]"
          />
          {reduced ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-[3px] bg-[var(--border)] sm:left-[11px]"
            />
          ) : (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: pathLength, transformOrigin: "top" }}
              className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-[3px] bg-[var(--border)] sm:left-[11px]"
            />
          )}

          <div className="divide-y-2 divide-[var(--border)] border-t-2 border-b-2 border-[var(--border)]">
            {EXPERIENCE.map((item, idx) => {
              const expanded = openId === item.id;
              return (
                <motion.article
                  key={item.id}
                  initial={reduced ? undefined : { opacity: 0, y: 20 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: DURATION.section,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  className="relative py-7 sm:py-8"
                >
                  <motion.span
                    initial={reduced ? undefined : { scale: 0, rotate: -45 }}
                    whileInView={reduced ? undefined : { scale: 1, rotate: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.35,
                      delay: 0.12 + idx * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                    className={cn(
                      "absolute top-9 -left-[29px] h-3.5 w-3.5 border-2 border-[var(--border)] sm:-left-[37px]",
                      idx === 0
                        ? "bg-[var(--accent-lime)]"
                        : idx === 1
                          ? "bg-[var(--accent-coral)]"
                          : "bg-[var(--accent-blue)]"
                    )}
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenId(expanded ? "" : item.id)}
                    className="group grid w-full gap-4 text-left md:grid-cols-12 md:items-baseline"
                  >
                    <div className="md:col-span-3">
                      <p className="font-mono text-[12px] font-bold text-[var(--text-primary)]">
                        {item.startLabel} – {item.endLabel}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {item.location}
                      </p>
                    </div>

                    <div className="md:col-span-8">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-heading text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] uppercase">
                          {item.role}
                        </h3>
                        <span className="bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[12px] font-bold text-[var(--text-primary)]">
                          @ {item.company}
                        </span>
                      </div>
                      <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex md:col-span-1 md:justify-end">
                      <span className="nb-btn inline-flex h-8 w-8 items-center justify-center bg-[var(--surface)] text-[var(--text-primary)]">
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            expanded && "rotate-180"
                          )}
                          strokeWidth={2.2}
                        />
                      </span>
                    </div>
                  </button>

                  {expanded ? (
                    <motion.div
                      initial={reduced ? undefined : { opacity: 0, y: -6 }}
                      animate={reduced ? undefined : { opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                      className="mt-6 grid gap-4 md:grid-cols-12"
                    >
                      <div className="hidden md:col-span-3 md:block" />
                      <div className="md:col-span-9">
                        <ul className="space-y-2.5 text-[14.5px] leading-[1.68] text-[var(--text-secondary)]">
                          {item.highlights.map((bullet, i) => (
                            <li key={i} className="flex gap-3">
                              <span
                                className="mt-2 h-2 w-2 shrink-0 border border-[var(--border)] bg-[var(--accent-lime)]"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-5 font-mono text-[11.5px] font-semibold text-[var(--text-primary)]">
                          {item.technologies.join(" · ")}
                        </p>
                      </div>
                    </motion.div>
                  ) : null}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
