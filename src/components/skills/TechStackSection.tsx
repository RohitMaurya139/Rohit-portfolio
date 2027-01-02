"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  SiC,
  SiCloudinary,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiLanggraph,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiQdrant,
  SiReact,
  SiRedis,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  ArrowUpRight,
  Bot,
  Boxes,
  Cloud,
  Code2,
  Database,
  Layers,
  Network,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionBackground } from "@/components/background/GeometricDecorations";
import { cn } from "@/lib/utils";

interface TechItem {
  name: string;
  category: string;
  description: string;
  projects: string[];
  Icon: IconType | React.ComponentType<{ className?: string }>;
}

const GROUPS: { id: string; title: string; accent: string; items: TechItem[] }[] = [
  {
    id: "languages",
    title: "Programming Languages",
    accent: "bg-[var(--accent-lime)] text-[#171717]",
    items: [
      { name: "JavaScript", category: "Languages", description: "Core language across Node.js backends, React UIs, and scripts.", projects: ["cortex-ai", "prepmate", "keyframe", "enterprise-iq", "resume-analyzer", "buddy-ai"], Icon: SiJavascript },
      { name: "TypeScript", category: "Languages", description: "Strict type safety across Next.js apps and Turborepo packages.", projects: ["nova-ai", "smarthire", "mailflow", "helpdesk-ai"], Icon: SiTypescript },
      { name: "Python", category: "Languages", description: "FastAPI services, Pydantic v2, and AI agent orchestration.", projects: ["nova-ai", "smarthire", "keyframe"], Icon: SiPython },
      { name: "Java", category: "Languages", description: "Academic computer science & problem-solving fundamentals.", projects: [], Icon: SiOpenjdk },
      { name: "C", category: "Languages", description: "Core systems coursework from B.Tech CSE.", projects: [], Icon: SiC },
      { name: "C++", category: "Languages", description: "Data structures, algorithms, and GATE CS preparation.", projects: [], Icon: SiCplusplus },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    accent: "bg-[var(--accent-blue)] text-white",
    items: [
      { name: "HTML5", category: "Frontend", description: "Semantic markup and HyperFrames video composition.", projects: ["cortex-ai", "prepmate", "keyframe", "helpdesk-ai"], Icon: SiHtml5 },
      { name: "CSS3", category: "Frontend", description: "Design tokens, responsive layouts, and theme architecture.", projects: ["cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe"], Icon: SiCss },
      { name: "React.js", category: "Frontend", description: "Interactive interfaces, streaming chat UIs, and dashboards.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe", "helpdesk-ai", "enterprise-iq", "resume-analyzer", "buddy-ai"], Icon: SiReact },
      { name: "Next.js", category: "Frontend", description: "App Router, route handlers, SSR/SSG, and SEO.", projects: ["nova-ai", "smarthire", "mailflow", "helpdesk-ai"], Icon: SiNextdotjs },
      { name: "Redux Toolkit", category: "Frontend", description: "Client state management for multi-mode AI workspaces.", projects: ["cortex-ai", "prepmate"], Icon: SiRedux },
      { name: "Tailwind CSS", category: "Frontend", description: "Utility-first design systems and theme variables.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe", "helpdesk-ai", "enterprise-iq", "resume-analyzer", "buddy-ai"], Icon: SiTailwindcss },
      { name: "Material UI", category: "Frontend", description: "Component library explored for data-dense interfaces.", projects: [], Icon: SiMui },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    accent: "bg-[var(--accent-coral)] text-[#171717]",
    items: [
      { name: "Node.js", category: "Backend", description: "Microservices, API gateways, SSE streaming, and BullMQ workers.", projects: ["cortex-ai", "prepmate", "mailflow", "keyframe", "enterprise-iq", "resume-analyzer", "buddy-ai"], Icon: SiNodedotjs },
      { name: "Express.js", category: "Backend", description: "REST APIs, auth middleware, rate limiting, and proxies.", projects: ["cortex-ai", "prepmate", "keyframe", "enterprise-iq", "resume-analyzer", "buddy-ai"], Icon: SiExpress },
      { name: "FastAPI", category: "Backend", description: "Typed Python REST APIs with SQLAlchemy and Alembic.", projects: ["nova-ai", "smarthire"], Icon: SiFastapi },
      { name: "REST APIs", category: "Backend", description: "Versioned contracts, webhooks, auth, and error handling.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe", "helpdesk-ai", "enterprise-iq", "resume-analyzer", "buddy-ai"], Icon: Code2 },
      { name: "GraphQL", category: "Backend", description: "Explored for typed flexible API schemas.", projects: [], Icon: SiGraphql },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    accent: "bg-[var(--accent-lime)] text-[#171717]",
    items: [
      { name: "MongoDB", category: "Databases", description: "Document store for threads, campaigns, and SaaS records.", projects: ["cortex-ai", "prepmate", "mailflow", "helpdesk-ai"], Icon: SiMongodb },
      { name: "PostgreSQL", category: "Databases", description: "Multi-tenant relational schemas via SQLAlchemy & Alembic.", projects: ["nova-ai", "smarthire"], Icon: SiPostgresql },
      { name: "MySQL", category: "Databases", description: "Relational SQL querying and schema modeling.", projects: [], Icon: SiMysql },
      { name: "Redis", category: "Databases", description: "Session stores, rate limits, and BullMQ job queues.", projects: ["cortex-ai", "prepmate", "mailflow"], Icon: SiRedis },
    ],
  },
  {
    id: "ai",
    title: "AI & Agent Engineering",
    accent: "bg-[var(--accent-blue)] text-white",
    items: [
      { name: "LLMs", category: "AI & Agents", description: "Multi-provider Gemini, Groq, OpenRouter, and NVIDIA integration.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe", "resume-analyzer", "helpdesk-ai", "enterprise-iq", "buddy-ai"], Icon: Bot },
      { name: "LangChain", category: "AI & Agents", description: "Document loaders, chunking, embeddings, and tool chains.", projects: ["cortex-ai", "enterprise-iq", "buddy-ai"], Icon: SiLangchain },
      { name: "LangGraph", category: "AI & Agents", description: "Stateful agent routing, ToolNode, and checkpoint memory.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "keyframe", "buddy-ai"], Icon: SiLanggraph },
      { name: "RAG", category: "AI & Agents", description: "PDF ingestion, semantic retrieval, and grounded answers.", projects: ["nova-ai", "cortex-ai", "enterprise-iq", "helpdesk-ai"], Icon: Layers },
      { name: "MCP", category: "AI & Agents", description: "Model Context Protocol standards for external tool servers.", projects: [], Icon: Terminal },
      { name: "Multi-Agent Systems", category: "AI & Agents", description: "Specialized agent delegation across routing graphs.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate"], Icon: Network },
      { name: "Prompt Engineering", category: "AI & Agents", description: "Strict JSON schemas and anchored evaluation prompts.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "resume-analyzer", "helpdesk-ai"], Icon: Sparkles },
      { name: "Embeddings", category: "AI & Agents", description: "Semantic vector representations via Gemini and OpenAI.", projects: ["nova-ai", "cortex-ai", "smarthire", "enterprise-iq"], Icon: Boxes },
      { name: "Vector Databases", category: "AI & Agents", description: "Qdrant, pgvector, and Pinecone for similarity search.", projects: ["nova-ai", "cortex-ai", "enterprise-iq"], Icon: Database },
      { name: "AI API Integration", category: "AI & Agents", description: "Streaming SSE, retries, fallbacks, and token limits.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "helpdesk-ai", "resume-analyzer"], Icon: Wrench },
    ],
  },
  {
    id: "cloud",
    title: "Tools & Cloud",
    accent: "bg-[var(--accent-coral)] text-[#171717]",
    items: [
      { name: "Git", category: "Tools & Cloud", description: "Branching, code reviews, and release workflows.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe"], Icon: SiGit },
      { name: "GitHub", category: "Tools & Cloud", description: "Repositories, Actions CI, and issue tracking.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe"], Icon: SiGithub },
      { name: "Docker", category: "Tools & Cloud", description: "Multi-service Compose stacks and reproducible builds.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate", "mailflow", "keyframe"], Icon: SiDocker },
      { name: "AWS", category: "Tools & Cloud", description: "EC2, S3 presigned storage, and CloudFront deployments.", projects: ["nova-ai", "cortex-ai", "smarthire", "prepmate"], Icon: Cloud },
      { name: "Qdrant", category: "Tools & Cloud", description: "Vector search backend for CortexAI PDF RAG.", projects: ["cortex-ai"], Icon: SiQdrant },
      { name: "Postman", category: "Tools & Cloud", description: "REST API verification and debugging.", projects: [], Icon: SiPostman },
      { name: "Firebase", category: "Tools & Cloud", description: "Google authentication and user sessions.", projects: ["cortex-ai", "prepmate"], Icon: SiFirebase },
      { name: "Cloudinary", category: "Tools & Cloud", description: "Explored for media storage and transforms.", projects: [], Icon: SiCloudinary },
    ],
  },
];

