"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Download, Github, Instagram, Linkedin, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionBackground } from "@/components/background/GeometricDecorations";
import { MagneticWrap } from "@/components/animations/MagneticButton";
import { DURATION, EASE_EDITORIAL } from "@/lib/motion";

const LINE_1 = ["HEY,", "I’M", "ROHIT."];
const LINE_2_PREFIX = ["I", "BUILD"];
const LINE_3_WORDS = ["THAT", "TURN", "IDEAS", "INTO", "REALITY."];

export function HeroSection() {
  const reduced = useReducedMotion();

  const wordEnter = (idx: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: "105%" },
          animate: { opacity: 1, y: "0%" },
          transition: {
            duration: DURATION.text,
            delay: 0.06 + idx * 0.042,
            ease: EASE_EDITORIAL,
          },
        };

  const fadeUp = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: DURATION.section, delay, ease: EASE_EDITORIAL },
        };

  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b-2 border-[var(--border)] py-14 sm:py-20 lg:py-24"
    >
      <SectionBackground variant="hero" />

      <div className="relative z-10 mx-auto grid max-w-[1220px] gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left kinetic typography column */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase"
          >
            <span className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[var(--text-primary)] nb-shadow-sm">
              <span className="h-2 w-2 bg-[var(--accent-coral)]" aria-hidden="true" />
              Full Stack · AI &amp; Agentic AI
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              {PROFILE.location}
            </span>
          </motion.div>

          {/* Kinetic staggered word reveal (zero layout shift) */}
          <h1 className="font-heading mt-7 tracking-[-0.04em] text-[var(--text-primary)] uppercase">
            <span className="block overflow-hidden pb-0.5 text-[clamp(2.55rem,5.2vw,4.5rem)] leading-[0.98] font-bold">
              {LINE_1.map((word, i) => (
                <span key={word} className="mr-[0.26em] inline-block overflow-hidden align-bottom">
                  <motion.span className="inline-block" {...wordEnter(i)}>
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>

            <span className="mt-4 block text-[clamp(1.45rem,2.55vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em]">
              <span className="block">
                {LINE_2_PREFIX.map((word, i) => (
                  <span key={word} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
                    <motion.span className="inline-block" {...wordEnter(3 + i)}>
                      {word}
                    </motion.span>
                  </span>
                ))}
                <span className="relative inline-block overflow-hidden whitespace-nowrap border-2 border-[#171717] px-2.5 py-0.5 align-bottom text-[#171717] nb-shadow-sm">
                  <motion.span
                    aria-hidden="true"
                    initial={reduced ? undefined : { scaleX: 0 }}
                    animate={reduced ? undefined : { scaleX: 1 }}
                    transition={{ duration: 0.45, delay: 0.42, ease: EASE_EDITORIAL }}
                    style={{ transformOrigin: "left" }}
                    className="absolute inset-0 bg-[var(--accent-lime)]"
                  />
                  <motion.span className="relative inline-block" {...wordEnter(5)}>
                    INTELLIGENT SYSTEMS
                  </motion.span>
                </span>
              </span>

              <span className="mt-2 block overflow-hidden pb-0.5">
                {LINE_3_WORDS.map((word, i) => (
                  <span key={word} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
                    <motion.span className="inline-block" {...wordEnter(6 + i)}>
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <motion.p
            {...fadeUp(0.45)}
            className="mt-7 max-w-[54ch] text-[16.5px] leading-[1.68] text-[var(--text-secondary)] sm:text-[18px]"
          >
            I&apos;m a Full Stack Developer focused on building modern web applications, scalable backend systems, and intelligent AI-powered experiences.
          </motion.p>

          <motion.p
            {...fadeUp(0.52)}
            className="mt-3 font-mono text-[12.5px] font-medium text-[var(--text-primary)]"
          >
            From full-stack engineering to autonomous AI agents.
          </motion.p>

          <motion.div
            {...fadeUp(0.58)}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrap>
              <a
                href="#work"
                className="nb-btn group inline-flex items-center gap-2 bg-[#171717] px-5 py-3 text-[14px] font-bold text-[#F9F7F1] dark:bg-[var(--accent-lime)] dark:text-[#171717]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={2.4}
                />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href="#contact"
                className="nb-btn inline-flex items-center gap-2 bg-[var(--accent-coral)] px-5 py-3 text-[14px] font-bold text-[#171717]"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.16}>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                className="nb-btn group inline-flex items-center gap-2 bg-[var(--surface)] px-5 py-3 text-[14px] font-bold text-[var(--text-primary)]"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={2.2}
                />
                <span>Download Resume</span>
              </a>
            </MagneticWrap>
          </motion.div>

          <motion.div
            {...fadeUp(0.66)}
            className="mt-9 flex items-center gap-6"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-underline inline-flex items-center gap-2 font-mono text-[12px] font-semibold text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" strokeWidth={2} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-underline inline-flex items-center gap-2 font-mono text-[12px] font-semibold text-[var(--text-primary)]"
            >
              <Linkedin className="h-4 w-4" strokeWidth={2} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-underline inline-flex items-center gap-2 font-mono text-[12px] font-semibold text-[var(--text-primary)]"
            >
              <Instagram className="h-4 w-4" strokeWidth={2} />
              <span>Instagram</span>
            </a>
          </motion.div>
        </div>

        {/* Right Neo-Brutalist framed portrait with clip-path reveal */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[400px] lg:ml-auto lg:max-w-[430px]">
            <motion.div
              aria-hidden="true"
              initial={reduced ? undefined : { opacity: 0, x: -8, y: -8 }}
              animate={reduced ? undefined : { opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full border-2 border-[var(--border)] bg-[var(--accent-lime)]"
            />

            <motion.figure
              initial={reduced ? undefined : { opacity: 1, clipPath: "inset(0 0 100% 0)" }}
              animate={reduced ? undefined : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: DURATION.mask, delay: 0.16, ease: EASE_EDITORIAL }}
              whileHover={reduced ? undefined : { y: -4, x: -3 }}
              className="relative border-2 border-[var(--border)] bg-[var(--surface)] p-2.5 nb-shadow-lg transition-shadow"
            >
              <div className="relative aspect-[4/4.35] overflow-hidden border-2 border-[var(--border)] bg-[var(--bg-subtle)]">
                <motion.div
                  initial={reduced ? undefined : { scale: 1.08 }}
                  animate={reduced ? undefined : { scale: 1 }}
                  transition={{ duration: 0.95, delay: 0.16, ease: EASE_EDITORIAL }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={PROFILE.photoPath}
                    alt="Rohit Maurya — Full Stack Developer and AI Engineer"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 430px"
                    className="origin-[48%_28%] scale-[1.11] object-cover object-[56%_20%]"
                  />
                </motion.div>
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-3 px-1 font-mono text-[10.5px] font-semibold text-[var(--text-primary)] uppercase">
                <span>ROHIT.MAURYA // DEL</span>
                <span className="bg-[var(--accent-blue)] px-2 py-0.5 text-white">
                  2026
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
