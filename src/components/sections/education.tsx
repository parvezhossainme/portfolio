import { education } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function EducationSection() {
  return (
    <section id="education" className="border-t border-border">
      <div className="container-editorial py-20 md:py-28">
        <SectionHeading
          index="06"
          label="Education"
          title="Academic background."
          description="Formal training in computer science, with a data-science specialisation and a strong secondary-school foundation in the sciences."
        />

        <ol className="mt-12 border-t border-border">
          {education.map((item) => (
            <li
              key={`${item.program}-${item.institution}`}
              className="grid gap-4 border-b border-border py-8 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-3">
                <p className="font-mono text-[0.65rem] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase">
                  {item.period}
                </p>
              </div>

              <div className="sm:col-span-6">
                <h3 className="text-xl leading-snug font-semibold tracking-tight text-foreground">
                  {item.program}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.institution}
                </p>
                {item.detail ? (
                  <p className="mt-2 font-mono text-[0.62rem] tracking-[0.12em] text-muted-foreground uppercase">
                    {item.detail}
                  </p>
                ) : null}
              </div>

              {item.result ? (
                <div className="sm:col-span-3 sm:text-right">
                  <p className="font-mono text-[0.65rem] tracking-[0.12em] text-foreground uppercase">
                    {item.result}
                  </p>
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground">
          Coursework informed the projects on this site, including computer
          vision, machine learning, database systems, and software engineering.
        </p>
      </div>
    </section>
  );
}
