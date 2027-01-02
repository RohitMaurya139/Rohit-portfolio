import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Github,
} from "lucide-react";
import {
  PROJECTS,
  getProjectBySlug,
  getRelatedProjects,
} from "@/data/projects";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} — ${project.subtitle}`,
      description: project.shortDescription,
      images: project.screenshot ? [{ url: project.screenshot }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 3);
  const { caseStudy } = project;

  return (
    <article className="pb-24">
      {/* Header / Hero */}
      <header className="border-b border-[var(--border)] bg-[var(--bg-secondary)]/40 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase">
              Project {project.index}
            </span>
            <span className="text-[var(--border)]">·</span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.categories.join(" / ")}
            </span>
            <span className="text-[var(--border)]">·</span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.year}
            </span>
            <span className="text-[var(--border)]">·</span>
            {project.liveStatus === "live" && project.liveUrl ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border)]" />
                Live Demo Offline
              </span>
            )}
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {caseStudy.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveStatus === "live" && project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--text-primary)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-[var(--border)] px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]">
                Live deployment currently offline
              </span>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface)]"
            >
              <Github className="h-4 w-4" strokeWidth={1.75} />
              <span>View Repository</span>
            </a>
          </div>

          {/* Media */}
          <div className="mt-12">
            <ProjectMedia project={project} aspectClass="aspect-[16/9.5]" priority />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-5xl px-5 pt-16 sm:px-8">
        {/* Audit note (when applicable) */}
        {caseStudy.auditNote ? (
          <div className="mb-12 flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--mint-ink)]" />
            <p>
              <strong className="font-semibold text-[var(--text-primary)]">
                Verification note:{" "}
              </strong>
              {caseStudy.auditNote}
            </p>
          </div>
        ) : null}

        {/* Problem & Solution */}
        <section className="grid gap-10 border-b border-[var(--border)] pb-14 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
              01 / Problem Statement
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {caseStudy.problemStatement}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--mint-ink)] uppercase">
              02 / Engineering Solution
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {caseStudy.solution}
            </p>
          </div>
        </section>

        {/* Architecture */}
        {caseStudy.architectureLayers && caseStudy.architectureLayers.length > 0 ? (
          <section className="border-b border-[var(--border)] py-14">
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              03 / System Architecture
            </h2>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Verified runtime layers
            </p>
            <div className="mt-6">
              <ArchitectureDiagram
                layers={caseStudy.architectureLayers}
                note={caseStudy.architectureNote}
              />
            </div>
          </section>
        ) : null}

        {/* Stack & Features */}
        <section className="grid gap-12 border-b border-[var(--border)] py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Key Capabilities
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Technical Challenges */}
        <section className="border-b border-[var(--border)] py-14">
          <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
            Technical Challenges
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudy.technicalChallenges.map((c) => (
              <div
                key={c.title}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]/50 p-5"
              >
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {c.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Decisions & Lessons Learned */}
        <section className="grid gap-12 border-b border-[var(--border)] py-14 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Engineering Decisions
            </h2>
            <div className="mt-5 space-y-5">
              {caseStudy.engineeringDecisions.map((d) => (
                <div key={d.decision} className="border-l-2 border-[var(--accent)] pl-4">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {d.decision}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {d.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Lessons Learned
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {caseStudy.lessonsLearned.map((lesson, i) => (
                <li key={i} className="flex gap-3">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    0{i + 1}
                  </span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Projects */}
        <section className="pt-14">
          <div className="flex items-baseline justify-between">
            <h2 className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase">
              Related Case Studies
            </h2>
            <Link
              href="/projects"
              className="font-mono text-xs text-[var(--accent)] hover:underline"
            >
              View all 10 →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="group rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]/40 p-5 transition-colors hover:border-[var(--accent)]"
              >
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {rel.index} · {rel.year}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  {rel.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {rel.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
