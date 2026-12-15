// Content for the /resume CV view.
//
// Sourced from sample/cv_uiu.pdf supplied by Parvez. Keep in sync with the
// academic record in content.config.ts; this file carries the additional
// CV-specific sections (coursework, teaching interests, research interests).

import { siteConfig } from './site.config';

export type CvEducation = {
  institution: string;
  period: string;
  detail: string;
};

export type CvTextGroup = {
  label: string;
  text: string;
};

export type CvProject = {
  title: string;
  meta: string;
  bullets: string[];
};

export const cv = {
  name: 'MD Parvez Hossain',
  headline:
    'Computer Science & Engineering Graduate | Artificial Intelligence | Machine Learning | Data Science',
  location: 'Dhaka, Bangladesh',
  phone: '+8801322083583',
  email: 'parvezhossainme@gmail.com',
  academicEmail: 'mhossain223072@bscse.uiu.ac.bd',
  github: {
    label: 'GitHub',
    href: siteConfig.links.github,
  },
  portfolio: {
    label: 'Portfolio',
    href: siteConfig.links.website,
  },

  profile:
    'Computer Science and Engineering graduate from United International University (UIU), majoring in Data Science, with a CGPA of 3.97/4.00. Strong academic foundation in programming, algorithms, mathematics, database systems, artificial intelligence, and machine learning. Technical project experience includes AI-assisted traffic monitoring and computer vision. Interested in undergraduate teaching, academic research, and practical applications of AI and Data Science.',

  education: [
    {
      institution: 'United International University (UIU), Dhaka, Bangladesh',
      period: 'Summer 2026',
      detail:
        'B.Sc. in Computer Science & Engineering | Major: Data Science | CGPA: 3.97/4.00 | Credits: 137.00',
    },
    {
      institution: 'Notre Dame College, Dhaka, Bangladesh',
      period: '2021',
      detail: 'Higher Secondary Certificate (Science) | GPA: 5.00/5.00',
    },
  ] as CvEducation[],

  coursework: [
    {
      label: 'AI and Data Science',
      text: 'Artificial Intelligence, Machine Learning, Data Mining, Digital Image Processing, Probability and Statistics.',
    },
    {
      label: 'Mathematics and Theory',
      text: 'Discrete Mathematics, Fundamental Calculus, Calculus and Linear Algebra, Coordinate Geometry and Vector Analysis, Theory of Computation.',
    },
    {
      label: 'Core Computer Science',
      text: 'Data Structures and Algorithms I & II, Object-Oriented Programming, Structured Programming, Database Management Systems, Operating Systems, Computer Architecture, Computer Networks.',
    },
    {
      label: 'Software and Computing',
      text: 'Software Engineering, Web Programming, System Analysis and Design, Computer Security, Cryptography, Software Testing and Quality Assurance.',
    },
  ] as CvTextGroup[],

  teaching: [
    {
      label: 'Primary Areas',
      text: 'Artificial Intelligence, Machine Learning, Data Science, Data Mining, and Computer Vision.',
    },
    {
      label: 'Core CSE Subjects',
      text: 'Programming Fundamentals, Object-Oriented Programming, Data Structures and Algorithms, Discrete Mathematics, Database Management Systems, Operating Systems, and Computer Networks.',
    },
  ] as CvTextGroup[],

  projects: [
    {
      title:
        'LaneGuard – Intelligent Detection of Lane Rule Infractions using RT-DETR',
      meta: 'Final-Year Academic Project',
      bullets: [
        'Worked on an AI-assisted traffic-monitoring system designed to identify lane-rule infractions in urban traffic environments.',
        'Implemented and explored vehicle detection, lane detection, video analysis, and license-plate text recognition workflows.',
        'Used Python, OpenCV, RT-DETR, and EasyOCR for computer-vision and recognition tasks.',
        'Focused on detecting improper lane use, stopping in driving lanes, and vehicles moving between lanes, with attention to multi-frame analysis.',
      ],
    },
  ] as CvProject[],

  skills: [
    {
      label: 'Programming Languages',
      text: 'Python, JavaScript, TypeScript, C/C++, Java',
    },
    {
      label: 'AI and Computer Vision',
      text: 'Machine Learning, OpenCV, RT-DETR, EasyOCR, Image Processing, Object Detection',
    },
    {
      label: 'Web Development',
      text: 'Next.js, React, Node.js, Express.js, Tailwind CSS',
    },
    {
      label: 'Database Technologies',
      text: 'PostgreSQL, Prisma',
    },
    {
      label: 'Development Tools',
      text: 'Git, Docker, Vercel',
    },
    {
      label: 'Systems and Security',
      text: 'Linux, Arch Linux, Smali, Malware Analysis',
    },
  ] as CvTextGroup[],

  research:
    'Artificial Intelligence, Machine Learning, Data Science, Computer Vision, Intelligent Traffic Monitoring, and AI-based real-world applications.',

  languages:
    'Bengali (Native); English (Medium of university instruction and examination).',
};
