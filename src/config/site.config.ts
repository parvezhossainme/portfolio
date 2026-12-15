// Please note Some data Below are Just Placeholder for now due to active development
import type { Metadata } from 'next';

export type SocialLink = {
  label: string;
  url: string;
  icon?: string; // name for icon library if needed later
};


export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ToolItem = {
  label: string;
  href: string;
  description: string;
  icon?: string;
  external?: boolean;
};

export interface SiteConfig {
  siteName: string;
  domain: string;
  description: string;

  about: string;
  keywords: string[];
  ogImage?: string;
  twitterHandle: string;
  author: string;
  author_img:string;

  theme: {
    default: 'light' | 'dark';
    allowSystem: boolean;
  };
  links: {
    website: string;
    github: string;
    linkedin: string;
    tips: string;
    email: string;
  };
  social: SocialLink[];
  navigation: NavItem[];
  tools: ToolItem[];
  seo: {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  image?: string; // default og image
  imageAlt?: string;
  locale?: string;
  type?: string;
  twitterCard?: string;
  robots?: string;
  themeColor?: string;
  };

}

export const siteConfig: SiteConfig = {
  siteName: 'Parvez Hossain',
  domain: 'parvezdev.com',
  author: 'Parvez Hossain',
  description: 'Full Stack developer creating useful & delightful web experiences. Exploring ML & AI.',
  about:
    'I am a Full Stack developer who loves creating new things. I spend my spare time building free apps & tools, and I am currently diving into Machine Learning & AI to expand my problem‑solving toolkit. Always open to collaboration & new challenges.',
    author_img: 'https://avatars.githubusercontent.com/parvezhossainme?v=4',
    keywords: [
    'Parvez Hossain',
    'Full Stack Developer',
    'Portfolio',
    'Next.js',
    'TypeScript',
    'TailwindCSS',
    'shadcn/ui',
    'Framer Motion',
    'Machine Learning',
    'AI'
  ],
  ogImage: undefined,
  twitterHandle: '@parvezhossain',

  theme: {
    default: 'dark',
    allowSystem: true,
  },
  links: {
    website: 'https://parvezdev.com',
    github: 'https://github.com/parvezhossainme',
    linkedin: 'https://www.linkedin.com/in/parvezhossain/',
    tips: 'https://pay.parvezdev.com',
    email: 'mailto:parvezhossainme@gmail.com',
  },
  social: [
    { label: 'GitHub', url: 'https://github.com/parvezhossainme', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/parvezhossain/', icon: 'linkedin' },
    { label: 'Website', url: 'https://parvezdev.com', icon: 'globe' },
    { label: 'Tip', url: 'https://pay.parvezdev.com', icon: 'coffee' },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Posts', href: '/posts' },
    { label: 'Resume', href: '/resume' },
    { label: 'Chat', href: '/chat' },
    { label: 'Contact', href: '/contact' }
  ],

  tools: [
    {
      label: 'Avro Pad',
      href: '/avro-pad',
      description: 'Type Bangla phonetically in your browser',
      icon: 'keyboard',
    },
    {
      label: 'URL Shortener',
      href: 'https://url.parvezhossainme.com',
      description: 'Create short links and QR codes',
      icon: 'link',
      external: true,
    },
    {
      label: 'Markdown',
      href: 'https://md.parvezhossainme.com',
      description: 'Write and preview Markdown',
      icon: 'fileText',
      external: true,
    },
    {
      label: 'Share',
      href: 'https://share.parvezhossainme.com',
      description: 'Share files and snippets with a link',
      icon: 'share',
      external: true,
    },
    {
      label: 'Notes',
      href: 'https://notes-phme.web.app',
      description: 'Capture and organize your notes',
      icon: 'notebook',
      external: true,
    },
  ],

  
  seo: {
    title: 'Parvez Hossain',
    description: 'Full Stack developer creating useful & delightful web experiences. Exploring ML & AI.',
    keywords: [
      'Parvez Hossain',
      'Full Stack Developer',
      'Portfolio',
      'Next.js',
      'TypeScript',
      'TailwindCSS',
      'shadcn/ui',
      'Framer Motion',
      'Machine Learning',
      'AI'
    ],
    canonical: 'https://parvezdev.com',
    imageAlt: "Parvez Hossain - Full Stack Developer",
    locale: 'en-US',
    type: 'website',
    twitterCard: 'summary_large_image',
    robots: 'index,follow',
    themeColor: '#0a0a0f',
  },

};

export function buildMetadata(overrides: Partial<Metadata> = {}): Metadata {
  const { seo, siteName, domain } = siteConfig;

  const base: Metadata = {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: siteConfig.author, url: siteConfig.links.website }],
    metadataBase: new URL(`https://${domain}`),
    alternates: {
      canonical: seo.canonical ?? `https://${domain}`,
      types: { 'application/rss+xml': '/rss.xml' },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical ?? `https://${domain}`,
      siteName,
      type: seo.type ?? 'website',
      locale: seo.locale,
      ...(seo.image ? { images: [seo.image] } : {}),
    },
    twitter: {
      card: seo.twitterCard ?? 'summary_large_image',
      title: seo.title,
      description: seo.description,
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      ...(seo.image ? { images: [seo.image] } : {}),
    },
    other: {
      robots: seo.robots,
      'theme-color': seo.themeColor,
      'og:image:alt': seo.imageAlt,
    },
  } as Metadata;

  return { ...base, ...overrides };
}

export type { Metadata };
