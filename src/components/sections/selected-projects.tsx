import { ArrowUpRight } from 'lucide-react';

import { projects, type Project } from '@/config/projects.config';
import { siteConfig } from '@/config/site.config';
import { SectionHeading } from './section-heading';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <a
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 border-b border-border pb-0.5 font-mono text-[0.62rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:border-foreground"
      >
        Repository
        <ArrowUpRight className="size-3" aria-hidden />
      </a>
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border-b border-border pb-0.5 font-mono text-[0.62rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:border-foreground"
        >
          Live
          <ArrowUpRight className="size-3" aria-hidden />
        </a>
      ) : null}
    </div>
  );
}

function StackLine({ stack }: { stack: string[] }) {
  return (
    <p className="font-mono text-[0.6rem] leading-relaxed tracking-[0.1em] text-muted-foreground uppercase">
      {stack.join(' · ')}
    </p>
  );
}

export function SelectedProjects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="border-t border-border">
      <div className="container-editorial py-20 md:py-28">
        <SectionHeading
          index="05"
          label="Selected Work"
          title="Projects across AI, data, and the web."
          description="A small selection of original work — a computer-vision system, a green-AI benchmark, a bioinformatics study, and full-stack products that are live today."
        />

        {featured ? (
          <article className="mt-12 border-t border-foreground pt-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-3">
                <span className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground">
                  01
                </span>
                <p className="mt-3 max-w-[14rem] font-mono text-[0.6rem] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase">
                  {featured.context}
                </p>
              </div>

              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div>
                    <h3 className="text-4xl leading-none font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                      {featured.title}
                    </h3>
                    <p className="mt-3 font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase">
                      {featured.kicker}
                    </p>
                  </div>
                  <ProjectLinks project={featured} />
                </div>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {featured.description}
                </p>

                <div className="mt-8 grid gap-8 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[0.6rem] tracking-[0.18em] text-foreground uppercase">
                      Implemented
                    </h4>
                    <ul className="mt-3 space-y-1.5">
                      {featured.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-baseline gap-3 text-sm text-muted-foreground"
                        >
                          <span aria-hidden className="text-border">
                            —
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {featured.explored && featured.explored.length > 0 ? (
                    <div>
                      <h4 className="font-mono text-[0.6rem] tracking-[0.18em] text-foreground uppercase">
                        Explored, not implemented
                      </h4>
                      <ul className="mt-3 space-y-1.5">
                        {featured.explored.map((item) => (
                          <li
                            key={item}
                            className="flex items-baseline gap-3 text-sm leading-relaxed text-muted-foreground"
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
                  <StackLine stack={featured.stack} />
                </div>
              </div>
            </div>
          </article>
        ) : null}

        <div className="mt-12 border-t border-border">
          {rest.map((project, index) => {
            const number = String(index + 2).padStart(2, '0');

            return (
              <article
                key={project.slug}
                className="group grid gap-5 border-b border-border py-9 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-1">
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground">
                    {number}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase">
                    {project.kicker}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <h4 className="font-mono text-[0.58rem] tracking-[0.16em] text-foreground uppercase">
                    Stack
                  </h4>
                  <div className="mt-2">
                    <StackLine stack={project.stack} />
                  </div>
                </div>

                <div className="flex items-start lg:col-span-2 lg:justify-end">
                  <ProjectLinks project={project} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            Descriptions are based on the public repositories. UniCanteen and the
            FastAPI boilerplate are intentionally excluded.
          </p>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 font-mono text-[0.62rem] tracking-[0.14em] uppercase transition-opacity hover:opacity-60"
          >
            More on GitHub
            <ArrowUpRight className="size-3" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
