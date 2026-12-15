import { skillGroups } from '@/config/content.config';
import { getSkillMeta } from '@/config/skills.config';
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
              <dd className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const { href, Icon } = getSkillMeta(skill);

                  return (
                    <a
                      key={skill}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-border px-2.5 py-1.5 font-mono text-[0.6rem] leading-none tracking-[0.12em] text-soft uppercase transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
                    >
                      <Icon
                        className="size-3.5 shrink-0 text-signal transition-colors group-hover:text-signal-foreground"
                        aria-hidden
                      />
                      {skill}
                      <span className="sr-only"> (opens official site in a new tab)</span>
                    </a>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
