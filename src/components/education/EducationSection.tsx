import { Award, GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/education";
import { ACHIEVEMENTS } from "@/data/achievements";
import { Reveal } from "@/components/animations/Reveal";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Education
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl">
              Academic Foundation
            </h2>

            <div className="mt-8 space-y-6">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="border-t border-[var(--border)] pt-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                        <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)]">
                          {edu.institution}
                        </h3>
                        <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                          {edu.degree}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                          {edu.duration} · {edu.location}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                      {edu.cgpa}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 pl-11 text-sm text-[var(--text-secondary)]">
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Credentials &amp; Milestones
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl">
              Achievements
            </h2>

            <div className="mt-8 space-y-6">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="border-t border-[var(--border)] pt-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--mint-ink)]">
                        <Award className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)]">
                          {ach.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {ach.organization} · {ach.period}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                      {ach.badge}
                    </span>
                  </div>
                  <p className="mt-3 pl-11 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {ach.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
