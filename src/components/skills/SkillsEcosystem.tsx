"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SKILL_CATEGORIES, SKILL_TO_PROJECTS } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const usageLabel = {
  production: "Production",
  project: "Projects",
  exploring: "Exploring",
} as const;

export function SkillsEcosystem() {
  const [activeSkill, setActiveSkill] = useState<string>("LangGraph");

  const linkedProjects = useMemo(() => {
    const slugs = SKILL_TO_PROJECTS[activeSkill] || [];
    return PROJECTS.filter((p) => slugs.includes(p.slug));
  }, [activeSkill]);

  const activeMeta = useMemo(
    () =>
      SKILL_CATEGORIES.flatMap((c) => c.skills).find(
        (s) => s.name === activeSkill
      ),
    [activeSkill]
  );

  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] bg-[var(--bg-secondary)]/50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="Technical Stack"
          title="Tools across AI & full-stack systems."
          description="Select any technology to inspect where it is used across my projects."
          align="split"
          action={
            <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Production
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--mint-ink)]" />
                Projects
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]" />
                Exploring
              </span>
            </div>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Open hairline-divided rows (replaces heavy 4-box card soup) */}
          <div className="divide-y divide-[var(--border)] lg:col-span-8">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="grid gap-3 py-5 first:pt-0 sm:grid-cols-[190px_1fr] sm:gap-6"
              >
                <div>
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => {
                    const isActive = activeSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setActiveSkill(skill.name)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                          isActive
                            ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg)]"
                            : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isActive
                              ? "bg-[var(--bg)]"
                              : skill.usage === "production"
                                ? "bg-[var(--accent)]"
                                : skill.usage === "project"
                                  ? "bg-[var(--mint-ink)]"
                                  : "bg-[var(--text-muted)]"
                          )}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Single elevated relationship inspector */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Project Map
                </p>
                {activeMeta ? (
                  <span className="font-mono text-[10px] text-[var(--accent)] uppercase">
                    {usageLabel[activeMeta.usage]}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                {activeSkill}
              </h3>

              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  {linkedProjects.length > 0
                    ? `Used in ${linkedProjects.length} ${linkedProjects.length === 1 ? "project" : "projects"}`
                    : "Usage context"}
                </p>

                {linkedProjects.length > 0 ? (
                  <ul className="mt-3 divide-y divide-[var(--border)]">
                    {linkedProjects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group flex items-center justify-between gap-3 py-3 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                              {project.name}
                            </p>
                            <p className="truncate text-xs text-[var(--text-muted)]">
                              {project.categories[0]} · {project.year}
                            </p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Applied across daily engineering workflows, professional work, or active exploration outside the nine public showcase repositories.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
