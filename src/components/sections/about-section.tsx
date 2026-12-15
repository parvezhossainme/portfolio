import Link from 'next/link';

import { AboutContent } from './about-content';
import { SectionHeading } from './section-heading';

const currently = [
  {
    label: 'Exploring',
    value: 'Computer vision, applied machine learning, and energy-efficient AI.',
  },
  {
    label: 'Building',
    value: 'Full-stack tools and small products that solve concrete problems.',
  },
  {
    label: 'Open to',
    value: 'Graduate roles, junior AI/ML or full-stack positions, and research collaborations.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border">
      <div className="container-editorial py-16 md:py-24">
        <SectionHeading
          index="02"
          label="About"
          title="About me."
          description="A computer science graduate working across data, intelligence, and the web. My background combines a data-science specialisation with hands-on software engineering — from model evaluation and computer vision to production web applications."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <AboutContent />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-border bg-surface p-5 sm:p-6">
              <h3 className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase">
                <span className="text-signal" aria-hidden>
                  {'//'}
                </span>
                Currently
              </h3>
              <dl className="mt-4 border-t border-border">
                {currently.map((item) => (
                  <div key={item.label} className="border-b border-border py-4">
                    <dt className="font-mono text-[0.6rem] tracking-[0.16em] text-signal uppercase">
                      &gt; {item.label}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-dim">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.16em] text-soft uppercase transition-colors hover:text-signal"
              >
                <span aria-hidden className="text-signal">
                  &gt;
                </span>
                More about me
                <span aria-hidden>↗</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
