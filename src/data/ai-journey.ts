import type { AIJourneyStage } from "@/types/portfolio";

export const AI_JOURNEY_STAGES: AIJourneyStage[] = [
  {
    index: "01",
    title: "Full-Stack Development",
    subtitle: "Foundation in production web & API engineering",
    status: "production",
    description:
      "Built strong fundamentals across React, Node.js, Express, MongoDB, SQL, authentication, REST APIs, and responsive UI architecture through internships and backend roles.",
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    evidence: "SkillFied Mentor internship, Bulkdoor backend role, Writecream full-stack work",
  },
  {
    index: "02",
    title: "Python & AI Foundations",
    subtitle: "Transitioning into typed APIs & model ecosystems",
    status: "production",
    description:
      "Strengthened Python engineering alongside FastAPI, Pydantic v2, SQLAlchemy, structured data validation, and foundational Generative AI concepts through Coder's Gyan certification.",
    technologies: ["Python", "FastAPI", "Pydantic", "PostgreSQL", "Prompt Engineering"],
    evidence: "SmartHire FastAPI backend & Coder's Gyan Generative AI certification",
  },
  {
    index: "03",
    title: "LLM Application Engineering",
    subtitle: "Structured outputs, streaming & resilient routing",
    status: "production",
    description:
      "Moved from raw API prompts to reliable application layers: strict JSON schemas, Server-Sent Events streaming, rate limiting, token budgeting, and multi-provider fallback routing.",
    technologies: ["Gemini", "Groq", "OpenRouter", "Zod", "SSE Streaming"],
    evidence: "Resume Analyzer, HelpDesk AI, PrepMate LLM circuit-breaker router",
  },
  {
    index: "04",
    title: "RAG & Vector Search",
    subtitle: "Grounding answers in private documents",
    status: "projects",
    description:
      "Engineered document ingestion pipelines with PDF parsing, recursive chunking, embeddings, and vector similarity search to answer internal policy and document questions accurately.",
    technologies: ["Qdrant", "Pinecone", "Gemini Embeddings", "OpenAI Embeddings", "LangChain"],
    evidence: "Enterprise IQ (Pinecone RAG) and CortexAI (Qdrant PDF RAG)",
  },
  {
    index: "05",
    title: "LangChain & LangGraph",
    subtitle: "Stateful graphs instead of brittle chains",
    status: "projects",
    description:
      "Adopted LangGraph state machines for routing, conditional branching, tool execution nodes, thread-scoped checkpoint memory, and traceable multi-step workflows.",
    technologies: ["LangChain", "LangGraph", "StateGraph", "MemorySaver", "ToolNode"],
    evidence: "Buddy AI, CortexAI router graph, PrepMate interview & roadmap agents",
  },
  {
    index: "06",
    title: "Tool Calling & MCP",
    subtitle: "Connecting models to live external capabilities",
    status: "exploring",
    description:
      "Implemented tool calling for live web search (Tavily), PDF/PPT generation, and email/webhook workflows in projects while actively exploring Model Context Protocol (MCP) integrations.",
    technologies: ["Tavily Search", "Tool Calling", "MCP", "Webhooks"],
    evidence: "Live tool execution in Buddy AI & CortexAI; actively exploring MCP standards",
  },
  {
    index: "07",
    title: "Multi-Agent Systems",
    subtitle: "Coordinated specialists with clear responsibilities",
    status: "production",
    description:
      "Designed multi-agent architectures where an orchestrator delegates to domain specialists for storylines, asset retrieval, audio, quality checks, coding, slides, vision, and hiring triage.",
    technologies: ["Multi-Agent Systems", "Dynamic Routing", "Human-in-the-Loop", "LLM Evaluation"],
    evidence: "5+ agents on Airbrush (Writecream), 8 agent files in CortexAI, SmartHire recruitment agent",
  },
  {
    index: "08",
    title: "Production AI Systems",
    subtitle: "Queues, billing, security, Docker & AWS",
    status: "production",
    description:
      "Hardened AI products for real users with BullMQ worker fleets, Redis rate limits, RBAC, audit logs, coin/credit billing ledgers, containerized builds, and AWS deployments.",
    technologies: ["Docker", "AWS EC2/S3/CloudFront", "Redis", "BullMQ", "RBAC", "Audit Logs"],
    evidence: "Writecream email automation, CortexAI AWS deployment, MailFlow Turborepo monorepo, SmartHire ATS",
  },
];
