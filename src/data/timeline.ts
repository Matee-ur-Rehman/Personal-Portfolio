export interface TimelineEntry {
  title: string;
  organization: string;
  /** Optional so entries without a known date (e.g. a bootcamp) can omit it. */
  period?: string;
  /** e.g. "Remote" or "On-site" — shown next to the period. */
  location?: string;
  /** e.g. "6 weeks" — shown as a badge on work entries. */
  duration?: string;
  /** Marks a role that is still ongoing (filled marker on the timeline). */
  current?: boolean;
  note?: string;
  bullets?: string[];
  link?: { label: string; href: string };
}

export const experience: TimelineEntry[] = [
    {
    title: "Research Intern – Artificial Intelligence & Machine Learning",
    organization: "Institute of Space Technology (IST), Islamabad",
        location: "Hybrid",
    period: "23 Sep 2026 – Present",
    duration: "Ongoing",
    current: true,
    bullets: [
      "Working on AI/ML research focused on sleep disorder analysis under faculty supervision.",
      "Reviewing recent research papers on sleep disorders, multimodal learning, and explainable AI.",
      "Analyzing research methodologies, datasets, performance metrics, limitations, and research gaps.",
      "Exploring multimodal fusion and explainability techniques for improved sleep disorder detection.",
      "Reproducing and evaluating existing deep learning architectures, including SleepMamba.",
      "Collaborating on experiments, literature review, and research paper development.",
    ],
  },
  {
    title: "AI/ML Intern",
    organization: "Quantum Logics",
    location: "Remote",
    period: "15 Jul 2026 – 14 Oct 2026",
       duration: "3 months",
    current: true,
    bullets: [
      "Contributed to StudyMind AI, an AI-powered learning platform.",
      "Worked on document ingestion and knowledge-processing pipelines.",
      "Implemented embedding-based representations for semantic retrieval of educational content.",
      "Contributed to AI Quiz Generator, Weak Topic Detection, and Knowledge Graph modules.",
    ],
  },
  {
    title: "AI/ML Intern",
    organization: "Institute of Space Technology (IST)",
    location: "On-site",
    period: "4 Aug – 15 Sep 2026",
    duration: "6 weeks",
    bullets: [
      "Completed a six-week internship focused on Artificial Intelligence and Machine Learning.",
      "Gained practical exposure to Python-based development and machine learning workflows.",
      "Worked on data processing, model development, and applying machine learning techniques.",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    title: "BS Computer Science",
    organization: "COMSATS University Islamabad, Wah Campus",
    period: "Sep 2023 – Present",
    note: "Expected graduation: June 2027 · Currently in 7th semester",
  },
];

export const certifications: TimelineEntry[] = [
  {
    title: "Introduction to Artificial Intelligence (AI)",
    organization: "IBM (offered through Coursera)",
    period: "July 2026",
    link: {
      label: "Verify certificate",
      href: "https://coursera.org/verify/LFA3Z3SG6GW7",
    },
  },
  {
    title: "AI Kickoff Bootcamp",
    organization: "GDG",
    note: "Focused on Python, Data Cleaning, EDA, Data Preprocessing, and Basic Machine Learning Concepts.",
  },
];