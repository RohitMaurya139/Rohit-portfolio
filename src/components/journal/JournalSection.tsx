import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const JOURNAL_TOPICS = [
  "Agentic AI",
  "LangGraph",
  "RAG",
  "LLM Engineering",
  "Next.js",
  "Backend Architecture",
  "System Design",
  "Developer Learnings",
];

export function JournalSection() {
  return (
    <section
      id="journal"
      className="border-b border-[var(--border)] bg-[var(--bg-secondary)]/40 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          label="Journal"
          title="Notes & write-ups — coming soon."
          description="Upcoming technical posts covering multi-agent architecture, LangGraph, RAG, and production backend patterns."
          align="split"
          action={
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-primary)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
            >
              <span>Open Journal</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        <div className="mt-10 rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--accent)]">
                <BookOpen className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  First articles in progress
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  This MDX-ready journal will host architecture breakdowns and field notes as they&apos;re completed.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
            <span className="mr-1 font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase self-center">
              Planned Topics
            </span>
            {JOURNAL_TOPICS.map((topic) => (
              <span
                key={topic}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
