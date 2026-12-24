import type { AchievementItem } from "./types";

export const PROFILE = {
  fullName: "You Phatyuth",
  firstName: "YOU",
  lastName: "PHATYUTH",
  shortName: "PHATYUTH",
  role: "Data Science Student",
  degree: "Data Science, Year 3 (Morning Track)",
  location: "Phnom Penh, Cambodia",
  availability:
    "Open to Entry-Level Data Analyst, ML Engineering & Afternoon/Evening Roles in Phnom Penh",
  githubUrl: "https://github.com/Yuth-rupp",
  githubHandle: "github.com/Yuth-rupp",
  email: "phatyuthyou9@gmail.com",
  cvUrl: "/cv.pdf",
  linkedinUrl:
    "https://linkedin.com/in/%E1%9E%99%E1%9E%BC-%E1%9E%95%E1%9E%B6%E1%9E%8F%E1%9F%8B%E1%9E%99%E1%9E%BB%E1%9E%91%E1%9F%92%E1%9E%92-6b7890352/",
} as const;

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "world-vocational-2026",
    eyebrow: "DEC 2026 · CERTIFICATION",
    title: "2026 World Vocational College Skill",
    detail: "Competition Recognition & Certification",
    year: "2026",
  },
  {
    id: "ai-for-education-2025",
    eyebrow: "CADT · UNESCO · AWS",
    title: "AI for Education Competition",
    detail: "Cambodia Academy of Digital Technology · AI & Teachable Machine",
    year: "2025",
  },
  {
    id: "open-data-ai-hackathon",
    eyebrow: "TEAM CHOMNUN · HACKATHON",
    title: "Open Data × AI Venture Hackathon 1.0",
    detail: "Environment & Natural Resources Track",
    year: "2026",
  },
  {
    id: "silver-shield-comp",
    eyebrow: "GROUP 15 · FLUTTER AI",
    title: "SilverShield AI Student Competition",
    detail: "Elderly Anti-Fraud Flutter AI Prototype",
    year: "2026",
  },
];
