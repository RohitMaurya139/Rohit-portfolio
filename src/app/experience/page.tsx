import type { Metadata } from "next";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { EducationSection } from "@/components/education/EducationSection";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional work experience of Rohit Maurya across Writecream, Bulkdoor, and SkillFied Mentor.",
};

export default function ExperiencePage() {
  return (
    <div>
      <ExperienceSection />
      <EducationSection />
    </div>
  );
}
