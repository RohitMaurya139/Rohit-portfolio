"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { ProjectCategory } from "@/types/portfolio";
import { ProjectMedia } from "./ProjectMedia";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Agentic AI",
  "AI SaaS",
  "RAG",
  "Automation",
  "Full-Stack",
];

export function ProjectsArchiveClient() {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const allTech = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of PROJECTS) {
      for (const t of p.tech) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, []);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catOk = category === "All" || p.categories.includes(category);
      const techOk = !selectedTech || p.tech.includes(selectedTech);
      return catOk && techOk;
    });
  }, [category, selectedTech]);

  return (
    <div>
      {/* Category & Tech filters */}
      <div className="space-y-5 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
            Category
          </span>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors",
                category === c
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg)]"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-2 font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
            Technology
          </span>
          {allTech.map(({ name, count }) => {
            const active = selectedTech === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setSelectedTech(active ? null : name)}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-[10px] transition-colors",
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {name} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
          {selectedTech || category !== "All" ? (
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setSelectedTech(null);
              }}
              className="ml-2 inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-6 font-mono text-xs text-[var(--text-muted)]">
        Showing {filtered.length} of {PROJECTS.length} verified projects
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 border-2 border-dashed border-[var(--border)] p-12 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No projects match that exact combination. Clear a filter to view all nine systems.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex h-full flex-col justify-between border-2 border-[var(--border)] bg-[var(--surface)] p-4 nb-shadow"
            >
              <div>
                <Link href={`/projects/${project.slug}`} className="block">
                  <ProjectMedia project={project} aspectClass="aspect-[16/8.6]" />
                </Link>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    {project.index} · {project.year}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase",
                      project.liveStatus === "live"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-[var(--text-muted)]"
                    )}
                  >
                    {project.liveStatus === "live" ? "Live" : "Offline"}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    {project.name}
                  </Link>
                </h2>
                <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <div className="flex items-center gap-3">
                  {project.liveStatus === "live" && project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      Live ↗
                    </a>
                  ) : null}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} GitHub repository`}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
