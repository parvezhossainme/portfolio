import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about-section';
import { ExpertiseSection } from '@/components/sections/expertise';
import { SkillsSection } from '@/components/sections/skills';
import { SelectedProjects } from '@/components/sections/selected-projects';
import { EducationSection } from '@/components/sections/education';
import { ExperienceSection } from '@/components/sections/experience';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <SkillsSection />
      <SelectedProjects />
      <EducationSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
