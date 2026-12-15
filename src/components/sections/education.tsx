import { education } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function EducationSection() {
  return (
    <section id="education" className="border-t border-border">
      <div className="container-editorial py-16 md:py-24">
        <SectionHeading
          index="06"
          label="Education"
          title="Education."
          description="Formal training in computer science, with a data-science specialisation and a strong secondary-school foundation in the sciences."
        />

        <ol className="mt-12 grid gap-5">
          {education.map((item) => (
            <li
              key={`${item.program}-${item.institution}`}
              className="terminal-card grid gap-4 p-5 sm:grid-cols-12 sm:gap-6 sm:p-6"
            >
              <div className="sm:col-span-3">
                <p className="font-mono text-[0.6rem] leading-relaxed tracking-[0.14em] text-amber uppercase">
                  {item.period}
                </p>
              </div>

              <div className="sm:col-span-6">
                <h3 className="font-display text-lg leading-snug font-bold tracking-tight text-foreground uppercase">
                  {item.program}
                </h3>
                <p className="mt-1 text-sm text-dim">{item.institution}</p>
                {item.detail ? (
                  <p className="mt-2 font-mono text-[0.6rem] tracking-[0.12em] text-dim uppercase">
                    {item.detail}
                  </p>
                ) : null}
              </div>

              {item.result ? (
                <div className="sm:col-span-3 sm:text-right">
                  <p className="inline-flex border border-border px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.12em] whitespace-nowrap text-soft uppercase">
                    {item.result}
                  </p>
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-dim">
          Coursework informed the projects on this site, including computer
          vision, machine learning, database systems, and software engineering.
        </p>
      </div>
    </section>
  );
}
