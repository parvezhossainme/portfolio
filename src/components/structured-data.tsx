import { siteConfig } from '@/config/site.config';

/** Escape `<` so serialized config can never close the script element. */
function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/** JSON-LD: Person + WebSite schema for rich search results. */
export function StructuredData() {
  const url = `https://${siteConfig.domain}`;

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.author,
    url,
    image: siteConfig.author_img,
    jobTitle: 'Computer Science Graduate — Data Science, AI/ML & Full-Stack Development',
    description: siteConfig.description,
    email: siteConfig.links.email.replace(/^mailto:/, ''),
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.website,
    ],
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'United International University',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Notre Dame College',
      },
    ],
    knowsAbout: [
      'Computer Science',
      'Data Science',
      'Machine Learning',
      'Computer Vision',
      'Full-Stack Development',
      'Next.js',
      'Python',
      'PostgreSQL',
    ],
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(website) }}
      />
    </>
  );
}
