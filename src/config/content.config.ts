// Portfolio content — single source of truth for the home sections and /resume.
//
// Everything here is grounded in the existing portfolio, the academic record
// supplied by Parvez, or public repositories under github.com/parvezhossainme.
// Testimonials remain empty on purpose: the section is not rendered.

export type FocusArea = {
  title: string;
  description: string;
  items: string[];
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
  result?: string;
};

/** What I work on — capability groups, not proficiency scores. */
export const focusAreas: FocusArea[] = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Building and evaluating models for vision and recognition problems, with an emphasis on turning research ideas into working pipelines.',
    items: [
      'Machine learning fundamentals',
      'Computer vision',
      'Object detection',
      'Image processing',
      'AI-based applications',
    ],
    icon: 'brain',
  },
  {
    title: 'Data Science',
    description:
      'Working from raw data to an evaluated model: cleaning, exploring, comparing approaches, and communicating what the results actually support.',
    items: [
      'Data analysis',
      'Data preprocessing',
      'Statistical foundations',
      'Data visualisation',
      'Model evaluation',
    ],
    icon: 'chart',
  },
  {
    title: 'Full-Stack Development',
    description:
      'Designing and shipping complete web products — from database schema and API design to the interface people use.',
    items: [
      'React & Next.js',
      'TypeScript',
      'Node.js & REST APIs',
      'PostgreSQL & Prisma',
      'Responsive interfaces',
    ],
    icon: 'code',
  },
  {
    title: 'Software Engineering',
    description:
      'Writing software that is understandable and maintainable: clear structure, sensible data models, and tests where they matter.',
    items: [
      'Object-oriented design',
      'Data structures & algorithms',
      'Database systems',
      'Git & development workflows',
      'Testing & debugging',
    ],
    icon: 'terminal',
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Independent Development',
    company: 'Self-directed',
    period: '2023 — Present',
    location: 'Remote',
    summary:
      'Designing, building, and operating a set of self-hosted web tools while completing a Computer Science degree.',
    highlights: [
      'Built and maintain a suite of tools including a URL shortener, Markdown viewer, file-sharing app, and meal-management system.',
      'Own the full stack: Next.js and React interfaces, PostgreSQL and Prisma data models, authentication, and deployment.',
      'Work in public on GitHub across machine learning, computer vision, and full-stack side projects.',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma'],
    current: true,
  },
  {
    role: 'Final-Year Project — LaneGuard',
    company: 'United International University',
    period: '2026',
    summary:
      'Designed and implemented an AI-assisted traffic-monitoring pipeline as the final-year Computer Science project.',
    highlights: [
      'Combined RT-DETR vehicle detection with an OpenCV lane-detection pipeline.',
      'Implemented modules for speed, lane-violation, and illegal-stopping detection.',
      'Structured detectors as separate, testable modules and trained on a custom lane dataset.',
    ],
    stack: ['Python', 'OpenCV', 'RT-DETR', 'PyTorch', 'NumPy'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'TypeScript', 'JavaScript', 'C', 'Java', 'SQL'],
  },
  {
    category: 'AI & Machine Learning',
    skills: ['PyTorch', 'scikit-learn', 'OpenCV', 'RT-DETR', 'Ultralytics YOLO', 'NumPy', 'pandas'],
  },
  {
    category: 'Computer Vision',
    skills: ['Object detection', 'Lane detection', 'Image processing', 'Video analysis'],
  },
  {
    category: 'Data Science',
    skills: ['Data analysis', 'Preprocessing', 'Visualisation', 'Model evaluation', 'Jupyter'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'TypeScript'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'REST APIs', 'Prisma', 'Better Auth', 'Auth.js'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'Neon', 'Relational modelling'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'GitHub Actions', 'Docker', 'Vercel', 'Linux', 'Vitest'],
  },
];

/** Empty by design — add real quotes and the section appears automatically. */
export const testimonials: Testimonial[] = [];

export const education: EducationItem[] = [
  {
    program: 'B.Sc. in Computer Science & Engineering',
    institution: 'United International University',
    period: 'Completed Summer 2026',
    detail: 'Major: Data Science',
    result: 'CGPA 3.97 / 4.00',
  },
  {
    program: 'Higher Secondary Certificate (HSC)',
    institution: 'Notre Dame College',
    period: '2021',
    detail: 'Science',
    result: 'GPA 5.00 / 5.00',
  },
];

export const availability = {
  status: 'Open to opportunities',
  location: 'Bangladesh · Remote',
  responseTime: 'Usually replies within 1–3 days',
};

export const resumeMeta = {
  headline: 'Computer Science Graduate — Data Science, AI/ML & Full-Stack Development',
  summary:
    'Computer Science and Engineering graduate with a major in Data Science. I build intelligent software and practical web applications, with project experience spanning computer vision, machine learning, and full-stack development.',
};
