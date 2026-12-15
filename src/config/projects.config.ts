// Curated project content.
//
// Selection rule: original work with meaningful implementation depth that
// supports the AI/ML, data-science, or full-stack narrative. Descriptions are
// based on the public repositories and are deliberately conservative — no
// invented metrics, users, publications, or deployment claims.

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  context: string;
  description: string;
  features: string[];
  explored?: string[];
  stack: string[];
  repo: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'laneguard',
    title: 'LaneGuard',
    kicker: 'AI-Assisted Traffic Monitoring',
    context: 'Final-year project · United International University',
    description:
      'A computer-vision system that analyses traffic footage to detect vehicles and lanes, then flags common violations. RT-DETR handles vehicle detection while an OpenCV pipeline models lane geometry and evaluates speed, lane discipline, and illegal stopping.',
    features: [
      'Vehicle detection with RT-DETR',
      'Lane detection with OpenCV',
      'Speed-violation detection',
      'Lane-violation detection',
      'Illegal-stopping detection',
      'Modular detectors with a test suite',
    ],
    explored: [
      'Number-plate text recognition with EasyOCR was explored as an extension and is not part of the current repository.',
    ],
    stack: ['Python', 'OpenCV', 'RT-DETR', 'PyTorch', 'NumPy'],
    repo: 'https://github.com/parvezhossainme/lane-infractions-jetson-nano',
    featured: true,
  },
  {
    slug: 'ecolytix',
    title: 'Ecolytix',
    kicker: 'Green AI · Object-Detection Benchmark',
    context: 'Research-oriented independent project',
    description:
      'A reproducible framework for comparing modern object detectors on accuracy, latency, GPU energy consumption, and estimated CO₂ on a single laptop GPU. The project treats efficiency as a first-class result rather than an afterthought to mAP.',
    features: [
      'Adapters for eight object detectors',
      'Accuracy, latency, power, and energy measurement',
      'Carbon estimation methodology',
      'Pareto and trade-off analysis',
    ],
    stack: ['Python', 'PyTorch', 'RT-DETR', 'YOLO', 'COCO', 'pandas', 'Matplotlib'],
    repo: 'https://github.com/parvezhossainme/green-benchmark-detection-models',
  },
  {
    slug: 'amr-prediction',
    title: 'AMR Prediction',
    kicker: 'Machine Learning · Bioinformatics',
    context: 'Machine-learning study',
    description:
      'A machine-learning study predicting antibiotic resistance from genomic sequences across seven antibiotics. The pipeline compares Random Forest, Logistic Regression, and SVM classifiers using k-mer features and five-fold cross-validation.',
    features: [
      'K-mer feature extraction',
      'Three classifiers compared per antibiotic',
      'Five-fold cross-validation',
      'Accuracy, ROC-AUC, and AUPRC reporting',
    ],
    stack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Jupyter'],
    repo: 'https://github.com/parvezhossainme/antibiotic-resistance',
  },
  {
    slug: 'drop',
    title: 'Drop',
    kicker: 'Full-Stack · File Sharing',
    context: 'Self-hosted product',
    description:
      'A link-based file-sharing app with expiring shares. Uploads travel directly from the browser to Vercel Blob through presigned URLs, the server stores only metadata in PostgreSQL, and a scheduled job deletes everything under expired links.',
    features: [
      'Presigned browser-to-storage uploads',
      'Expiring share links',
      'Add files to an existing share',
      'Scheduled cleanup of expired data',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Vercel Blob'],
    repo: 'https://github.com/parvezhossainme/blob-file-share',
    demo: 'https://fshare.parvezhossainme.com',
  },
  {
    slug: 'meal-manage',
    title: 'Meal Manage',
    kicker: 'Full-Stack · Community Management',
    context: 'Self-hosted product',
    description:
      'A meal-management system for hostel and mess communities. It handles per-member meals, bazar and expense records, monthly sheets with carried balances, funds, reports, and role-based dashboards.',
    features: [
      'Role-based access for admins, managers, and members',
      'Daily meal and guest-meal tracking',
      'Monthly sheets with carried balances',
      'Expense, fund, and meal-rate reporting',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Recharts'],
    repo: 'https://github.com/parvezhossainme/meal-manage',
    demo: 'https://meal.parvezhossainme.com',
  },
];

export const projectNote =
  'Descriptions are based on the public repositories. UniCanteen and the FastAPI boilerplate are intentionally excluded.';
