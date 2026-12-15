import { siteConfig } from '@/config/site.config';

/** JSON-LD: Person + WebSite schema for rich search results. */
export function StructuredData() {
  const url = `https://${siteConfig.domain}`;

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.author,
    url,
    image: siteConfig.author_img,
    jobTitle: 'Full Stack Developer',
    description: siteConfig.description,
    email: siteConfig.links.email.replace(/^mailto:/, ''),
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.website,
    ],
    knowsAbout: siteConfig.keywords,
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.siteName,
    url,
    description: siteConfig.description,
    inLanguage: 'en-US',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
