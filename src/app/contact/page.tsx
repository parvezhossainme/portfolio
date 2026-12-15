import type { Metadata } from 'next';
import { Mail, MapPin } from 'lucide-react';

import ContactCard from '@/components/sections/contact-card';
import { PageHeader } from '@/components/sections/page-header';
import { availability } from '@/config/content.config';
import { buildMetadata, siteConfig } from '@/config/site.config';

export const metadata: Metadata = buildMetadata({
  title: `Contact | ${siteConfig.siteName}`,
  description:
    'Get in touch with MD Parvez Hossain about roles, research collaborations, projects, or questions.',
  alternates: { canonical: `${siteConfig.links.website}/contact` },
});

export default function ContactPage() {
  return (
    <main className="container-editorial pt-20 pb-20 sm:pt-24 md:pb-28">
      <PageHeader
        badge="Contact"
        icon={Mail}
        title="Let's"
        accent="Talk"
        subtitle="Have a project, research idea, or opportunity in mind? Send a message or reach me directly by email."
        meta={[
          { icon: Mail, label: 'parvezhossainme@gmail.com' },
          { icon: MapPin, label: availability.location },
        ]}
      />

      <div className="mt-10 max-w-3xl">
        <ContactCard />
      </div>
    </main>
  );
}
