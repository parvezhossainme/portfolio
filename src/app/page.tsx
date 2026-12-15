import { HeroSection } from '@/components/sections/hero';
import { BentoSection } from '@/components/sections/bento';
import { ExperienceSection } from '@/components/sections/experience';
import { SkillsSection } from '@/components/sections/skills';
import { FeaturedProjects } from '@/components/sections/featured-projects';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { CtaSection } from '@/components/sections/cta';

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <BentoSection />
      <ExperienceSection />
      <SkillsSection />
      <FeaturedProjects />
      <TestimonialsSection />
      <CtaSection />
    </main>
  );
}
