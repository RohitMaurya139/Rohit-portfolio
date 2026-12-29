import type { Metadata } from "next";
import { AboutSection } from "@/components/about/AboutSection";
import { EducationSection } from "@/components/education/EducationSection";
import { TechStackSection } from "@/components/skills/TechStackSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, GATE qualifications, technical skills, and engineering philosophy of Rohit Maurya.",
};

export default function AboutPage() {
  return (
    <div>
      <AboutSection />
      <EducationSection />
      <TechStackSection />
    </div>
  );
}