export function TechStackSection() {
  const [selectedName, setSelectedName] = useState("LangGraph");

  const active = useMemo(() => {
    for (const g of GROUPS) {
      const f = g.items.find((i) => i.name === selectedName);
      if (f) return f;
    }
    return GROUPS[4].items[2];
  }, [selectedName]);

  const linkedProjects = useMemo(
    () => PROJECTS.filter((p) => active.projects.includes(p.slug)),
    [active]
  );

  const ActiveIcon = active.Icon;

  return (
    <section
      id="stack"
      className="relative overflow-x-clip border-b-2 border-[var(--border)] bg-[var(--bg-subtle)]/40 py-20 sm:py-24"
    >
      <SectionBackground variant="tech" />
      <div className="relative z-10 mx-auto max-w-[1220px] px-6 sm:px-8">
        <SectionHeading
          index="03"
          label="Technology Stack"
          title="Tools I build with."
          description="Click any icon to inspect verified projects where that technology is used. No fake skill bars or arbitrary percentages."
          accent="blue"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Open icon groups */}
          <div className="space-y-9 lg:col-span-8">
            {GROUPS.map((group) => (
              <div key={group.id}>
                <div className="mb-3.5 flex items-center gap-3 border-b-2 border-[var(--border)] pb-2">
                  <span className={cn("h-3 w-3 border border-[#171717]", group.accent)} aria-hidden="true" />
                  <h3 className="font-mono text-[11.5px] font-bold tracking-[0.12em] text-[var(--text-primary)] uppercase">
                    {group.title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                  {group.items.map((item) => {
                    const Icon = item.Icon;
                    const isSelected = item.name === selectedName;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedName(item.name)}
                        className={cn(
                          "group flex items-center gap-2.5 border-2 px-3 py-2.5 text-left transition-all",
                          isSelected
                            ? "border-[var(--border)] bg-[var(--accent-lime)] text-[#171717] nb-shadow-sm"
                            : "border-transparent bg-transparent text-[var(--text-primary)] hover:border-[var(--border)] hover:bg-[var(--surface)]"
                        )}
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-6" />
                        <span className="truncate text-[13px] font-semibold">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Sticky verified-project inspector */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="border-2 border-[var(--border)] bg-[var(--surface)] p-6 nb-shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-11 w-11 items-center justify-center border-2 border-[#171717] bg-[var(--accent-lime)] text-[#171717]">
                  <ActiveIcon className="h-5 w-5" />
                </span>
                <span className="border-2 border-[var(--border)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                  {active.category}
                </span>
              </div>

              <h3 className="font-heading mt-5 text-2xl font-bold text-[var(--text-primary)] uppercase">
                {active.name}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {active.description}
              </p>

              <div className="mt-6 border-t-2 border-[var(--border)] pt-4">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {linkedProjects.length > 0
                    ? `Verified Projects (${linkedProjects.length})`
                    : "Usage Context"}
                </p>

                {linkedProjects.length > 0 ? (
                  <ul className="mt-3 divide-y divide-[var(--border-subtle)]">
                    {linkedProjects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group flex items-center justify-between gap-2 py-2.5 text-sm font-bold text-[var(--text-primary)] hover:underline"
                        >
                          <span>{project.name}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    Used across coursework, backend debugging, or exploration outside the ten catalogued public portfolio repositories.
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
