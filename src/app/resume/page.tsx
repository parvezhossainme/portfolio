import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Source_Serif_4 } from 'next/font/google';

import { ResumeDownloadButton } from '@/components/sections/resume-download-button';
import { cv } from '@/config/cv.config';
import { resumeMeta } from '@/config/content.config';
import { buildMetadata, siteConfig } from '@/config/site.config';

export const metadata: Metadata = buildMetadata({
  title: `Resume | ${siteConfig.siteName}`,
  description: resumeMeta.summary,
  alternates: { canonical: `${siteConfig.links.website}/resume` },
});

const cvSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

function Separator() {
  return (
    <span aria-hidden className="mx-1.5 text-[#8a8a8a]">
      |
    </span>
  );
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-section mt-4">
      <h2 className="border-b border-[#1a1a1a] pb-1 text-[15.5px] leading-tight font-semibold text-[#111]">
        {title}
      </h2>
      <div className="mt-1.5 text-[11.2px] leading-[1.45] text-[#222]">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="cv-shell min-h-screen bg-background px-4 py-8 sm:px-6 sm:py-12">
      <div className="no-print mx-auto mb-6 flex max-w-[794px] flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono text-[0.65rem] tracking-[0.16em] text-dim uppercase transition-colors hover:text-foreground"
        >
          ← Back to portfolio
        </Link>
        <ResumeDownloadButton />
      </div>

      <article
        className={`${cvSerif.className} cv-sheet mx-auto w-full max-w-[794px] min-h-[1123px] border border-white/10 bg-white text-[#1c1c1c] shadow-[0_24px_80px_rgba(0,0,0,0.55)]`}
      >
        <div className="px-6 py-8 sm:px-12 sm:py-9">
          <header className="border-b border-[#1a1a1a] pb-2.5">
            <h1 className="text-[28px] leading-none font-bold tracking-[0.005em] text-[#111] uppercase">
              {cv.name}
            </h1>
            <p className="mt-1.5 text-[12px] leading-snug text-[#333]">
              {cv.headline}
            </p>
            <div className="mt-1.5 space-y-0.5 text-[11px] leading-relaxed text-[#222]">
              <p>
                {cv.location}
                <Separator />
                <a href={`tel:${cv.phone}`} className="hover:underline">
                  {cv.phone}
                </a>
                <Separator />
                <a href={`mailto:${cv.email}`} className="hover:underline">
                  {cv.email}
                </a>
              </p>
              <p>
                <a href={`mailto:${cv.academicEmail}`} className="hover:underline">
                  {cv.academicEmail}
                </a>
                <Separator />
                <a
                  href={cv.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {cv.github.label}
                </a>
                <Separator />
                <a
                  href={cv.portfolio.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {cv.portfolio.label}
                </a>
              </p>
            </div>
          </header>

          <CvSection title="Academic Profile">
            <p>{cv.profile}</p>
          </CvSection>

          <CvSection title="Education">
            <div className="space-y-2">
              {cv.education.map((item) => (
                <div key={item.institution}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h3 className="text-[12.2px] font-bold text-[#111]">
                      {item.institution}
                    </h3>
                    <span className="text-[11.3px] text-[#333]">{item.period}</span>
                  </div>
                  <p className="mt-0.5">{item.detail}</p>
                </div>
              ))}
            </div>
          </CvSection>

          <CvSection title="Relevant Academic Coursework">
            <div className="space-y-1">
              {cv.coursework.map((group) => (
                <p key={group.label}>
                  <strong className="font-semibold text-[#111]">{group.label}:</strong>{' '}
                  {group.text}
                </p>
              ))}
            </div>
          </CvSection>

          <CvSection title="Teaching Interests">
            <div className="space-y-1">
              {cv.teaching.map((group) => (
                <p key={group.label}>
                  <strong className="font-semibold text-[#111]">{group.label}:</strong>{' '}
                  {group.text}
                </p>
              ))}
            </div>
          </CvSection>

          <CvSection title="Selected Academic Projects">
            <div className="space-y-2">
              {cv.projects.map((project) => (
                <div key={project.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h3 className="text-[12.2px] font-bold text-[#111]">
                      {project.title}
                    </h3>
                    <span className="text-[10.8px] text-[#555] italic">
                      {project.meta}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="pl-0.5">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CvSection>

          <CvSection title="Technical Skills">
            <div className="space-y-0.5">
              {cv.skills.map((group) => (
                <p key={group.label}>
                  <strong className="font-semibold text-[#111]">{group.label}:</strong>{' '}
                  {group.text}
                </p>
              ))}
            </div>
          </CvSection>

          <CvSection title="Research Interests">
            <p>{cv.research}</p>
            <p className="mt-1.5">
              <strong className="font-semibold text-[#111]">Languages:</strong>{' '}
              {cv.languages}
            </p>
          </CvSection>
        </div>
      </article>
    </div>
  );
}
