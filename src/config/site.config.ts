// Single source of truth for identity, navigation, tools and SEO.

import type { Metadata } from 'next';

export type SocialLink = {
  label: string;
  url: string;
  icon?: string;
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
  author_img: string;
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
    image?: string;
    imageAlt?: string;
    locale?: string;
    type?: string;
    twitterCard?: string;
    robots?: string;
    themeColor?: string;
  };
}

export const siteConfig: SiteConfig = {
  siteName: 'MD Parvez Hossain',
  domain: 'parvezhossainme.com',
  author: 'MD Parvez Hossain',
  description:
    'Computer Science & Engineering graduate specialising in Data Science, with an interest in AI, machine learning, computer vision, and full-stack development.',
  about:
    'I am a Computer Science and Engineering graduate with a major in Data Science. I build intelligent software and practical web applications, working across AI/ML, computer vision, and full-stack development.',
  author_img: 'https://avatars.githubusercontent.com/parvezhossainme?v=4',
  keywords: [
    'MD Parvez Hossain',
    'Parvez Hossain',
    'Computer Science',
    'Data Science',
    'Artificial Intelligence',
    'Machine Learning',
    'Computer Vision',
    'Full Stack Developer',
    'Next.js',
    'TypeScript',
    'Python',
    'Bangladesh',
  ],
  ogImage: undefined,
  twitterHandle: '@parvezhossain',

  theme: {
    default: 'dark',
    allowSystem: false,
  },

  links: {
    website: 'https://parvezhossainme.com',
    github: 'https://github.com/parvezhossainme',
    linkedin: 'https://www.linkedin.com/in/parvezhossainme/',
    tips: 'https://pay.parvezdev.com',
    email: 'mailto:parvezhossainme@gmail.com',
  },

  social: [
    { label: 'GitHub', url: 'https://github.com/parvezhossainme', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/parvezhossainme/', icon: 'linkedin' },
    { label: 'Website', url: 'https://parvezhossainme.com', icon: 'globe' },
    { label: 'Email', url: 'mailto:parvezhossainme@gmail.com', icon: 'mail' },
  ],

  navigation: [
    { label: 'About', href: '/#about' },
    { label: 'Expertise', href: '/#expertise' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Education', href: '/#education' },
    { label: 'Contact', href: '/#contact' },
    { label: 'Resume', href: '/resume' },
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
    title: 'MD Parvez Hossain — Computer Science, Data Science & Full-Stack Development',
    description:
      'Portfolio of MD Parvez Hossain, a Computer Science and Engineering graduate specialising in Data Science, AI/ML, computer vision, and full-stack development.',
    keywords: [
      'MD Parvez Hossain',
      'Computer Science',
      'Data Science',
      'Machine Learning',
      'Computer Vision',
      'Full Stack Developer',
      'Next.js',
      'TypeScript',
      'Python',
      'Bangladesh',
    ],
    canonical: 'https://parvezhossainme.com',
    imageAlt: 'MD Parvez Hossain — Computer Science, Data Science and Full-Stack Development',
    locale: 'en_US',
    type: 'website',
    twitterCard: 'summary_large_image',
    robots: 'index,follow',
    themeColor: '#0a0a0a',
  },
};

export function buildMetadata(overrides: Partial<Metadata> = {}): Metadata {
  const { seo, siteName, domain } = siteConfig;

  const base: Metadata = {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: siteConfig.author, url: siteConfig.links.website }],
    creator: siteConfig.author,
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
