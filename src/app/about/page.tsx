import type { Metadata } from 'next';

import { AboutHeader } from '@/components/sections/about-header';
import { AboutContent } from '@/components/sections/about-content';
import { buildMetadata, siteConfig } from '@/config/site.config';

export const metadata: Metadata = buildMetadata({
  title: `About | ${siteConfig.siteName}`,
  description: siteConfig.about,
  alternates: { canonical: `${siteConfig.links.website}/about` },
});

export default function AboutPage() {
  return (
    <main className="container-editorial pt-20 pb-20 sm:pt-24 md:pb-28">
      <AboutHeader />
      <div className="mt-10 max-w-4xl">
        <AboutContent />
      </div>
    </main>
  );
}
