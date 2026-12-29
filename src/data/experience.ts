import type { ExperienceItem } from "@/types/portfolio";

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "writecream",
    company: "Writecream",
    role: "Full Stack Developer",
    location: "Delhi, India",
    duration: "March 2026 – November 2026",
    startLabel: "Mar 2026",
    endLabel: "Nov 2026",
    employmentType: "Full-time",
    summary:
      "Built production AI automation platforms, multi-agent video pipelines, and full-stack SaaS infrastructure spanning APIs, billing, auth, and browser extensions.",
    highlights: [
      "Developed an AI-powered email automation platform supporting 5 Gmail accounts and processing 1,000+ emails, achieving 95% classification accuracy across positive, negative, and interested responses (per resume).",
      "Implemented context-aware automated replies tailored to classified response intent.",
      "Contributed to Airbrush, an AI-powered video generation platform, developing 5+ specialized AI agents for storyline generation, asset retrieval, frame sequencing, voiceovers, audio effects, asset validation, and video quality evaluation.",
      "Worked across 200+ templates and implemented automated video editing with captions and effects.",
      "Built REST APIs, authentication, subscription and billing systems, database integrations, browser extensions, and responsive UI components.",
    ],
    technologies: [
      "Node.js",
      "React.js",
      "Next.js",
      "Python",
      "Multi-Agent Systems",
      "LLM Orchestration",
      "REST APIs",
      "Billing & Auth",
    ],
  },
  {
    id: "bulkdoor",
    company: "Bulkdoor",
    role: "Backend Developer",
    location: "Delhi, India",
    duration: "September 2025 – February 2026",
    startLabel: "Sep 2025",
    endLabel: "Feb 2026",
    employmentType: "Full-time",
    summary:
      "Engineered reliable backend services and REST APIs supporting e-commerce product catalogs, order processing, and data synchronization.",
    highlights: [
      "Developed Node.js and Express.js backend services for e-commerce workflows.",
      "Implemented product management, order processing, and data synchronization pipelines.",
      "Contributed to REST API development and frontend integration on client projects.",
      "Collaborated closely with senior developers on debugging and shipping production-ready features.",
    ],
    technologies: ["Node.js", "Express.js", "REST APIs", "MongoDB", "SQL"],
  },
  {
    id: "skillfied-mentor",
    company: "SkillFied Mentor",
    role: "MERN Stack Developer Intern",
    location: "Remote",
    duration: "February 2025 – August 2025",
    startLabel: "Feb 2025",
    endLabel: "Aug 2025",
    employmentType: "Internship",
    summary:
      "Built and enhanced full-stack web application features using the MERN stack in a collaborative remote environment.",
    highlights: [
      "Developed MERN stack application features using React.js, Node.js, Express.js, and MongoDB.",
      "Collaborated with senior developers on feature implementation, API integration, and UI improvements.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
];
