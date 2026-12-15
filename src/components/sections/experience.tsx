import { experience } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="border-t border-border">
      <div className="container-editorial py-16 md:py-24">
        <SectionHeading
          index="07"
          label="Experience"
          title="Experience."
          description="Self-directed product development and academic project work, rather than a traditional employment history."
        />

        <ol className="mt-12 grid gap-5 lg:grid-cols-2">
          {experience.map((item) => (
            <li
              key={`${item.role}-${item.company}`}
              className="terminal-card flex flex-col p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="font-mono text-[0.6rem] leading-relaxed tracking-[0.14em] text-amber uppercase">
                  {item.period}
                </p>
                {item.current ? (
                  <span className="border border-signal px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.14em] text-signal uppercase">
                    Current
                  </span>
                ) : null}
              </div>

              <p className="mt-2 font-mono text-[0.58rem] tracking-[0.12em] text-dim uppercase">
                {item.company}
                {item.location ? ` · ${item.location}` : ''}
              </p>

              <h3 className="mt-4 font-display text-xl leading-snug font-bold tracking-tight text-foreground uppercase">
                {item.role}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-dim">
                {item.summary}
              </p>

              {item.highlights.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-baseline gap-3 text-sm leading-relaxed text-soft"
                    >
                      <span aria-hidden className="text-signal">
                        —
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {item.stack.length > 0 ? (
                <div className="mt-auto pt-5">
                  <p className="font-mono text-[0.56rem] tracking-[0.18em] text-dim uppercase">
                    Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span key={tech} className="terminal-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
