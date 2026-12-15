import type { ElementType } from "react";
import {
  BarChart3,
  Code2,
  Database,
  Gauge,
  Image as ImageIcon,
  KeyRound,
  LineChart,
  Route,
  ScanEye,
  ScanSearch,
  Server,
  SlidersHorizontal,
  Table2,
  Video,
} from "lucide-react";
import {
  SiBetterauth,
  SiC,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiJupyter,
  SiLinux,
  SiNeon,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiOpenjdk,
  SiPandas,
  SiPostgresql,
  SiPrisma,
  SiPytorch,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiUltralytics,
  SiVercel,
  SiVitest,
} from "react-icons/si";

export type SkillMeta = {
  href: string;
  Icon: ElementType;
};

/** Official site (or canonical documentation) for every Toolkit skill. */
export const skillMeta: Record<string, SkillMeta> = {
  // Programming Languages
  Python: { href: "https://www.python.org/", Icon: SiPython },
  TypeScript: { href: "https://www.typescriptlang.org/", Icon: SiTypescript },
  JavaScript: {
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    Icon: SiJavascript,
  },
  C: { href: "https://en.cppreference.com/w/c", Icon: SiC },
  Java: { href: "https://www.java.com/", Icon: SiOpenjdk },
  SQL: { href: "https://en.wikipedia.org/wiki/SQL", Icon: Database },

  // AI & Machine Learning
  PyTorch: { href: "https://pytorch.org/", Icon: SiPytorch },
  "scikit-learn": { href: "https://scikit-learn.org/", Icon: SiScikitlearn },
  OpenCV: { href: "https://opencv.org/", Icon: SiOpencv },
  "RT-DETR": {
    href: "https://github.com/lyuwenyu/RT-DETR",
    Icon: ScanSearch,
  },
  "Ultralytics YOLO": {
    href: "https://www.ultralytics.com/",
    Icon: SiUltralytics,
  },
  NumPy: { href: "https://numpy.org/", Icon: SiNumpy },
  pandas: { href: "https://pandas.pydata.org/", Icon: SiPandas },

  // Computer Vision
  "Object detection": {
    href: "https://docs.ultralytics.com/tasks/detect/",
    Icon: ScanEye,
  },
  "Lane detection": {
    href: "https://en.wikipedia.org/wiki/Lane_detection",
    Icon: Route,
  },
  "Image processing": { href: "https://docs.opencv.org/4.x/", Icon: ImageIcon },
  "Video analysis": { href: "https://docs.opencv.org/4.x/", Icon: Video },

  // Data Science
  "Data analysis": { href: "https://pandas.pydata.org/docs/", Icon: BarChart3 },
  Preprocessing: {
    href: "https://scikit-learn.org/stable/modules/preprocessing.html",
    Icon: SlidersHorizontal,
  },
  Visualisation: { href: "https://matplotlib.org/", Icon: LineChart },
  "Model evaluation": {
    href: "https://scikit-learn.org/stable/modules/model_evaluation.html",
    Icon: Gauge,
  },
  Jupyter: { href: "https://jupyter.org/", Icon: SiJupyter },

  // Frontend
  React: { href: "https://react.dev/", Icon: SiReact },
  "Next.js": { href: "https://nextjs.org/", Icon: SiNextdotjs },
  "Tailwind CSS": { href: "https://tailwindcss.com/", Icon: SiTailwindcss },
  "shadcn/ui": { href: "https://ui.shadcn.com/", Icon: SiShadcnui },

  // Backend
  "Node.js": { href: "https://nodejs.org/", Icon: SiNodedotjs },
  "REST APIs": {
    href: "https://developer.mozilla.org/en-US/docs/Glossary/REST",
    Icon: Server,
  },
  Prisma: { href: "https://www.prisma.io/", Icon: SiPrisma },
  "Better Auth": { href: "https://www.better-auth.com/", Icon: SiBetterauth },
  "Auth.js": { href: "https://authjs.dev/", Icon: KeyRound },

  // Databases
  PostgreSQL: { href: "https://www.postgresql.org/", Icon: SiPostgresql },
  Neon: { href: "https://neon.tech/", Icon: SiNeon },
  "Relational modelling": {
    href: "https://en.wikipedia.org/wiki/Relational_model",
    Icon: Table2,
  },

  // Tools & Platforms
  Git: { href: "https://git-scm.com/", Icon: SiGit },
  "GitHub Actions": {
    href: "https://github.com/features/actions",
    Icon: SiGithubactions,
  },
  Docker: { href: "https://www.docker.com/", Icon: SiDocker },
  Vercel: { href: "https://vercel.com/", Icon: SiVercel },
  Linux: { href: "https://www.kernel.org/", Icon: SiLinux },
  Vitest: { href: "https://vitest.dev/", Icon: SiVitest },
};

export function getSkillMeta(skill: string): SkillMeta {
  return skillMeta[skill] ?? { href: "https://github.com/parvezhossainme", Icon: Code2 };
}
