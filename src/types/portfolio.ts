export type ProjectCategory =
  | "Agentic AI"
  | "AI SaaS"
  | "RAG"
  | "Automation"
  | "Full-Stack";

export type ProjectTier = "flagship" | "featured" | "secondary";

export type LiveStatus = "live" | "offline" | "unverified";

export interface ArchitectureNode {
  label: string;
  sublabel?: string;
  group: "client" | "gateway" | "service" | "ai" | "data" | "infra";
}

export interface ArchitectureLayer {
  title: string;
  nodes: ArchitectureNode[];
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  solution: string;
  mainChallenge: string;
  features: string[];
  technicalChallenges: { title: string; detail: string }[];
  engineeringDecisions: { decision: string; rationale: string }[];
  lessonsLearned: string[];
  architectureLayers?: ArchitectureLayer[];
  architectureNote?: string;
  auditNote?: string;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  subtitle: string;
  shortDescription: string;
  tier: ProjectTier;
  categories: ProjectCategory[];
  tech: string[];
  year: string;
  githubUrl: string;
  liveUrl?: string;
  liveStatus: LiveStatus;
  screenshot?: string;
  logo?: string;
  accentHue: "violet" | "sky" | "neutral";
  metricsNote?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  startLabel: string;
  endLabel: string;
  employmentType: "Full-time" | "Internship";
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  cgpa: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  detail: string;
  badge: string;
}

export interface SkillItem {
  name: string;
  usage: "production" | "project" | "exploring";
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface AIJourneyStage {
  index: string;
  title: string;
  subtitle: string;
  status: "production" | "projects" | "exploring";
  description: string;
  technologies: string[];
  evidence: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  pushedAt: string;
  topics: string[];
}

export interface GitHubProfilePayload {
  configured: boolean;
  user: {
    login: string;
    name: string | null;
    bio: string | null;
    avatarUrl: string;
    htmlUrl: string;
    location: string | null;
    publicRepos: number;
    followers: number;
    following: number;
    createdAt: string;
  };
  repos: GitHubRepoSummary[];
  recentRepos: GitHubRepoSummary[];
  languages: { name: string; count: number }[];
  fetchedAt: string;
  stale?: boolean;
}
