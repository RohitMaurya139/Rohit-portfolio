"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectMedia } from "./ProjectMedia";
import { SectionBackground } from "@/components/background/GeometricDecorations";
import { cn } from "@/lib/utils";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Agentic AI",
  "AI SaaS",
  "Automation",
  "Full-Stack",
];

function ActionButtons({ project, compact = false }: { project: Project; compact?: boolean }) {
  const hasLive = project.liveStatus === "live" && Boolean(project.liveUrl);

  return (
    <div className={cn("flex flex-wrap items-center", compact ? "gap-2.5" : "gap-3")}>
      <Link
        href={`/projects/${project.slug}`}
        className="nb-btn inline-flex items-center gap-1.5 bg-[var(--accent-lime)] px-4 py-2 text-[12.5px] font-bold text-[#171717]"
      >
        <span>Case Study</span>
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
      </Link>

      {hasLive ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="nb-btn inline-flex items-center gap-1.5 bg-[var(--surface)] px-4 py-2 text-[12.5px] font-bold text-[var(--text-primary)]"
        >
          <span>Live</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
        </a>
      ) : null}

      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="nb-btn inline-flex items-center gap-1.5 bg-[var(--surface)] px-3.5 py-2 text-[12.5px] font-bold text-[var(--text-primary)]"
      >
        <Github className="h-3.5 w-3.5" strokeWidth={2} />
        <span>GitHub</span>
      </a>
    </div>
  );
}

