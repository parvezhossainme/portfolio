import { Badge } from '@/components/ui/badge';
import { experience } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="border-t border-border">
      <div className="container-editorial py-20 md:py-28">
        <SectionHeading
          index="07"
          label="Experience"
          title="Independent development and academic work."
          description="Self-directed product development and academic project work, rather than a traditional employment history."
        />

        <ol className="mt-12 border-t border-border">
          {experience.map((item) => (
            <li
              key={`${item.role}-${item.company}`}
              className="grid gap-5 border-b border-border py-9 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-[0.65rem] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase">
                  {item.period}
                </p>
                <p className="mt-2 font-mono text-[0.6rem] tracking-[0.12em] text-muted-foreground/80 uppercase">
                  {item.company}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
              </div>

              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl leading-snug font-semibold tracking-tight text-foreground">
                    {item.role}
                  </h3>
                  {item.current ? (
                    <Badge variant="outline" className="normal-case tracking-[0.12em]">
                      Current
                    </Badge>
                  ) : null}
                </div>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                {item.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex max-w-2xl items-baseline gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden className="text-border">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.stack.length > 0 ? (
                  <p className="mt-5 font-mono text-[0.6rem] leading-relaxed tracking-[0.12em] text-muted-foreground uppercase">
                    <span className="text-foreground">Stack:</span>{' '}
                    {item.stack.join(' · ')}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
