import type { Metadata } from 'next';
import { Briefcase, Github, Globe, Linkedin, Mail, MapPin } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/config/site.config';
import {
  availability,
  education,
  experience,
  resumeMeta,
  skillGroups,
} from '@/config/content.config';
import { ResumePrintButton } from '@/components/sections/resume-print-button';

export const metadata: Metadata = {
  title: `Resume | ${siteConfig.siteName}`,
  description: resumeMeta.summary,
};

const contactLine = [
  { icon: Mail, label: siteConfig.links.email.replace(/^mailto:/, ''), href: siteConfig.links.email },
  { icon: Globe, label: siteConfig.links.website.replace(/^https?:\/\//, ''), href: siteConfig.links.website },
  { icon: Github, label: 'github.com/parvezhossainme', href: siteConfig.links.github },
  { icon: Linkedin, label: 'linkedin.com/in/parvezhossain', href: siteConfig.links.linkedin },
];

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pt-24 pb-16">
      <div className="no-print mb-10 flex items-start justify-between gap-4">
        <p className="font-mono text-xs tracking-[0.4em] text-primary uppercase">
          /resume
        </p>
        <ResumePrintButton />
      </div>

      {/* Header */}
      <header className="border-b border-border/60 pb-6">
        <h1 className="font-display text-4xl font-black tracking-widest uppercase sm:text-5xl">
          {siteConfig.author}
        </h1>
        <p className="mt-2 font-mono text-sm text-primary uppercase tracking-wider">
          {resumeMeta.headline}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {resumeMeta.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
          {contactLine.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="flex items-center gap-1.5 transition-colors hover:text-primary"
              >
                <Icon className="size-3.5 text-primary" />
                {label}
              </a>
            </li>
          ))}
          <li className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-primary" />
            {availability.location}
          </li>
        </ul>
      </header>

      {/* Experience */}
      <section className="mt-10">
        <h2 className="font-mono text-xs tracking-[0.35em] text-primary uppercase">
          Experience
        </h2>
        <ol className="mt-6 space-y-8">
          {experience.map((item) => (
            <li key={`${item.role}-${item.company}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-base font-bold tracking-wide uppercase">
                  {item.role}
                  <span className="text-primary"> · {item.company}</span>
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {item.period}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              {item.highlights.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="text-primary">-</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.stack.length > 0 && (
                <p className="mt-2 font-mono text-[0.7rem] text-muted-foreground">
                  <span className="text-primary">stack:</span> {item.stack.join(' · ')}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section className="mt-10">
        <h2 className="font-mono text-xs tracking-[0.35em] text-primary uppercase">
          Skills
        </h2>
        <div className="mt-5 space-y-3">
          {skillGroups.map((group) => (
            <div key={group.category} className="flex flex-wrap items-baseline gap-2">
              <span className="w-40 shrink-0 font-mono text-xs text-muted-foreground uppercase">
                {group.category}
              </span>
              <span className="flex flex-1 flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mt-10">
        <h2 className="font-mono text-xs tracking-[0.35em] text-primary uppercase">
          Education
        </h2>
        <ul className="mt-5 space-y-4">
          {education.map((item) => (
            <li key={`${item.program}-${item.institution}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-sm font-bold tracking-wide uppercase">
                  {item.program}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
              {item.detail && (
                <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <p className="no-print mt-12 flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <Briefcase className="size-3.5 text-primary" />
        {availability.status} · {availability.responseTime}
      </p>
    </main>
  );
}
