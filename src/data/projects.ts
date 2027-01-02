import type { Project } from "@/types/portfolio";

export const PROJECTS: Project[] = [
  {
    slug: "nova-ai",
    index: "01",
    name: "NOVA AI",
    tagline: "One workspace. Infinite possibilities.",
    subtitle: "All-in-One Multi-Agent AI Workspace (Zero-Cost Stack)",
    shortDescription:
      "An all-in-one AI workspace deployed at ₹0 infrastructure cost — unifying chat, web research, RAG-based document Q&A, image generation, exportable PDF/DOCX/PPTX files, Google OAuth, Razorpay credit billing, and 60+ ready-to-use AI tools across writing, coding, marketing, and productivity.",
    tier: "flagship",
    categories: ["Agentic AI", "AI SaaS", "RAG"],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "LangGraph",
      "Docker",
      "AWS",
    ],
    year: "2027",
    githubUrl: "https://github.com/RohitMaurya139/nov-ai",
    liveUrl: "https://nov-ai-sigma.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/nova-ai.png",
    accentHue: "violet",
    metricsNote: "60+ AI tools · pgvector RAG · ₹0 infrastructure stack",
    caseStudy: {
      overview:
        "NOVA AI brings everyday AI workflows into one unified workspace so users no longer have to jump between separate chat apps, web-search tools, PDF readers, image generators, and prompt templates — engineered and deployed end to end on a strict ₹0 infrastructure budget.",
      problemStatement:
        "Users juggle separate tools for chat, web research, document Q&A, image creation, and document export, while builders running multi-capability AI workspaces face rising hosting and API costs.",
      solution:
        "Built a Next.js 15 (React 19, TypeScript, Tailwind CSS) frontend on Vercel paired with a FastAPI (Python) backend, PostgreSQL with pgvector, LangGraph multi-agent workflows, and a separate background worker — all Dockerized on AWS EC2 behind Nginx with HTTPS, AWS S3 file storage, and automatic free-tier model rotation across Gemini, Groq, and NVIDIA.",
      mainChallenge:
        "Keeping a multi-agent workspace with document Q&A, web research, image generation, and file exports reliable and responsive while operating strictly within free-tier infrastructure and AI API limits.",
      features: [
        "Unified chat, live web research, RAG-based document Q&A, and AI image generation in one workspace",
        "60+ specialized AI tools spanning writing, coding, marketing, and productivity",
        "Exportable PDF, DOCX, and PPTX document generation with AWS S3 storage",
        "Google OAuth authentication, credit-based wallet management, and Razorpay payment integration",
        "LangGraph multi-agent orchestration paired with a separate background worker",
        "PostgreSQL with pgvector for document storage and retrieval-augmented Q&A",
        "Automatic free-tier model rotation across Gemini, Groq, and NVIDIA",
        "Dockerized FastAPI backend running on AWS EC2 behind Nginx with HTTPS",
        "Next.js 15, React 19, TypeScript, and Tailwind CSS frontend deployed on Vercel",
      ],
      technicalChallenges: [
        {
          title: "Zero-Budget Multi-LLM Reliability",
          detail:
            "Designed automatic rotation across free-tier models from Gemini, Groq, and NVIDIA so individual provider limits or errors do not take the workspace down.",
        },
        {
          title: "Async Background Processing",
          detail:
            "Separated heavy workflows and file processing into a dedicated background worker running alongside the FastAPI server inside Docker on AWS EC2.",
        },
        {
          title: "Unified Document & Export Workflows",
          detail:
            "Combined pgvector-backed document Q&A with exportable PDF, Word, and PowerPoint generation persisted to AWS S3.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Vercel frontend + Dockerized FastAPI EC2 backend behind Nginx",
          rationale:
            "Serves the Next.js 15 UI cleanly on Vercel while running the Python API, PostgreSQL (pgvector), and background worker in Docker on EC2 with HTTPS.",
        },
        {
          decision: "PostgreSQL with pgvector over a separate vector database",
          rationale:
            "Consolidates relational workspace data and vector embeddings in one datastore, simplifying operations and keeping infrastructure cost at ₹0.",
        },
        {
          decision: "Automatic free-tier rotation (Gemini, Groq, NVIDIA)",
          rationale:
            "Distributes inference across multiple free-tier providers to stay reliable without paid hosting or API spend.",
        },
      ],
      lessonsLearned: [
        "Thoughtful architecture and multi-provider rotation make it possible to ship a full multi-agent AI workspace on a strict ₹0 infrastructure budget.",
        "Combining unified chat with 60 focused tools reduces friction between open-ended prompting and repeatable everyday tasks.",
      ],
      architectureLayers: [
        {
          title: "Frontend (Vercel)",
          nodes: [
            { label: "Next.js 15 + React 19", sublabel: "TypeScript · Tailwind CSS", group: "client" },
          ],
        },
        {
          title: "Edge & API (AWS EC2)",
          nodes: [
            { label: "Nginx (HTTPS)", sublabel: "Reverse proxy · TLS termination", group: "gateway" },
            { label: "FastAPI Server", sublabel: "Python · REST APIs · LangGraph", group: "service" },
            { label: "Background Worker", sublabel: "Separate async worker container", group: "service" },
          ],
        },
        {
          title: "AI Model Rotation (₹0 Free Tier)",
          nodes: [
            { label: "Gemini · Groq · NVIDIA", sublabel: "Automatic free-tier model rotation", group: "ai" },
          ],
        },
        {
          title: "Data & Storage",
          nodes: [
            { label: "PostgreSQL + pgvector", sublabel: "Relational data · Vector Q&A", group: "data" },
            { label: "AWS S3", sublabel: "Uploads · PDF / Word / PPT exports", group: "infra" },
          ],
        },
      ],
      architectureNote:
        "Architecture and feature details sourced from Rohit Maurya's project specification and updated resume (assets/resume.pdf).",
    },
  },
  {
    slug: "smarthire",
    index: "02",
    name: "SmartHire",
    tagline: "Intelligent hiring, powered by Agentic AI.",
    subtitle: "Multi-Tenant AI Applicant Tracking System (ATS)",
    shortDescription:
      "A multi-tenant AI-powered Applicant Tracking System and recruitment automation SaaS featuring organization-level data isolation, Google OAuth 2.0, RBAC, audit logging, explainable candidate matching, semantic talent rediscovery, and a LangGraph recruitment agent with human-in-the-loop workflows.",
    tier: "flagship",
    categories: ["Agentic AI", "AI SaaS", "Full-Stack"],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "LangGraph",
      "Docker",
      "AWS",
    ],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/smart-hire",
    liveUrl: "https://smart-hire-drab-tau.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/smarthire.png",
    accentHue: "sky",
    metricsNote: "Modular monolith · FastAPI + Next.js 15.5 · 42 pytest tests",
    caseStudy: {
      overview:
        "SmartHire is an end-to-end recruitment platform designed for startups, SMBs, and hiring agencies. It pairs strict multi-tenant SaaS fundamentals with an explainable AI recruitment engine that keeps humans in control of every hiring decision.",
      problemStatement:
        "Recruiters spend hours manually screening PDFs, losing past qualified candidates across spreadsheets, and facing opaque black-box scores from automated tools that lack org isolation or auditability.",
      solution:
        "Built a modular monolith combining Next.js 15.5 (React 19, TypeScript strict, Recharts) with a FastAPI + SQLAlchemy 2.x + PostgreSQL backend and a centralized ai_engine multi-LLM router supporting Gemini, Groq, and NVIDIA with mock-mode defaults for zero-cost testing.",
      mainChallenge:
        "Delivering explainable AI resume triage, semantic talent rediscovery, and automated workflows inside a strictly multi-tenant schema with zero PII leakage across organizations and full audit trails.",
      features: [
        "Organization-level multi-tenant data isolation with RBAC and comprehensive audit logging",
        "Google OAuth 2.0 and JWT/bcrypt authentication with custom workspace SMTP settings",
        "Automated PDF and DOCX resume parsing (pypdf, python-docx) with structured extraction",
        "LangGraph-powered recruitment agent with human-in-the-loop approvals",
        "Explainable candidate matching and bulk resume triage workflows",
        "Semantic talent rediscovery across historical applicant pools",
        "Centralized multi-LLM router (ai_engine) supporting Gemini, Groq, and NVIDIA providers",
        "Alembic database migrations, Docker Compose orchestration, and 42 automated pytest checks",
      ],
      technicalChallenges: [
        {
          title: "Explainability & Responsible AI",
          detail:
            "Every candidate evaluation surfaces supporting evidence and reasoning rather than an opaque numeric score, preserving human recruiter judgment before outreach.",
        },
        {
          title: "Multi-Tenant Security Boundaries",
          detail:
            "Organization scoping, RBAC permissions, encrypted credentials (cryptography), and audit logging are enforced across API routes and workspace settings.",
        },
        {
          title: "Zero-Cost Development & Testability",
          detail:
            "Built mock LLM defaults inside ai_engine alongside synthetic seed scripts (zero real PII) so the entire ATS workflow can be tested deterministically with pytest and Ruff.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Modular monolith over premature microservices",
          rationale:
            "Splitting cleanly into frontend/, backend/, and ai_engine/ maintains domain boundaries and single-process transactional integrity in PostgreSQL without distributed overhead.",
        },
        {
          decision: "FastAPI + Pydantic v2 + SQLAlchemy 2.x + Alembic",
          rationale:
            "Strong runtime validation, OpenAPI auto-docs at /docs, clean relational schema migrations, and fast native Python compatibility with LangGraph.",
        },
        {
          decision: "Comprehensive ADR & docs-driven development",
          rationale:
            "Repository maintains PRD, ER diagram, API docs, security/privacy docs, and Architecture Decision Records (ADR-001 through ADR-017).",
        },
      ],
      lessonsLearned: [
        "Centralizing LLM provider routing in its own package (ai_engine/) pays off immediately when switching models or running CI without API keys.",
        "Human-in-the-loop checkpoints turn risky automation into a workflow recruiters actually trust.",
      ],
      architectureLayers: [
        {
          title: "Presentation Layer",
          nodes: [
            { label: "Next.js 15.5 Frontend", sublabel: "React 19 · TypeScript · Recharts · Tailwind", group: "client" },
          ],
        },
        {
          title: "Application Layer (/api/v1)",
          nodes: [
            { label: "FastAPI Backend", sublabel: "Pydantic v2 · JWT/OAuth · RBAC · Audit Log", group: "service" },
            { label: "LangGraph Agent", sublabel: "Triage · Matching · Rediscovery · HITL", group: "ai" },
          ],
        },
        {
          title: "AI Engine & Providers",
          nodes: [
            { label: "ai_engine Router", sublabel: "Mock default · Gemini · Groq · NVIDIA", group: "ai" },
          ],
        },
        {
          title: "Data & Deployment",
          nodes: [
            { label: "PostgreSQL 16", sublabel: "SQLAlchemy 2.x · Alembic migrations", group: "data" },
            { label: "Docker + Caddy", sublabel: "Vercel frontend · EC2 backend prep", group: "infra" },
          ],
        },
      ],
      architectureNote:
        "Verified directly from README.md, backend/pyproject.toml, frontend/package.json, and docs/.",
    },
  },
  {
    slug: "cortex-ai",
    index: "03",
    name: "CortexAI",
    tagline: "One intelligent workspace. Multiple specialized AI agents.",
    subtitle: "Multi-Agent AI Assistant & Microservices Workspace",
    shortDescription:
      "A multi-agent AI workspace with an LLM router that dynamically dispatches requests to specialized agents across chat, live web search, coding, PDF/RAG workflows, slide generation, image generation, and vision analysis — streamed token-by-token over SSE.",
    tier: "featured",
    categories: ["Agentic AI", "AI SaaS", "RAG"],
    tech: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "LangGraph",
      "Qdrant",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS",
    ],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/cortexAI",
    liveUrl: "https://d131jmpwxmep1j.cloudfront.net/",
    liveStatus: "live",
    screenshot: "/images/projects/cortex-ai.png",
    accentHue: "violet",
    metricsNote: "5 microservices · 8 agent modules · 4 LLM providers",
    caseStudy: {
      overview:
        "CortexAI unifies everyday AI workflows into a single workspace where a LangGraph router inspects each prompt and delegates execution to specialized agents rather than forcing one generic prompt to handle code, PDFs, slides, web search, and images.",
      problemStatement:
        "Single-prompt chat interfaces struggle when users mix document retrieval, live search, slide generation, and image analysis in one conversation. Putting every tool and instruction into a single monolith prompt raises latency, degrades accuracy, and complicates billing and rate limits.",
      solution:
        "Architected a 5-service Node.js microservices backend behind an API Gateway. The agent service runs a LangGraph routing graph across 8 specialized agent modules (chat, coding, search, PDF, PDF RAG, PPT, image analyzer, and vision), streaming results back over Server-Sent Events with Qdrant vector retrieval, Redis memory/rate limiting, and Razorpay credit billing.",
      mainChallenge:
        "Coordinating SSE streaming across an API Gateway proxy and isolated microservices while enforcing per-user auth, Redis rate limits, and multi-provider LLM fallback without buffering streams.",
      features: [
        "Dynamic LangGraph LLM router selecting across 8 specialized agent modules: chat, coding, web search (Tavily), PDF generation, PDF RAG, PPTX generation, image analysis, and vision",
        "5-service Node.js microservices architecture: API Gateway, Auth, Chat, Agent, and Billing",
        "Real-time Server-Sent Events (SSE) token streaming through the gateway proxy",
        "Qdrant vector database RAG pipeline using Gemini embeddings and recursive text splitting",
        "Multi-provider LLM integration across Gemini, Groq, OpenRouter, and Google GenAI",
        "Document & slide generation via pdfkit and pptxgenjs, stored with AWS S3 presigned URLs",
        "Firebase authentication, Redis-backed rate limiting/memory, and Razorpay credit billing",
        "Dockerized deployment on AWS EC2 with S3 static SPA hosting behind CloudFront",
      ],
      technicalChallenges: [
        {
          title: "Unbuffered SSE Proxying",
          detail:
            "Standard HTTP proxies often buffer chunked responses. The gateway's custom proxy middleware strips auth-spoofing headers, injects verified user identity, and streams SSE frames end-to-end without buffering.",
        },
        {
          title: "Agent Isolation & Shared State",
          detail:
            "Keeping chat history, uploaded PDF context, and generated binary artifacts (PDF/PPTX/images) decoupled across 5 services required clean state boundaries and S3 presigned URL handoffs.",
        },
        {
          title: "Cost & Provider Resilience",
          detail:
            "Running multiple agent modes against free/paid tiers requires balancing latency, quota, and reliability across Gemini, Groq, and OpenRouter.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Single CloudFront distribution fronting S3 + EC2",
          rationale:
            "Routing /* to S3 and /api/* to EC2 behind one CloudFront origin gives HTTPS, clean same-origin cookies, and AWS Free Tier cost control.",
        },
        {
          decision: "Microservices behind a single trusted API Gateway",
          rationale:
            "Gateway terminates authentication and rate limiting on a single published port (:8000), keeping auth, chat, agent, and billing services on a private Docker network.",
        },
        {
          decision: "Monaco Editor + React Markdown in frontend",
          rationale:
            "Gives coding and technical responses IDE-quality viewing alongside rich markdown/GFM rendering.",
        },
      ],
      lessonsLearned: [
        "Dedicated routing graphs dramatically outperform monolithic system prompts once a product passes 3–4 distinct capabilities.",
        "Always write explicit streaming proxy tests in the API Gateway layer — buffering bugs rarely appear in direct service tests.",
        "Documenting free-tier deployment runbooks (DEPLOY.md) keeps multi-service infrastructure reproducible.",
      ],
      architectureLayers: [
        {
          title: "Edge & Client",
          nodes: [
            { label: "React + Vite SPA", sublabel: "Redux Toolkit · Monaco · SSE", group: "client" },
            { label: "AWS CloudFront", sublabel: "/* → S3 · /api/* → EC2", group: "infra" },
          ],
        },
        {
          title: "Gateway Layer (Port 8000)",
          nodes: [
            { label: "API Gateway", sublabel: "Auth verification · Header stripping · SSE Proxy", group: "gateway" },
          ],
        },
        {
          title: "Private Microservices Network",
          nodes: [
            { label: "Auth Service", sublabel: "Firebase Admin · Redis", group: "service" },
            { label: "Chat Service", sublabel: "Threads & Messages", group: "service" },
            { label: "Agent Service", sublabel: "LangGraph · 8 agent files", group: "ai" },
            { label: "Billing Service", sublabel: "Razorpay Credit Ledger", group: "service" },
          ],
        },
        {
          title: "AI & Data Infrastructure",
          nodes: [
            { label: "LLM Providers", sublabel: "Gemini · Groq · OpenRouter", group: "ai" },
            { label: "Qdrant + Tavily", sublabel: "PDF RAG · Live Web Search", group: "ai" },
            { label: "MongoDB & Redis", sublabel: "Persistence · Rate Limits", group: "data" },
            { label: "AWS S3", sublabel: "PDF / PPTX / Media", group: "infra" },
          ],
        },
      ],
      architectureNote:
        "Verified directly from backend/docker-compose.yml, DEPLOY.md, and backend/services/*.",
      auditNote:
        "Repository contains 8 agent files in backend/services/agent/agents/ (chat, coding, imageAnalyzer, pdf, pdfRag, ppt, search, vision). Live page title reads 'Seven experts answer' referring to the primary user-facing modes.",
    },
  },
  {
    slug: "mailflow",
    index: "04",
    name: "MailFlow",
    tagline: "Intelligent email workflows, without repetitive manual work.",
    subtitle: "Multi-Account AI Email Outreach & Automation SaaS",
    shortDescription:
      "A pnpm + Turborepo monorepo SaaS for connecting Gmail and SMTP mailboxes, uploading leads, launching rate-limited outreach campaigns via BullMQ workers, classifying replies with AI, and automating follow-up workflows from a unified inbox.",
    tier: "featured",
    categories: ["AI SaaS", "Automation", "Full-Stack"],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Redis",
      "Docker",
    ],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/Mailflow",
    liveUrl: "https://mailflow-web-one.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/mailflow.png",
    accentHue: "sky",
    metricsNote: "Turborepo monorepo · 10 phases complete · BullMQ workers",
    caseStudy: {
      overview:
        "MailFlow separates its Next.js 15 web/BFF app from a standalone BullMQ worker fleet inside a typed pnpm + Turborepo monorepo so sending schedules, inbound webhooks, AI intent classification, and workflow triggers scale independently.",
      problemStatement:
        "Teams running outbound email across multiple Gmail and SMTP accounts need sender rotation, token-bucket rate limiting, reply classification, and automated follow-ups — tasks that time out or lose reliability inside serverless request handlers.",
      solution:
        "Built a modular Turborepo architecture with apps/web (Next.js 15, Auth.js v5, Recharts) and apps/worker (BullMQ + Upstash Redis + schedulers) sharing 7 typed internal packages (@mailflow/shared, db, ai, email, queue, workflows, ui).",
      mainChallenge:
        "Coordinating distributed sender rotation, encrypted OAuth/SMTP credentials, inbound Gmail reconciliation, and deterministic trigger→condition→action follow-up workflows without duplicate sends.",
      features: [
        "Auth.js v5 authentication (Credentials + Google OAuth / Gmail consent) with Org & RBAC",
        "Encrypted Gmail OAuth & SMTP mailbox connections with sender rotation and test-send",
        "CSV lead import with deduplication, unsubscribe handling, and merge-tag templates",
        "BullMQ background worker fleet with token-bucket rate limiting and no_reply_after scheduler",
        "Unified inbox with inbound Gmail watch/webhook reconciliation and thread replies",
        "OpenRouter AI layer for reply intent classification and suggested draft replies",
        "Trigger → Condition → Action workflow DSL engine and visual builder UI",
        "Analytics dashboard (funnel, intent breakdown, sender health via Recharts) + public /api/v1 with API keys",
      ],
      technicalChallenges: [
        {
          title: "Decoupled Serverless Web + Long-Running Worker",
          detail:
            "Next.js deploys cleanly on Vercel while the worker ships via Docker/Railway/Render exposing /health on HEALTH_PORT, both sharing MongoDB Atlas and Upstash Redis.",
        },
        {
          title: "Shared Validation & Type Safety",
          detail:
            "All environment loading, queue job payloads, and API request/response schemas live in packages/shared using Zod, eliminating drift between web BFF and worker jobs.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "pnpm workspaces + Turborepo monorepo",
          rationale:
            "Clean package boundaries let apps/worker import email, queue, AI, and workflow logic directly without spinning up extra internal HTTP hops.",
        },
        {
          decision: "Vitest unit/integration + Playwright e2e + GitHub Actions CI",
          rationale:
            "Every push validates tests, worker typecheck, and web production build automatically; ephemeral mongodb-memory-server powers integration tests.",
        },
      ],
      lessonsLearned: [
        "Separating outbound queue execution from the web BFF makes retries, rate limits, and deliverability tracking dramatically easier to observe.",
        "Building an explicit HMAC-signed webhook, audit log, and API-key system early turns a demo into a real SaaS foundation.",
      ],
      architectureLayers: [
        {
          title: "Monorepo Apps",
          nodes: [
            { label: "apps/web", sublabel: "Next.js 15 · Auth.js v5 · BFF & /api/v1", group: "client" },
            { label: "apps/worker", sublabel: "BullMQ Workers · Schedulers · Pino", group: "service" },
          ],
        },
        {
          title: "Shared Typed Packages",
          nodes: [
            { label: "packages/shared", sublabel: "Zod schemas · env · types", group: "service" },
            { label: "packages/ai", sublabel: "OpenRouter · Model Router", group: "ai" },
            { label: "packages/email", sublabel: "Gmail · SMTP · Mailparser", group: "service" },
            { label: "packages/workflows", sublabel: "Trigger → Condition → Action", group: "service" },
          ],
        },
        {
          title: "Cloud Persistence & Queue",
          nodes: [
            { label: "MongoDB Atlas", sublabel: "Mongoose · Encrypted tokens", group: "data" },
            { label: "Upstash Redis", sublabel: "BullMQ Queues · Rate Limits", group: "data" },
          ],
        },
      ],
      architectureNote:
        "Verified directly from README.md, package.json, and workspace package manifests.",
    },
  },
  {
    slug: "prepmate",
    index: "05",
    name: "PrepMate",
    tagline: "Prepare smarter. Practice with AI. Become interview-ready.",
    subtitle: "Voice-Driven AI Interview Preparation & Resume Platform",
    shortDescription:
      "A 6-service AI interview preparation platform offering resume library management, code-enforced ATS scoring, job-description matching, voice-driven mock interviews with an AI avatar, model answers, learning roadmaps, and a built-in AI resume builder.",
    tier: "secondary",
    categories: ["Agentic AI", "AI SaaS", "Full-Stack"],
    tech: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "LangGraph",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS",
    ],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/PrepMate",
    liveUrl: "https://prepmate-rohit.duckdns.org/",
    liveStatus: "offline",
    screenshot: "/images/projects/prepmate.png",
    logo: "/images/projects/prepmate-logo.png",
    accentHue: "violet",
    metricsNote: "6 Node.js services · Circuit-breaker LLM router · Coin ledger",
    caseStudy: {
      overview:
        "PrepMate helps early-career engineers manage up to five resumes, score them deterministically against an anchored ATS rubric, match against job descriptions, practice voice-driven mock interviews with an AI avatar, and follow a tailored learning roadmap.",
      problemStatement:
        "Generic LLM interview wrappers give inflated, ungrounded scores, invent resume numbers during rewrites, silently lose credits when an AI call crashes, and break whenever a single hosted model hits rate limits.",
      solution:
        "Engineered a 6-service Node.js backend where deterministic code checks own the ATS scoring math (models never write the final number), a dependency-free Groq→Gemini circuit-breaker router handles outages, and an atomic reserve/settle/refund coin ledger protects every paid AI action.",
      mainChallenge:
        "Eliminating LLM hallucination in resume scoring and guaranteeing billing consistency across six distributed services under provider rate limits and model retirements.",
      features: [
        "Resume library (up to 5 resumes per account) with PDF extraction and DOCX/PDF export",
        "Code-computed 100-point ATS rubric combining deterministic PDF checks with two parallel anchored LLM evaluations",
        "Free JD-match keyword preview before spending coins on full match analysis",
        "Voice-driven mock interviews with an AI interviewer avatar, difficulty/length/company controls, per-answer feedback, and model answers",
        "LangGraph roadmap pipeline with cached YouTube lookup and link verification",
        "Built-in autosaving AI resume builder with Monaco-backed editing and print templates",
        "Server-side Razorpay coin ledger with automatic reserve, settle, and crash-refund sweeps",
        "Full end-to-end test suite, UI Playwright smoke tests, and live LLM health probe script",
      ],
      technicalChallenges: [
        {
          title: "Grounded Resume Scoring",
          detail:
            "Instead of letting the LLM output a score, backend checks verify PDF page count, links, headings, and metrics while two parallel LLM calls rate anchored 0–4 rubrics; quotes are verified against the PDF text and rewrites that invent numbers are dropped.",
        },
        {
          title: "Circuit-Breaker LLM Fallback Router",
          detail:
            "A zero-dependency router in backend/shared/llm chains Groq → Gemini models, trips a circuit breaker on failing/retired models, and retries thinking-level incompatibilities automatically within a 120s deadline.",
        },
        {
          title: "Atomic Virtual Coin Economy",
          detail:
            "AI services reserve coins via an internal secret-authenticated API before work, settle on success, refund immediately on failure, and auto-refund unsettled reservations after a 15-minute sweep window.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Bundled in-memory RESP Redis stand-in for local dev",
          rationale:
            "backend/scripts/dev-redis.mjs speaks real RESP over TCP so contributors can run all 6 services locally with zero Docker setup while production points to ElastiCache/real Redis.",
        },
        {
          decision: "Gateway as the sole identity boundary",
          rationale:
            "Gateway strips client-supplied x-user-id headers, verifies Redis sessions, and injects trusted identity downstream.",
        },
      ],
      lessonsLearned: [
        "Separating deterministic code rules from LLM judgment produces dramatically more trustworthy evaluation products.",
        "Building an explicit check-llm.mjs probe saves hours when providers silently deprecate model IDs.",
      ],
      architectureLayers: [
        {
          title: "Frontend",
          nodes: [
            { label: "React 19 + Vite", sublabel: "Tailwind · Redux · Monaco · Recharts", group: "client" },
          ],
        },
        {
          title: "Gateway (:8000)",
          nodes: [
            { label: "API Gateway", sublabel: "Session Auth · Rate Limit · Header Strip", group: "gateway" },
          ],
        },
        {
          title: "5 Domain Services (:8001–:8005)",
          nodes: [
            { label: "Auth (:8001)", sublabel: "Firebase · Coin Ledger", group: "service" },
            { label: "Resume (:8002)", sublabel: "ATS Checks · JD Match", group: "ai" },
            { label: "Interview (:8003)", sublabel: "LangGraph Mock Agent", group: "ai" },
            { label: "Roadmap (:8004)", sublabel: "LangGraph + YouTube Cache", group: "ai" },
            { label: "Billing (:8005)", sublabel: "Razorpay Verification", group: "service" },
          ],
        },
        {
          title: "Shared Infrastructure",
          nodes: [
            { label: "LLM Router", sublabel: "Groq → Gemini + Circuit Breaker", group: "ai" },
            { label: "MongoDB & Redis", sublabel: "Documents · Sessions · Rate Limits", group: "data" },
          ],
        },
      ],
      architectureNote:
        "Verified directly from the 42 KB README.md and backend/ tree.",
      auditNote:
        "Live deployment URL (prepmate-rohit.duckdns.org) was unreachable during the Phase 0 audit and is marked Offline until redeployed.",
    },
  },
  {
    slug: "keyframe",
    index: "06",
    name: "KEYFRAME",
    tagline: "Transform creative ideas into intelligent video workflows.",
    subtitle: "Multi-Modal AI Video Studio",
    shortDescription:
      "A multimodal AI video studio that converts a text prompt, reference video, or website URL into an editable production script, then renders an art-directed, voiced, and captioned MP4 using HyperFrames, LangGraph, local Whisper STT, headless Chrome, and edge TTS.",
    tier: "secondary",
    categories: ["Agentic AI", "Automation", "Full-Stack"],
    tech: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "LangGraph",
      "Python",
      "Docker",
    ],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/keyframe-video-generation",
    liveUrl: "https://keyframe-dhc4.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/keyframe.png",
    accentHue: "violet",
    metricsNote: "8 phases built · HyperFrames · Local Whisper STT",
    caseStudy: {
      overview:
        "KEYFRAME turns creative inputs — a prompt, reference video, or live website URL — into an editable script checkpoint before assembling an art-directed, voiced, captioned MP4 video.",
      problemStatement:
        "Most text-to-video tools skip editorial control, leaving creators with black-box output that cannot match brand design systems, spoken timing, or accurate captions.",
      solution:
        "Built an 8-phase pipeline pairing multi-modal ingest (local Whisper STT via @huggingface/transformers and headless-Chrome website inspection via Puppeteer Core), a human pause/approve script checkpoint, curated frame-pack design systems, multi-provider asset retrieval, per-scene TTS voiceovers, and baked captions rendered through HyperFrames.",
      mainChallenge:
        "Synchronizing generated voiceover timing, dynamic GSAP/HTML frame compositions, captions (.srt + baked), and external asset fetching into a deterministic MP4 render.",
      features: [
        "Multi-modal ingest: prompt, reference video (local Whisper STT), or website URL (Puppeteer Core)",
        "Editable production script checkpoint with pause/approve flow before rendering",
        "Three curated frame-pack design systems: blockframe, biennale-yellow, and midnight-glass",
        "DB-first asset retrieval layer across 4 providers",
        "Per-scene voiceover synthesis (msedge-tts) with ad-lib defense",
        "Baked captions and downloadable .srt subtitle track rendered via HyperFrames",
        "Six-screen React + Vite + Tailwind + Framer Motion + GSAP studio interface",
      ],
      technicalChallenges: [
        {
          title: "Website Understanding & Ingest",
          detail:
            "Capturing real layout context and styling from arbitrary URLs required headless Chrome orchestration alongside local transcription without heavy external STT bills.",
        },
        {
          title: "Programmatic Video Composition",
          detail:
            "Injecting design-system tokens into HyperFrames HTML compositions and keeping frame animations synced to per-scene voiceover durations.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Script checkpoint before expensive rendering",
          rationale:
            "Letting users edit and approve the generated script prevents wasting render cycles and provider tokens on off-target scenes.",
        },
        {
          decision: "Curated Frame Packs instead of raw unstyled prompts",
          rationale:
            "Injecting cohesive typographic and motion rules (FRAME.md) keeps generated videos visually art-directed instead of chaotic.",
        },
      ],
      lessonsLearned: [
        "Editorial checkpoints are critical for creative AI tools — users want to steer intent before final rendering.",
        "Local inference (@huggingface/transformers) is practical for keeping ingest costs near zero.",
      ],
      auditNote:
        "Prompt listed github.com/RohitMaurya139/keyframe (404). Audit located the verified public repository at github.com/RohitMaurya139/keyframe-video-generation.",
    },
  },
  {
    slug: "helpdesk-ai",
    index: "07",
    name: "HelpDesk AI",
    tagline: "Build intelligent customer support experiences.",
    subtitle: "Embeddable AI Support Chatbot Platform",
    shortDescription:
      "A full-stack Next.js and TypeScript platform enabling businesses to configure custom AI customer support chatbots grounded in their business knowledge, authenticated via ScaleKit, persisted in MongoDB, and deployed via an embeddable widget.",
    tier: "secondary",
    categories: ["AI SaaS", "RAG", "Full-Stack"],
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/helpdesk-ai",
    liveUrl: "https://helpdesk-ai-gold.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/helpdesk-ai.png",
    accentHue: "sky",
    caseStudy: {
      overview:
        "HelpDesk AI lets businesses onboard, store their business knowledge and widget settings in MongoDB, and embed a live Gemini-powered customer support assistant directly onto external websites.",
      problemStatement:
        "Small teams need instant, business-aware support chat on their sites without configuring vector infrastructure or building auth, CORS, and rate-limiting layers from scratch.",
      solution:
        "Built a clean Next.js App Router application using Google Gemini (@google/genai), ScaleKit authentication (@scalekit-sdk/node), Mongoose settings storage, per-IP rate limiting, and dedicated CORS-enabled /api/chat and /embed routes.",
      mainChallenge:
        "Serving an embeddable cross-origin chatbot safely from a single Next.js deployment while protecting the Gemini API key against abusive traffic.",
      features: [
        "ScaleKit-backed authentication routes (login, callback, logout) and protected dashboard",
        "Dynamic chatbot configuration & business knowledge persistence in MongoDB",
        "Embeddable cross-origin widget route (/embed) with API-key lookup",
        "Google Gemini (@google/genai) conversational endpoint with history context",
        "Per-IP rate limiting, CORS headers, and structured server logging",
      ],
      technicalChallenges: [
        {
          title: "Cross-Origin Widget Embedding",
          detail:
            "Dedicated CORS helpers allow authorized storefront embeds to communicate cleanly with /api/chat without exposing internal dashboard routes.",
        },
        {
          title: "Public Endpoint Protection",
          detail:
            "Added IP-based rate limiting and structured logging before invoking the Gemini API.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Next.js App Router full-stack monolith",
          rationale:
            "Consolidates marketing UI, dashboard, embed widget, auth callbacks, and rate-limited chat API into a single Vercel deployment.",
        },
      ],
      lessonsLearned: [
        "Supporting backward-compatible lookup keys (apiKey and legacy ownerId) simplifies rolling out schema updates to embedded widgets.",
      ],
    },
  },
  {
    slug: "enterprise-iq",
    index: "08",
    name: "Enterprise IQ",
    tagline: "Enterprise knowledge, accessible through intelligent conversations.",
    subtitle: "Internal RAG Knowledge Assistant",
    shortDescription:
      "An internal AI assistant powered by LangChain, OpenAI embeddings, Pinecone vector search, and Groq LLMs that helps employees query company policies, HR guidelines, and IT documentation with thread-scoped conversation context.",
    tier: "secondary",
    categories: ["RAG", "AI SaaS"],
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "LangChain"],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/enterprise-iq",
    liveUrl: "https://enterprise-iq-frontend.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/enterprise-iq.png",
    accentHue: "neutral",
    caseStudy: {
      overview:
        "Enterprise IQ turns static internal PDFs (company policies, HR handbooks, IT guides) into an instant conversational assistant grounded through Retrieval-Augmented Generation (RAG).",
      problemStatement:
        "Employees routinely waste time searching through dense PDF handbooks or pinging HR/IT teams for repetitive policy questions.",
      solution:
        "Implemented a two-stage RAG pipeline: ingestion loads internal PDFs with LangChain PDFLoader, chunks them using RecursiveCharacterTextSplitter, embeds with OpenAI text-embedding-3-small, and indexes into Pinecone; runtime queries retrieve top-3 matching chunks and answer via Groq SDK with thread-based memory.",
      mainChallenge:
        "Keeping retrieved policy answers accurate, concise, and fast while preserving multi-turn conversation context.",
      features: [
        "PDF ingestion pipeline using @langchain/community PDFLoader and RecursiveCharacterTextSplitter",
        "Semantic vector indexing and top-k similarity search in Pinecone",
        "OpenAI text-embedding-3-small embeddings paired with low-latency Groq LLM generation",
        "Thread-ID scoped Express API (/api/enterprise-iq) with input validation",
        "Lightweight React + Vite + Tailwind CSS chat interface",
      ],
      technicalChallenges: [
        {
          title: "Chunking vs. Context Fidelity",
          detail:
            "Tuning text splitter chunk sizes so policy clauses retain complete conditions when top-3 snippets are passed to the prompt.",
        },
        {
          title: "In-Memory Cache Lifecycle",
          detail:
            "Audit note: chatbot.js currently instantiates NodeCache inside generate() — lifting it to module scope is a clean next improvement for persistent multi-turn memory across requests.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Separate ingestion (prepare.js) from query serving (chatbot.js)",
          rationale:
            "Avoids re-embedding static internal PDFs on every user query, minimizing latency and embedding costs.",
        },
      ],
      lessonsLearned: [
        "Even simple RAG pipelines benefit enormously from validating chunk boundaries against real HR/policy questions.",
        "Pairing OpenAI embeddings with Groq inference balances retrieval quality with fast conversational response times.",
      ],
      auditNote:
        "Verified directly from backend/package.json, prepare.js, chatbot.js, and index.js (no root README present in repo).",
    },
  },
  {
    slug: "resume-analyzer",
    index: "09",
    name: "Resume Analyzer",
    tagline: "Understand your resume. Identify gaps. Improve your career profile.",
    subtitle: "AI Resume Evaluation & Scoring Tool",
    shortDescription:
      "A streamlined AI resume evaluation web app where users paste plain-text resume content and receive a structured JSON recruiter report covering an overall score, strengths, weaknesses, and actionable improvement suggestions.",
    tier: "secondary",
    categories: ["AI SaaS", "Full-Stack"],
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js"],
    year: "2026",
    githubUrl: "https://github.com/RohitMaurya139/resumeAnalyzer",
    liveUrl: "https://resume-analyzer-frontend-five.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/resume-analyzer.png",
    accentHue: "neutral",
    caseStudy: {
      overview:
        "Resume Analyzer gives job seekers rapid, structured feedback on plain-text resumes by prompting an LLM as a senior technical recruiter and rendering the strict JSON evaluation cleanly in the browser.",
      problemStatement:
        "Candidates often submit resumes without knowing how technical recruiters interpret clarity, impact quantification, or skill gaps.",
      solution:
        "Built a React + Vite frontend that posts resume text to an Express backend calling Groq's OpenAI-compatible API, enforces a strict JSON output schema, strips markdown code fences defensively, and displays scores, strengths, weaknesses, and concrete recommendations.",
      mainChallenge:
        "Guaranteeing reliable JSON parsing from LLM responses so the structured report UI renders without crashing on markdown-wrapped output.",
      features: [
        "Plain-text resume submission with React Context report state management",
        "Express API proxying requests to Groq via the OpenAI-compatible SDK (api.groq.com/openai/v1)",
        "Strict JSON evaluation schema returning score (0–100), strengths, weaknesses, and improvements",
        "Defensive fence stripping and client-side error reporting",
        "Clean React + Tailwind CSS report view with Markdown support (react-markdown, remark-gfm)",
      ],
      technicalChallenges: [
        {
          title: "Defensive JSON Parsing",
          detail:
            "LLMs occasionally wrap strict JSON payloads inside ```json markdown fences; sanitizing output before JSON.parse prevents silent UI failures.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Keep API keys strictly on the Express backend",
          rationale:
            "Routes calls through the deployed backend rather than calling providers from the browser, paired with explicit CORS origin allowlisting.",
        },
      ],
      lessonsLearned: [
        "This early standalone analyzer directly inspired PrepMate's later hybrid approach — moving score computation out of the LLM into deterministic rubric checks.",
      ],
      auditNote:
        "Verified directly from backend/index.js and frontend/src/gemini/gemini.js. Although the frontend helper file is named gemini.js and @google/genai is listed in frontend dependencies, the active backend uses Groq via the OpenAI SDK.",
    },
  },
  {
    slug: "buddy-ai",
    index: "10",
    name: "Buddy AI",
    tagline: "An intelligent conversational companion.",
    subtitle: "LangGraph Web-Search Conversational Agent",
    shortDescription:
      "A tool-calling conversational AI agent built with LangGraph StateGraph, Groq LLMs, Tavily real-time web search, and thread-scoped MemorySaver persistence behind an Express API and clean React interface.",
    tier: "secondary",
    categories: ["Agentic AI", "Full-Stack"],
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "LangChain", "LangGraph"],
    year: "2025",
    githubUrl: "https://github.com/RohitMaurya139/buddy-ai",
    liveUrl: "https://buddy-ai-frontend.vercel.app/",
    liveStatus: "live",
    screenshot: "/images/projects/buddy-ai.png",
    accentHue: "violet",
    caseStudy: {
      overview:
        "Buddy AI was an early milestone project exploring stateful AI agents — combining general conversational memory with live web search via LangGraph's StateGraph and ToolNode architecture.",
      problemStatement:
        "Plain LLM chatbots fail on recent events and forget conversation context across turns without an explicit state graph and tool-execution loop.",
      solution:
        "Implemented a LangGraph agent using MessagesAnnotation, MemorySaver checkpointing keyed by threadId, ChatGroq for reasoning, and TavilySearch executed through a prebuilt ToolNode so the agent decides dynamically when to search the live web.",
      mainChallenge:
        "Wiring tool-calling loops and per-thread conversation memory cleanly inside a lightweight Node.js + Express backend.",
      features: [
        "LangGraph StateGraph agent loop with conditional tool execution via ToolNode",
        "Real-time web search powered by @langchain/tavily (TavilySearch)",
        "Fast inference via @langchain/groq (ChatGroq)",
        "Thread-scoped conversation memory using LangGraph MemorySaver",
        "React + Vite + Tailwind CSS chat UI with CORS-protected Express backend",
      ],
      technicalChallenges: [
        {
          title: "Dynamic Tool Invocation",
          detail:
            "Structuring the system prompt and graph edges so the model invokes Tavily only for real-time or factual queries while answering general questions directly.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "LangGraph over manual while-loops",
          rationale:
            "StateGraph, MessagesAnnotation, and MemorySaver established the exact mental model later scaled up in CortexAI, PrepMate, and SmartHire.",
        },
      ],
      lessonsLearned: [
        "Starting with a focused single-tool LangGraph agent made later multi-agent routers far simpler to design and debug.",
      ],
      auditNote:
        "Verified directly from backend/package.json, backend/agent.js, and backend/index.js (no root README present in repo).",
    },
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === "flagship");
export const FEATURED_ROW_PROJECTS = PROJECTS.filter((p) => p.tier === "featured");
export const SECONDARY_PROJECTS = PROJECTS.filter((p) => p.tier === "secondary");

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(current: Project, limit = 3): Project[] {
  return PROJECTS.filter((p) => p.slug !== current.slug)
    .map((candidate) => {
      const sharedCats = candidate.categories.filter((c) =>
        current.categories.includes(c)
      ).length;
      const sharedTech = candidate.tech.filter((t) =>
        current.tech.includes(t)
      ).length;
      return { project: candidate, score: sharedCats * 3 + sharedTech };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.project);
}
