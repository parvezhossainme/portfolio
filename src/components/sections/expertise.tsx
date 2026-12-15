import { BarChart3, Brain, Code2, Terminal, type LucideIcon } from 'lucide-react';

import { focusAreas } from '@/config/content.config';
import { SectionHeading } from './section-heading';

const iconMap: Record<string, LucideIcon> = {
  brain: Brain,
  chart: BarChart3,
  code: Code2,
  terminal: Terminal,
};

export function ExpertiseSection() {
  return (
    <section id="expertise" className="border-t border-border">
      <div className="container-editorial py-20 md:py-28">
        <SectionHeading
          index="03"
          label="Expertise"
          title="What I work on, from model to interface."
          description="Four connected areas: intelligent systems, the data behind them, the web applications that deliver them, and the engineering discipline that keeps everything maintainable."
        />

        <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {focusAreas.map((area, index) => {
            const Icon = iconMap[area.icon] ?? Code2;

            return (
              <article key={area.title} className="border-t border-foreground pt-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon className="size-4 text-muted-foreground" aria-hidden />
                </div>

                <h3 className="mt-6 max-w-sm text-xl leading-snug font-semibold tracking-tight text-foreground">
                  {area.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>

                <ul className="mt-5 space-y-1.5">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-sm text-muted-foreground"
                    >
                      <span aria-hidden className="text-border">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
