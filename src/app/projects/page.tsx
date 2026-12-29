import type { Metadata } from "next";
import { ProjectsArchiveClient } from "@/components/projects/ProjectsArchiveClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All nine audited engineering projects by Rohit Maurya across Agentic AI, LangGraph multi-agent systems, RAG pipelines, AI SaaS, and full-stack web architecture.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
          Archive · 01 – 09
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
          Projects &amp; Case Studies
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Filter by category or technology to explore every project audited directly against its source repository and live deployment.
        </p>
      </div>

      <ProjectsArchiveClient />
    </div>
  );
}
