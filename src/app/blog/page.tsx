import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Journal",
  description:
    "Future technical articles by Rohit Maurya covering Agentic AI, LangGraph, RAG, LLM Engineering, Next.js, and backend architecture.",
};

const CATEGORIES = [
  "Agentic AI",
  "LangGraph",
  "RAG",
  "LLM Engineering",
  "Next.js",
  "Backend Architecture",
  "System Design",
  "Developer Learnings",
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
      <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
        Engineering Journal · MDX Ready
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
        Writing &amp; Field Notes
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
        A dedicated home for technical essays and post-mortems on building reliable multi-agent workflows, RAG systems, and scalable web backends.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <span
            key={c}
            className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="mt-12 rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg-secondary)]/50 p-10 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
          <BookOpen className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
          No published articles yet
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          This route supports future MDX articles without cluttering the portfolio with fabricated dates or filler content. In the meantime, explore the engineering case studies.
        </p>
        <Link
          href="/projects"
          className="mt-6 inline-flex items-center rounded-md bg-[var(--text-primary)] px-4 py-2 text-xs font-medium text-[var(--bg)] hover:opacity-90"
        >
          Browse Case Studies
        </Link>
      </div>
    </div>
  );
}
