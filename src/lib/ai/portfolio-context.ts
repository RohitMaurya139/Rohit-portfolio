import { PROFILE } from "@/data/profile";
import { EXPERIENCE } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { ACHIEVEMENTS } from "@/data/achievements";
import { SKILL_CATEGORIES } from "@/data/skills";
import { AI_JOURNEY_STAGES } from "@/data/ai-journey";
import { PROJECTS } from "@/data/projects";

/**
 * Generates a structured, grounded portfolio knowledge base directly from
 * verified TypeScript data modules so the AI assistant answers strictly
 * using confirmed facts.
 */
export function buildPortfolioKnowledgeBase(): string {
  const profileBlock = [
    `NAME: ${PROFILE.fullName}`,
    `DESIGNATION: ${PROFILE.designation}`,
    `LOCATION: ${PROFILE.location}`,
    `EMAIL: ${PROFILE.email}`,
    `GITHUB: ${PROFILE.githubUrl}`,
    `LINKEDIN: ${PROFILE.linkedinUrl}`,
    `RESUME DOWNLOAD: ${PROFILE.resumePath}`,
    `ABOUT: ${PROFILE.aboutLead} ${PROFILE.aboutParagraphs.join(" ")}`,
    `FOCUS AREAS: ${PROFILE.focusAreas.join(", ")}`,
  ].join("\n");

  const expBlock = EXPERIENCE.map(
    (e) =>
      `- ${e.company} | ${e.role} | ${e.duration} | ${e.location}\n  Summary: ${e.summary}\n  Highlights:\n${e.highlights.map((h) => `    * ${h}`).join("\n")}\n  Tech: ${e.technologies.join(", ")}`
  ).join("\n\n");

  const eduBlock = EDUCATION.map(
    (e) =>
      `- ${e.institution} — ${e.degree} (${e.duration}), ${e.location}, CGPA: ${e.cgpa}`
  ).join("\n");

  const achBlock = ACHIEVEMENTS.map(
    (a) => `- ${a.title} (${a.organization}, ${a.period}): ${a.detail}`
  ).join("\n");

  const skillsBlock = SKILL_CATEGORIES.map(
    (c) =>
      `- ${c.title}: ${c.skills.map((s) => `${s.name} [${s.usage}]`).join(", ")}`
  ).join("\n");

  const journeyBlock = AI_JOURNEY_STAGES.map(
    (s) =>
      `- Stage ${s.index} ${s.title} [${s.status}]: ${s.description} (Evidence: ${s.evidence})`
  ).join("\n");

  const projectsBlock = PROJECTS.map(
    (p) =>
      `- ${p.index} ${p.name} (/projects/${p.slug}) | Categories: ${p.categories.join(", ")} | Year: ${p.year}\n  Subtitle: ${p.subtitle}\n  Tagline: ${p.tagline}\n  Live Status: ${p.liveStatus}${p.liveUrl ? ` (${p.liveUrl})` : ""}\n  GitHub: ${p.githubUrl}\n  Tech: ${p.tech.join(", ")}\n  Description: ${p.shortDescription}\n  Architecture/Solution: ${p.caseStudy.solution}\n  Key Features: ${p.caseStudy.features.slice(0, 6).join("; ")}`
  ).join("\n\n");

  return [
    "=== VERIFIED PROFILE ===",
    profileBlock,
    "\n=== WORK EXPERIENCE ===",
    expBlock,
    "\n=== EDUCATION ===",
    eduBlock,
    "\n=== ACHIEVEMENTS ===",
    achBlock,
    "\n=== SKILLS (usage tags: production, project, exploring) ===",
    skillsBlock,
    "\n=== AI ENGINEERING JOURNEY ===",
    journeyBlock,
    "\n=== ALL NINE PROJECTS ===",
    projectsBlock,
  ].join("\n");
}
