import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SectionBackground } from "@/components/background/GeometricDecorations";
import { cn } from "@/lib/utils";

const FLOW_LAYERS = [
  {
    step: "01",
    label: "Foundations",
    accent: "bg-[var(--accent-lime)] text-[#171717]",
    nodes: [
      {
        title: "Large Language Models",
        note: "Gemini, Groq, OpenRouter & NVIDIA integration.",
        project: { name: "All 10 AI Builds", href: "/projects" },
      },
      {
        title: "Prompt Engineering",
        note: "Strict JSON schemas and grounded evaluation rubrics.",
        project: { name: "Resume Analyzer", href: "/projects/resume-analyzer" },
      },
      {
        title: "LLM Routing",
        note: "Fallback chains and circuit breakers across providers.",
        project: { name: "PrepMate", href: "/projects/prepmate" },
      },
    ],
  },
  {
    step: "02",
    label: "Retrieval & Context",
    accent: "bg-[var(--accent-blue)] text-white",
    nodes: [
      {
        title: "Vector Databases",
        note: "Semantic similarity search with Qdrant & Pinecone.",
        project: { name: "Enterprise IQ", href: "/projects/enterprise-iq" },
      },
      {
        title: "Retrieval-Augmented Generation",
        note: "PDF ingestion, chunking, embeddings & grounded answers.",
        project: { name: "CortexAI", href: "/projects/cortex-ai" },
      },
      {
        title: "Agent Memory & Workflows",
        note: "Thread-scoped checkpointing and state persistence.",
        project: { name: "Buddy AI", href: "/projects/buddy-ai" },
      },
    ],
  },
  {
    step: "03",
    label: "Agent Orchestration",
    accent: "bg-[var(--accent-coral)] text-[#171717]",
    nodes: [
      {
        title: "LangChain",
        note: "Loaders, splitters, embedding wrappers & tool chains.",
        project: { name: "Enterprise IQ", href: "/projects/enterprise-iq" },
      },
      {
        title: "LangGraph",
        note: "Stateful routing graphs, conditional edges & ToolNode.",
        project: { name: "CortexAI", href: "/projects/cortex-ai" },
      },
      {
        title: "Tool Calling & MCP",
        note: "Live web search (Tavily) & active MCP exploration.",
        project: { name: "Buddy AI", href: "/projects/buddy-ai" },
      },
    ],
  },
  {
    step: "04",
    label: "Systems & Production",
    accent: "bg-[#171717] text-[var(--accent-lime)] dark:bg-[#F9F7F1] dark:text-[#171717]",
    nodes: [
      {
        title: "Multi-Agent Systems",
        note: "Specialized agent delegation & human-in-the-loop review.",
        project: { name: "SmartHire", href: "/projects/smarthire" },
      },
      {
        title: "AI Application Architecture",
        note: "API gateways, SSE streaming, queues & billing ledgers.",
        project: { name: "MailFlow", href: "/projects/mailflow" },
      },
      {
        title: "Multimodal Pipelines",
        note: "Whisper STT, headless Chrome, TTS & rendered MP4s.",
        project: { name: "Keyframe", href: "/projects/keyframe" },
      },
    ],
  },
];

export function AIJourneySection() {
  return (
    <section
      id="ai-journey"
      className="relative overflow-x-clip border-b-2 border-[var(--border)] bg-[var(--bg-subtle)]/50 py-20 sm:py-24"
    >
      <SectionBackground variant="ai" />
      <div className="relative z-10 mx-auto max-w-[1220px] px-6 sm:px-8">
        <SectionHeading
          index="05"
          label="AI & Agentic Journey"
          title="How the pieces connect."
          description="A map of the AI engineering concepts I use in practice — linked directly to the projects where each layer is implemented."
          accent="blue"
        />

        <div className="mt-12 space-y-4">
          {FLOW_LAYERS.map((layer, layerIdx) => (
            <Reveal key={layer.step} delay={layerIdx * 0.05}>
              <div>
                <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
                  {/* Layer label block */}
                  <div
                    className={cn(
                      "flex flex-col justify-between border-2 border-[var(--border)] p-4 nb-shadow-sm lg:col-span-3",
                      layer.accent
                    )}
                  >
                    <span className="font-mono text-[11px] font-bold">
                      LAYER {layer.step}
                    </span>
                    <h3 className="font-heading mt-3 text-xl font-bold uppercase">
                      {layer.label}
                    </h3>
                  </div>

                  {/* Nodes */}
                  <div className="grid gap-3 sm:grid-cols-3 lg:col-span-9">
                    {layer.nodes.map((node) => (
                      <div
                        key={node.title}
                        className="flex flex-col justify-between border-2 border-[var(--border)] bg-[var(--surface)] p-4"
                      >
                        <div>
                          <h4 className="font-heading text-[15px] font-bold text-[var(--text-primary)]">
                            {node.title}
                          </h4>
                          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                            {node.note}
                          </p>
                        </div>
                        <Link
                          href={node.project.href}
                          className="mt-3 inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[var(--accent-blue)] uppercase hover:underline"
                        >
                          <span>{node.project.name}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {layerIdx < FLOW_LAYERS.length - 1 ? (
                  <div className="flex justify-center py-2" aria-hidden="true">
                    <ArrowDown className="h-5 w-5 text-[var(--text-primary)]" strokeWidth={2.5} />
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