export function FeaturedProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");

  const cortex = getProjectBySlug("cortex-ai")!;
  const smarthire = getProjectBySlug("smarthire")!;
  const prepmate = getProjectBySlug("prepmate")!;
  const mailflow = getProjectBySlug("mailflow")!;

  const filtered = useMemo(() => {
    if (activeFilter === "All") return [];
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="relative overflow-x-clip border-b-2 border-[var(--border)] py-20 sm:py-24"
    >
      <SectionBackground variant="projects" />
      <div className="relative z-10 mx-auto max-w-[1220px] px-6 sm:px-8">
        <SectionHeading
          index="01"
          label="Selected Projects"
          title="Built like real products."
          description="Four flagship systems showcased below. View the full gallery to explore all nine builds."
          accent="lime"
        />

        {/* Bold Neo-Brutalist filter buttons */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "nb-btn px-4 py-1.5 font-mono text-[11.5px] font-bold uppercase",
                  active
                    ? "bg-[#171717] text-[var(--accent-lime)] dark:bg-[var(--accent-lime)] dark:text-[#171717]"
                    : "bg-[var(--surface)] text-[var(--text-primary)]"
                )}
              >
                {cat === "Full-Stack" ? "Full Stack" : cat}
              </button>
            );
          })}
        </div>

        {activeFilter === "All" ? (
          <div className="mt-14 space-y-20">
            {/* 01 — ASYMMETRIC SPLIT (matches SmartHire): CortexAI */}
            <Reveal>
              <article className="group grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className="lg:col-span-7">
                  <Link href={`/projects/${cortex.slug}`} className="block">
                    <ProjectMedia
                      project={cortex}
                      aspectClass="aspect-[16/9]"
                      priority
                    />
                  </Link>
                </div>

                <div className="lg:col-span-5">
                  <span className="inline-block border-2 border-[#171717] bg-[var(--accent-lime)] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#171717] uppercase">
                    01 · Flagship / Agentic AI
                  </span>
                  <h3 className="font-heading mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase sm:text-4xl">
                    {cortex.name}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[var(--text-secondary)]">
                    {cortex.subtitle}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                    {cortex.shortDescription}
                  </p>
                  <p className="mt-4 font-mono text-[11.5px] font-medium text-[var(--text-primary)]">
                    {cortex.tech.slice(0, 6).join(" · ")}
                  </p>
                  <div className="mt-6">
                    <ActionButtons project={cortex} />
                  </div>
                </div>
              </article>
            </Reveal>

            {/* 02 — ASYMMETRIC SPLIT: SmartHire */}
            <Reveal>
              <article className="group grid gap-10 border-t-2 border-[var(--border)] pt-16 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className="order-2 lg:order-1 lg:col-span-5">
                  <span className="inline-block border-2 border-[#171717] bg-[var(--accent-coral)] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#171717] uppercase">
                    02 · Flagship / AI SaaS
                  </span>
                  <h3 className="font-heading mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase sm:text-4xl">
                    {smarthire.name}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[var(--text-secondary)]">
                    {smarthire.subtitle}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                    {smarthire.shortDescription}
                  </p>
                  <p className="mt-4 font-mono text-[11.5px] font-medium text-[var(--text-primary)]">
                    {smarthire.tech.slice(0, 6).join(" · ")}
                  </p>
                  <div className="mt-6">
                    <ActionButtons project={smarthire} />
                  </div>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-7">
                  <Link href={`/projects/${smarthire.slug}`} className="block">
                    <ProjectMedia
                      project={smarthire}
                      aspectClass="aspect-[16/8.5]"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* 03 & 04 — TWO-COLUMN SHOWCASE: PrepMate & MailFlow */}
            <div className="grid gap-12 border-t-2 border-[var(--border)] pt-16 md:grid-cols-2 lg:gap-10">
              {[prepmate, mailflow].map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.06}>
                  <article className="group flex h-full flex-col justify-between">
                    <div>
                      <Link href={`/projects/${project.slug}`} className="block">
                        <ProjectMedia
                          project={project}
                          aspectClass="aspect-[2.25/1]"
                        />
                      </Link>
                      <div className="mt-5 flex items-center gap-2.5">
                        <span
                          className={cn(
                            "border-2 border-[#171717] px-2 py-0.5 font-mono text-[10px] font-bold uppercase",
                            idx === 0
                              ? "bg-[var(--accent-blue)] text-white"
                              : "bg-[var(--accent-lime)] text-[#171717]"
                          )}
                        >
                          {project.index} · {project.categories[0]}
                        </span>
                      </div>
                      <h3 className="font-heading mt-3 text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] uppercase sm:text-[1.75rem]">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.66] text-[var(--text-secondary)]">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5">
                      <p className="font-mono text-[11px] font-medium text-[var(--text-primary)]">
                        {project.tech.slice(0, 5).join(" · ")}
                      </p>
                      <div className="mt-4">
                        <ActionButtons project={project} compact />
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Clean CTA button to full /projects page */}
            <div className="flex flex-col items-start justify-between gap-6 border-t-2 border-[var(--border)] pt-12 sm:flex-row sm:items-center">
              <p className="font-mono text-[12px] font-semibold text-[var(--text-secondary)]">
                Explore Keyframe, Resume Analyzer, HelpDesk AI, Enterprise IQ, and Buddy AI.
              </p>
              <Link
                href="/projects"
                className="nb-btn inline-flex shrink-0 items-center gap-2 bg-[#171717] px-6 py-3 text-[13.5px] font-bold text-[var(--accent-lime)] uppercase dark:bg-[var(--accent-lime)] dark:text-[#171717]"
              >
                <span>See All Projects</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article key={project.slug} className="group flex flex-col justify-between">
                <div>
                  <Link href={`/projects/${project.slug}`} className="block">
                    <ProjectMedia project={project} aspectClass="aspect-[16/8.6]" />
                  </Link>
                  <p className="mt-4 font-mono text-[10.5px] font-bold text-[var(--text-muted)] uppercase">
                    {project.index} / {project.categories.join(" · ")}
                  </p>
                  <h3 className="font-heading mt-1 text-2xl font-bold text-[var(--text-primary)] uppercase">
                    <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>
                </div>
                <div className="mt-5">
                  <ActionButtons project={project} compact />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
