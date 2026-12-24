import type { Project } from "./types";

export const onlineExamProject: Project = {
  id: "online-exam",
  name: "Proctored Exam Platform",
  displayTitle: "PROCTORED EXAM PLATFORM",
  subtitle: "4-Role RBAC Laravel 12 & MySQL Examination System",
  track: "Full-Stack & AI",
  category: "Full-Stack Web",
  monoMeta: "FULL-STACK WEB · 2026",
  year: "2026",
  badge: "4-ROLE RBAC LIVE",
  summary:
    "Multi-role Laravel 12 & MySQL online examination platform with Admin, Instructor, Proctor, and Student workflows, server-synced timers, and a live web demo deployed on Vercel.",
  problem:
    "University digital exams need strict role boundaries, tamper-resistant countdowns, and real-time focus monitoring.",
  architecture:
    "Engineered in Laravel 12 (PHP 8.2/8.5) with normalized MySQL schemas, four-role RBAC middleware (Admin, Instructor, Proctor, Student), and cloud deployment.",
  highlights: [
    "Strict four-role RBAC middleware isolating Admin, Instructor, Proctor, and Student policies via Laravel authorization gates.",
    "Server-authoritative exam countdowns and real-time tab-switch/focus-loss logging persisted to normalized MySQL 8 tables.",
    "Automated CI/CD deployment, database migrations, and live web demo hosted on Vercel.",
  ],
  metrics: [
    { label: "Role Architecture", value: "4 Distinct Roles" },
    { label: "Backend", value: "Laravel 12 / PHP 8.5" },
    { label: "Live Demo", value: "Vercel Hosted" },
    { label: "Integrity", value: "Live Proctoring" },
  ],
  techStack: [
    "Laravel 12",
    "PHP 8.5",
    "MySQL",
    "RBAC",
    "Real-Time Proctor",
    "Vercel",
  ],
  cover: {
    kicker: "LARAVEL 12 · MYSQL 8",
    headline: ["PROCTORED", "EXAM OS"],
    stat: "4-Role RBAC · Live Integrity Guard",
    accent: "#C084FC",
    bgGradient:
      "radial-gradient(circle at 22% 28%, rgba(168,85,247,0.24), transparent 55%), linear-gradient(135deg, #0D0B18 0%, #171226 55%, #0D101B 100%)",
    device: "browser",
    coverVisualId: "exam-main",
    coverImageSrc: "/projects/exam-main.webp",
  },
  views: [
    {
      id: "exam-main",
      label: "4-Role RBAC",
      caption:
        "Isolated Admin, Instructor, Proctor, and Student panels with live proctoring session stream.",
      imageSrc: "/projects/exam-main.webp",
    },
    {
      id: "exam-chart",
      label: "Server & DB Ops",
      caption:
        "PHP 8.5 request flow and normalized MySQL 8 schema operations.",
      imageSrc: "/projects/exam-chart.webp",
    },
    {
      id: "exam-ui",
      label: "Proctor Guard",
      caption:
        "Server-synced countdown integrity, tab-switch flags, and automated policy enforcement.",
      imageSrc: "/projects/exam-ui.webp",
    },
  ],
  interactiveKind: "pipeline",
  pipelineStages: [
    {
      stage: "01 · RBAC Middleware",
      headline: "Four-Role Policy Isolation",
      detail:
        "Strictly separates Admin, Instructor, Proctor, and Student routes with Laravel authorization gates.",
      sampleOutput:
        "AUTH_GUARD: role=PROCTOR · permissions=[monitor_live, flag_event, lock_session]",
    },
    {
      stage: "02 · Proctor Guard",
      headline: "Tab-Switch & Timer Integrity",
      detail:
        "Monitors exam durations server-side and records focus-loss events to MySQL in real time.",
      sampleOutput:
        '{ "exam_id": 42, "student": "S-109", "tab_switches": 1, "remaining": "28:14" }',
    },
    {
      stage: "03 · Cloud Ops",
      headline: "Cloud Deployment & Live Demo",
      detail:
        "Automated migrations, environment config, and live web demo hosted on Vercel.",
      sampleOutput:
        "DEPLOY_STATUS: healthy · PHP 8.5 · MySQL 8 schema synced",
    },
  ],
  liveUrl: "https://online-examination-test.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/Online-examination-test",
};
