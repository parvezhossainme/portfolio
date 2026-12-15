import { skillGroups } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="container-editorial py-16 md:py-24">
        <SectionHeading
          index="04"
          label="Technical Stack"
          title="Toolkit."
          description="A working inventory drawn from projects and coursework — grouped by where each technology sits in the stack. No proficiency scores, just the things I actually use."
        />

        <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.category} className="border-t border-border py-5">
              <dt className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.18em] text-signal uppercase">
                <span aria-hidden>{'//'}</span>
                {group.category}
              </dt>
              <dd className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="terminal-chip">
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
