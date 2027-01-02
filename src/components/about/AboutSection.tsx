import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SectionBackground } from "@/components/background/GeometricDecorations";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip border-b-2 border-[var(--border)] bg-[var(--bg-subtle)]/55 py-20 sm:py-24"
    >
      <SectionBackground variant="about" />
      <div className="relative z-10 mx-auto max-w-[1220px] px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              index="02"
              label="About Me"
              title="Complete products, start to finish."
              accent="coral"
            />

            <div className="mt-8 space-y-4 border-t-2 border-[var(--border)] pt-6 font-mono text-[12px]">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
                <span className="text-[var(--text-muted)] uppercase">Degree</span>
                <span className="text-right font-semibold text-[var(--text-primary)]">
                  B.Tech CSE · GGSIPU Delhi
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
                <span className="text-[var(--text-muted)] uppercase">Score</span>
                <span className="bg-[var(--accent-lime)] px-2 py-0.5 font-bold text-[#171717]">
                  CGPA 9.04 / 10
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
                <span className="text-[var(--text-muted)] uppercase">GATE CSE</span>
                <span className="text-right font-semibold text-[var(--text-primary)]">
                  2024 &amp; 2025 · Best Rank 6380
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-[var(--text-muted)] uppercase">Base</span>
                <span className="text-right font-semibold text-[var(--text-primary)]">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="space-y-5 text-[16.5px] leading-[1.75] text-[var(--text-secondary)]">
              <p className="font-heading text-[22px] leading-[1.35] font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[26px]">
                I enjoy building complete software products — from frontend experiences to scalable backend systems and reliable AI integrations.
              </p>

              <p>
                I graduated with a B.Tech in Computer Science and Engineering from Guru Gobind Singh Indraprastha University (9.04/10 CGPA) and qualified GATE CS in both 2024 and 2025. My foundation comes from real full-stack product engineering: React, Next.js, Node.js, Express, FastAPI, PostgreSQL, MongoDB, Redis, and Dockerized deployments.
              </p>

              <p>
                Over time, my work expanded naturally into applied AI and Agentic AI — moving from simple API prompts into LangGraph multi-agent routing, RAG vector retrieval (Qdrant &amp; Pinecone), automated evaluation rubrics, background worker queues, and multi-LLM fallback orchestration that holds up in production.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                className="nb-btn inline-flex items-center gap-2 bg-[var(--accent-lime)] px-5 py-2.5 text-[13.5px] font-bold text-[#171717]"
              >
                <Download className="h-4 w-4" strokeWidth={2.2} />
                <span>Download Resume</span>
              </a>
              <Link
                href="/projects"
                className="nb-btn inline-flex items-center gap-1.5 bg-[var(--surface)] px-5 py-2.5 text-[13.5px] font-bold text-[var(--text-primary)]"
              >
                <span>Browse All 10 Projects</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
