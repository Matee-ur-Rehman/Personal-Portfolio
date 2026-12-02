import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "studymind-ai",
    name: "StudyMind AI",
    description:
      "An AI study companion that turns PDFs, videos, and articles into chat, quizzes, flashcards, a knowledge graph, and study roadmaps.",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "MongoDB",
      "ChromaDB",
      "Groq API",
      "sentence-transformers",
      "JWT",
      "Vercel",
      "Railway",
      "pytest",
      "GitHub Actions",
    ],
    status: "completed",
    featured: true,
    // GitHub link withheld until the exposed secret in repo history is
    // rotated and employer permission to link the org repo is confirmed.
  },
  {
    slug: "chesswala",
    name: "ChessWala — AI Chess Engine",
    description:
      "An end-to-end AlphaZero-inspired chess engine: a deep residual network with Monte Carlo Tree Search to play and analyze games.",
    role: "Designed, trained, and built the complete engine end-to-end — supervised pretraining on up to 5 million Lichess positions, self-play reinforcement learning, MCTS search, and a PyQt6 desktop GUI with a move-by-move game analyzer.",
    stack: [
      "Python",
      "PyTorch",
      "python-chess",
      "PyQt6",
      "Monte Carlo Tree Search",
      "NumPy",
      "Git",
      "GitHub",
    ],
    status: "completed",
    featured: true,
    githubUrl: "https://github.com/Matee-ur-Rehman/AI-Chess-Engine",
  },
  {
    slug: "smart-institutional-operations",
    name: "Smart Institutional Operations and Information System",
    description:
      "A web and mobile institutional management platform in development, focused on administrative and teacher-facing operations.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Flutter"],
    status: "in-progress",
    featured: false,
    githubUrl: "https://github.com/Matee-ur-Rehman/Smart-Institutional-Operations-and-Information-System",
  },
];