import type { Metadata } from 'next';
import Link from 'next/link';

import { ResumePrintButton } from '@/components/sections/resume-print-button';
import {
  availability,
  education,
  experience,
  resumeMeta,
  skillGroups,
} from '@/config/content.config';
import { projects } from '@/config/projects.config';
import { buildMetadata, siteConfig } from '@/config/site.config';

export const metadata: Metadata = buildMetadata({
  title: `Resume | ${siteConfig.siteName}`,
  description: resumeMeta.summary,
  alternates: { canonical: `${siteConfig.links.website}/resume` },
});

const contact = [
  { label: 'Email', value: 'parvezhossainme@gmail.com', href: siteConfig.links.email },
  { label: 'GitHub', value: 'github.com/parvezhossainme', href: siteConfig.links.github },
  { label: 'LinkedIn', value: 'linkedin.com/in/parvezhossain', href: siteConfig.links.linkedin },
  { label: 'Website', value: 'parvezhossainme.com', href: siteConfig.links.website },
];

export default function ResumePage() {
  return (
    <div className="container-editorial max-w-4xl pt-20 pb-20 sm:pt-24 md:pb-28">
      <div className="no-print mb-8 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono text-[0.62rem] tracking-[0.16em] text-dim uppercase transition-colors hover:text-foreground"
        >
          ← Back to portfolio
        </Link>
        <ResumePrintButton />
      </div>

      <header className="border-b border-border pb-8">
        <p className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
          <span className="text-signal" aria-hidden>
            {'//'}
          </span>
          <span className="text-soft">{resumeMeta.headline}</span>
        </p>
        <h1 className="mt-5 font-display text-4xl leading-none font-bold tracking-[-0.04em] uppercase sm:text-5xl">
          MD Parvez Hossain<span className="text-signal">_</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-dim sm:text-base">
          {resumeMeta.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {contact.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                {...(item.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="font-mono text-[0.62rem] tracking-[0.1em] text-dim uppercase transition-colors hover:text-foreground"
              >
                {item.value}
              </a>
            </li>
          ))}
          <li className="font-mono text-[0.62rem] tracking-[0.1em] text-dim uppercase">
            {availability.location}
          </li>
        </ul>
      </header>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] text-dim uppercase before:text-signal before:content-['//']">
          Education
        </h2>
        <ol className="mt-4 border-t border-border">
          {education.map((item) => (
            <li
              key={`${item.program}-${item.institution}`}
              className="grid gap-2 border-b border-border py-5 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-3">
                <p className="font-mono text-[0.6rem] tracking-[0.12em] text-dim uppercase">
                  {item.period}
                </p>
              </div>
              <div className="sm:col-span-7">
                <h3 className="text-base font-semibold tracking-tight">
                  {item.program}
                </h3>
                <p className="mt-1 text-sm text-dim">
                  {item.institution}
                  {item.detail ? ` · ${item.detail}` : ''}
                </p>
              </div>
              <div className="sm:col-span-2 sm:text-right">
                <p className="font-mono text-[0.6rem] tracking-[0.1em] uppercase">
                  {item.result}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] text-dim uppercase before:text-signal before:content-['//']">
          Selected Projects
        </h2>
        <ol className="mt-4 border-t border-border">
          {projects.map((project) => (
            <li key={project.slug} className="border-b border-border py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight">
                  {project.title}
                  <span className="ml-2 font-mono text-[0.58rem] font-normal tracking-[0.12em] text-dim uppercase">
                    {project.kicker}
                  </span>
                </h3>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[0.58rem] tracking-[0.1em] text-dim uppercase underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  Repository
                </a>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                {project.description}
              </p>
              <p className="mt-2 font-mono text-[0.58rem] tracking-[0.1em] text-dim uppercase">
                {project.stack.join(' · ')}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] text-dim uppercase before:text-signal before:content-['//']">
          Experience
        </h2>
        <ol className="mt-4 border-t border-border">
          {experience.map((item) => (
            <li key={`${item.role}-${item.company}`} className="border-b border-border py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight">
                  {item.role}
                  <span className="ml-2 font-mono text-[0.58rem] font-normal tracking-[0.12em] text-dim uppercase">
                    {item.company}
                  </span>
                </h3>
                <p className="font-mono text-[0.6rem] tracking-[0.1em] text-dim uppercase">
                  {item.period}
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                {item.summary}
              </p>
              <ul className="mt-2 space-y-1">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 text-sm leading-relaxed text-dim"
                  >
                    <span aria-hidden>—</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] text-dim uppercase before:text-signal before:content-['//']">
          Technical Skills
        </h2>
        <dl className="mt-4 border-t border-border">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid gap-1 border-b border-border py-3 sm:grid-cols-12 sm:gap-6"
            >
              <dt className="font-mono text-[0.6rem] tracking-[0.12em] text-foreground uppercase sm:col-span-3">
                {group.category}
              </dt>
              <dd className="text-sm leading-relaxed text-dim sm:col-span-9">
                {group.skills.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="no-print mt-10 font-mono text-[0.6rem] tracking-[0.12em] text-dim uppercase">
        {availability.status} · {availability.responseTime}
      </p>
    </div>
  );
}
