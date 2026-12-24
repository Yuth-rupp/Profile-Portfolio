import type { Project } from "./types";

export const pypathProject: Project = {
  id: "pypath",
  name: "PyPath — Browser-Native Python & AI Study Lab",
  displayTitle: "PYPATH AI LAB",
  subtitle:
    "Offline-First WebAssembly IDE, Notebook Runner & Spaced-Repetition PWA",
  track: "Full-Stack & AI",
  category: "Full-Stack AI",
  monoMeta: "FULL-STACK AI · 2026",
  year: "2026",
  badge: "FLAGSHIP · WASM PWA",
  featured: true,
  summary:
    "Browser-native bilingual (EN/KH) Python & AI study platform running Pyodide WebAssembly in a Web Worker, with Code IDE, Notebook runner, Code Stepper, Variables Inspector, SM-2 spaced repetition, offline IndexedDB storage, and Gemini AI Tutor.",
  problem:
    "Introductory Python students lose momentum to local environment setup errors, scattered .ipynb files across mobile/Telegram, and switching between passive flashcards and real coding practice.",
  architecture:
    "Built a local-first Progressive Web App that executes Python inside a browser Web Worker, stores user scripts and imported notebooks offline in IndexedDB with JSON backup/restore, and adapts seamlessly between desktop workspace rails and iOS-style mobile sheets.",
  highlights: [
    "Client-side Pyodide WebAssembly engine in a dedicated Web Worker with a step-by-step Code Stepper, live Variables Inspector, and rich output cards.",
    "Full Code IDE and Jupyter-style Notebook runner with Smart Import for .ipynb/.py files and clipboard handoff.",
    "SM-2 spaced-repetition study engine powering flashcards, adaptive quizzes, cram sheets, midterm countdown, and a Pomodoro focus pill.",
    "Bilingual (EN + KH) Gemini AI Python Tutor + offline-first IndexedDB persistence and full PWA installability.",
  ],
  metrics: [
    { label: "Execution Engine", value: "100% Client WASM" },
    { label: "Study Algorithm", value: "SM-2 Retention" },
    { label: "Storage Layer", value: "Offline IndexedDB" },
    { label: "AI Guidance", value: "EN/KH Gemini Tutor" },
  ],
  techStack: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Pyodide (WASM)",
    "Web Workers",
    "IndexedDB",
    "PWA",
    "Gemini AI",
  ],
  cover: {
    kicker: "PYODIDE WASM · PWA",
    headline: ["PYPATH", "AI LAB"],
    stat: "Zero-Install Python IDE · EN/KH Tutor",
    accent: "#F59E0B",
    bgGradient:
      "radial-gradient(circle at 18% 22%, rgba(245,158,11,0.28), transparent 54%), linear-gradient(135deg, #090D1A 0%, #141928 52%, #1D120D 100%)",
    device: "browser",
    coverVisualId: "pypath-main",
    coverImageSrc: "/projects/pypath-main.webp",
  },
  views: [
    {
      id: "pypath-main",
      label: "IDE & Stepper",
      caption:
        "Pyodide WebAssembly editor with live stdout console, step-by-step tracer, and Variables Inspector.",
      imageSrc: "/projects/pypath-main.webp",
    },
    {
      id: "pypath-ui",
      label: "EN/KH Tutor & Sheets",
      caption:
        "Bilingual Gemini AI Python Tutor paired with iOS-style mobile sheets, Smart Import, and Pomodoro focus mode.",
      imageSrc: "/projects/pypath-ui.webp",
    },
    {
      id: "pypath-chart",
      label: "SM-2 Mastery & Storage",
      caption:
        "Spaced-repetition retention scheduling, adaptive quiz telemetry, and offline IndexedDB backup status.",
      imageSrc: "/projects/pypath-chart.webp",
    },
  ],
  interactiveKind: "pypath",
  liveUrl: "https://pypath-lab.vercel.app",
  embedDemo: false,
  repoUrl: "https://github.com/Yuth-rupp/IBS-PROJECT",
};
