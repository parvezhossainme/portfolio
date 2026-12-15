import type { Metadata } from 'next';
import { Suspense } from 'react';

import { ProjectsGrid } from '@/components/sections/projects-grid';
import { ProjectsHeader } from '@/components/sections/projects-header';
import { buildMetadata, siteConfig } from '@/config/site.config';

export const metadata: Metadata = buildMetadata({
  title: `Projects | ${siteConfig.siteName}`,
  description:
    'A live archive of public repositories by MD Parvez Hossain, spanning AI/ML, computer vision, and full-stack development.',
  alternates: { canonical: `${siteConfig.links.website}/projects` },
});

export default function ProjectsPage() {
  return (
    <main className="container-editorial pt-20 pb-20 sm:pt-24 md:pb-28">
      <ProjectsHeader />
      <div className="mt-10">
        <Suspense fallback={<ProjectsLoading />}>
          <ProjectsGrid />
        </Suspense>
      </div>
    </main>
  );
}

function ProjectsLoading() {
  return (
    <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="min-h-64 animate-pulse bg-background" />
      ))}
    </div>
  );
}
