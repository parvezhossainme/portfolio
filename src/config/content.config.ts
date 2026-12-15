// Portfolio content — single source of truth for the home sections and /resume.
//
// ⚠️  PLACEHOLDER CONTENT: anything marked `REPLACE_ME` (or left empty) is a
// slot for you to fill in. Testimonials ship EMPTY on purpose — the section
// auto-hides until you add real ones, so no invented quotes ever go live.

export type FocusArea = {
  title: string;
  description: string;
  icon: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type EducationItem = {
  program: string;
  institution: string;
  period: string;
  detail?: string;
};

/** What I do — qualitative, honest, no invented metrics. */
export const focusAreas: FocusArea[] = [
  {
    title: 'Full-Stack Web',
    description:
      'Building performant, accessible products end-to-end with TypeScript, React and Next.js.',
    icon: 'code',
  },
  {
    title: 'Developer Tools',
    description:
      'Shipping small free tools that solve real annoyances — URL shortener, Markdown, notes and more.',
    icon: 'wrench',
  },
  {
    title: 'ML & AI',
    description:
      'Currently going deep on machine learning and AI to expand my problem-solving toolkit.',
    icon: 'brain',
  },
  {
    title: 'Open Source',
    description:
      'Contributing to and maintaining open-source projects, and building in public.',
    icon: 'gitfork',
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Full Stack Developer',
    company: 'Independent / Freelance',
    period: '2023 — Present',
    location: 'Remote',
    summary:
      'Designing and shipping web products and free developer tools end-to-end, from data model to pixel.',
    highlights: [
      'Built and operate a suite of self-hosted tools (URL shortener, Markdown editor, notes, sharing).',
      'Own the full stack: Next.js App Router, PostgreSQL/Prisma, Better Auth and CI/CD.',
      'Focus on performance, accessibility and a strong design system.',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma'],
    current: true,
  },
  {
    role: 'REPLACE_ME — Your previous role',
    company: 'REPLACE_ME — Company',
    period: '20XX — 20XX',
    location: 'City, Country',
    summary: 'REPLACE_ME — one or two lines on the scope of the role.',
    highlights: [
      'REPLACE_ME — a concrete outcome, ideally with a number (e.g. cut load time by 40%).',
      'REPLACE_ME — something you owned or led.',
    ],
    stack: ['REPLACE_ME'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'Motion'],
  },
  {
    category: 'Backend & Data',
    skills: ['Node.js', 'Prisma', 'PostgreSQL', 'REST APIs', 'Better Auth'],
  },
  {
    category: 'Tooling & Platform',
    skills: ['Git', 'GitHub Actions', 'Vercel', 'Neon', 'Vitest'],
  },
];

/** Empty by design — add real quotes and the section appears automatically. */
export const testimonials: Testimonial[] = [
  // {
  //   quote: 'Parvez shipped our MVP weeks ahead of schedule and the quality was outstanding.',
  //   name: 'Jane Doe',
  //   role: 'Founder, Acme',
  // },
];

export const education: EducationItem[] = [
  {
    program: 'REPLACE_ME — Your degree / program',
    institution: 'REPLACE_ME — Institution',
    period: '20XX — 20XX',
    detail: 'REPLACE_ME — optional detail (focus area, honours, etc.).',
  },
];

export const availability = {
  status: 'Open to freelance & full-time roles',
  location: 'Bangladesh · Remote (GMT+6)',
  responseTime: 'Usually replies within 1–3 days',
};

export const resumeMeta = {
  headline: 'Full Stack Developer',
  summary:
    'Full-stack developer building fast, accessible web products and free developer tools. Currently exploring ML & AI.',
};
