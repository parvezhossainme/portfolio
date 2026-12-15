import { ArrowUpRight } from 'lucide-react';

import { projects, type Project } from '@/config/projects.config';
import { siteConfig } from '@/config/site.config';
import { SectionHeading } from './section-heading';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-9 items-center gap-2 border border-border px-3 font-mono text-[0.58rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
      >
        Repository
        <ArrowUpRight className="size-3" aria-hidden />
      </a>
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-2 border border-border px-3 font-mono text-[0.58rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
        >
          Live
          <ArrowUpRight className="size-3" aria-hidden />
        </a>
      ) : null}
    </div>
  );
}

function StackChips({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((item) => (
        <span key={item} className="terminal-chip">
          {item}
        </span>
      ))}
    </div>
  );
}

export function SelectedProjects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="border-t border-border">
      <div className="container-editorial py-16 md:py-24">
        <SectionHeading
          index="05"
          label="Selected Work"
          title="Projects."
          description="A small selection of original work — a computer-vision system, a green-AI benchmark, a bioinformatics study, and full-stack products that are live today."
        />

        {featured ? (
          <article className="terminal-card mt-12 p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <span className="font-mono text-[0.6rem] tracking-[0.18em] text-signal">
                  [PROJ_001]
                </span>
                <h3 className="mt-3 font-display text-4xl leading-none font-bold tracking-[-0.03em] uppercase sm:text-5xl">
                  {featured.title}
                </h3>
                <p className="mt-2 font-mono text-[0.62rem] tracking-[0.14em] text-amber uppercase">
                  {featured.kicker}
                </p>
              </div>
              <ProjectLinks project={featured} />
            </div>

            <p className="mt-3 font-mono text-[0.58rem] tracking-[0.14em] text-dim uppercase">
              <span className="text-signal" aria-hidden>
                {'//'}
              </span>{' '}
              {featured.context}
            </p>

            <p className="mt-5 max-w-3xl text-[0.95rem] leading-relaxed text-dim">
              {featured.description}
            </p>

            <div className="mt-7 grid gap-7 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.18em] text-soft uppercase">
                  <span className="text-signal" aria-hidden>
                    +
                  </span>
                  Implemented
                </h4>
                <ul className="mt-3 space-y-1.5">
                  {featured.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-baseline gap-3 text-sm text-soft"
                    >
                      <span aria-hidden className="text-signal">
                        —
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {featured.explored && featured.explored.length > 0 ? (
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.18em] text-dim uppercase">
                    <span aria-hidden>~</span>
                    Explored, not implemented
                  </h4>
                  <ul className="mt-3 space-y-1.5">
                    {featured.explored.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-3 text-sm leading-relaxed text-dim"
                      >
                        <span aria-hidden className="text-border">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <StackChips stack={featured.stack} />
            </div>
          </article>
        ) : null}

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {rest.map((project, index) => {
            const number = String(index + 2).padStart(3, '0');

            return (
              <article
                key={project.slug}
                className="terminal-card flex flex-col p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] text-signal">
                    [PROJ_{number}]
                  </span>
                  <span className="font-mono text-[0.58rem] tracking-[0.12em] text-dim uppercase">
                    {project.context}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-[-0.02em] uppercase">
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-amber uppercase">
                  {project.kicker}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-dim">
                  {project.description}
                </p>

                <div className="mt-auto pt-6">
                  <p className="font-mono text-[0.56rem] tracking-[0.18em] text-dim uppercase">
                    Stack
                  </p>
                  <div className="mt-2">
                    <StackChips stack={project.stack} />
                  </div>
                  <div className="mt-4">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-xs leading-relaxed text-dim">
            Descriptions are based on the public repositories. UniCanteen and the
            FastAPI boilerplate are intentionally excluded.
          </p>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.14em] text-soft uppercase transition-colors hover:text-signal"
          >
            <span aria-hidden className="text-signal">
              &gt;
            </span>
            More on GitHub
            <ArrowUpRight className="size-3" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
