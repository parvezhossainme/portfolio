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
      <div className="container-editorial py-16 md:py-24">
        <SectionHeading
          index="03"
          label="Expertise"
          title="What I do."
          description="Four connected areas: intelligent systems, the data behind them, the web applications that deliver them, and the engineering discipline that keeps everything maintainable."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {focusAreas.map((area, index) => {
            const Icon = iconMap[area.icon] ?? Code2;

            return (
              <article
                key={area.title}
                className="terminal-card group flex flex-col p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] text-dim">
                    [{String(index + 1).padStart(2, '0')}]
                  </span>
                  <Icon className="size-4 text-signal" aria-hidden />
                </div>

                <h3 className="mt-6 max-w-sm font-display text-lg leading-snug font-bold tracking-tight text-foreground uppercase">
                  {area.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-dim">
                  {area.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-border pt-5">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-sm text-soft"
                    >
                      <span aria-hidden className="text-signal">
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
