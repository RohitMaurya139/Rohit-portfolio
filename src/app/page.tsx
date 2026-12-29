import { HeroSection } from "@/components/hero/HeroSection";
import { MarqueeStrip } from "@/components/animations/MarqueeStrip";
import { FeaturedProjectsSection } from "@/components/projects/FeaturedProjectsSection";
import { AboutSection } from "@/components/about/AboutSection";
import { TechStackSection } from "@/components/skills/TechStackSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { AIJourneySection } from "@/components/ai-journey/AIJourneySection";
import { ContactSection } from "@/components/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <FeaturedProjectsSection />
      <AboutSection />
      <TechStackSection />
      <ExperienceSection />
      <AIJourneySection />
      <ContactSection />
    </>
  );
}
