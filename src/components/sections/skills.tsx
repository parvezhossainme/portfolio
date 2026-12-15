import { skillGroups } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="container-editorial py-20 md:py-28">
        <SectionHeading
          index="04"
          label="Technical Stack"
          title="The tools I reach for."
          description="A working inventory drawn from projects and coursework — grouped by where each technology sits in the stack. No proficiency scores, just the things I actually use."
        />

        <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category} className="border-t border-border py-5">
              <dt className="font-mono text-[0.62rem] tracking-[0.18em] text-foreground uppercase">
                {group.category}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {group.skills.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
