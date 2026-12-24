import type { Project } from "./types";

export const silverShieldProject: Project = {
  id: "silver-shield",
  name: "SilverShield AI",
  displayTitle: "SILVERSHIELD AI",
  subtitle: "Elderly Anti-Fraud Assistant & Flutter AI Mobile Prototype",
  track: "Full-Stack & AI",
  category: "Mobile & AI",
  monoMeta: "MOBILE & AI · 2026",
  year: "2026",
  badge: "STUDENT COMPETITION",
  summary:
    "Elderly anti-fraud assistant concept and Flutter mobile prototype protecting senior citizens from phone, SMS, and OTP phishing scams with one-tap family guardian escalation.",
  problem:
    "Older adults face rapidly escalating scam calls and OTP phishing while mainstream security tools remain confusing and inaccessible.",
  architecture:
    "Combines real-time urgency & impersonation signal scoring with high-contrast, zero-jargon Flutter warning screens and one-tap family guardian escalation.",
  highlights: [
    "Multi-channel fraud scoring model weighting artificial urgency, bank OTP requests, wire transfer pressure, and phishing redirects.",
    "High-contrast, zero-jargon Flutter intervention UI designed specifically for elderly legibility and cognitive calm under stress.",
    "One-tap family guardian verification workflow preventing unauthorized transfers before funds leave the account.",
  ],
  metrics: [
    { label: "Target Users", value: "Elderly Protection" },
    { label: "Platform", value: "Flutter AI Prototype" },
    { label: "Competition", value: "Group 15 Innovation" },
    { label: "Core Focus", value: "Trust & Senior UX" },
  ],
  techStack: ["Flutter", "Dart", "Applied AI", "Risk Scoring", "Accessible UX"],
  cover: {
    kicker: "FLUTTER · ANTI-FRAUD AI",
    headline: ["SILVERSHIELD", "AI"],
    stat: "OTP Scam Guard · Senior-First UX",
    accent: "#F472B6",
    bgGradient:
      "radial-gradient(circle at 24% 30%, rgba(244,114,182,0.24), transparent 55%), linear-gradient(135deg, #120914 0%, #1C0F1F 55%, #110C18 100%)",
    device: "mobile",
    coverVisualId: "shield-main",
    coverImageSrc: "/projects/shield-main.webp",
  },
  views: [
    {
      id: "shield-main",
      label: "Defense Architecture",
      caption:
        "Four-pillar anti-fraud pipeline spanning voice phishing, SMS OTP screening, senior UX, and family escalation.",
      imageSrc: "/projects/shield-main.webp",
    },
    {
      id: "shield-chart",
      label: "Signal Weights",
      caption:
        "Relative risk weights assigned to OTP solicitation, transfer urgency, and impersonation URLs.",
      imageSrc: "/projects/shield-chart.webp",
    },
    {
      id: "shield-ui",
      label: "Senior Guard UI",
      caption:
        "High-contrast call intervention card with plain-language warning and one-tap guardian call.",
      imageSrc: "/projects/shield-ui.webp",
    },
  ],
  interactiveKind: "pipeline",
  pipelineStages: [
    {
      stage: "01 · Signal Capture",
      headline: "SMS, Call & Link Screening",
      detail:
        "Detects artificial urgency, impersonated bank OTP requests, and suspicious redirect domains in real time.",
      sampleOutput:
        '{ "channel": "SMS", "urgency_score": 0.91, "impersonation": "BANK_OTP" }',
    },
    {
      stage: "02 · Risk Classification",
      headline: "Zero-Jargon Senior Warning",
      detail:
        "Translates ML scam probabilities into unmistakable high-contrast prompts designed for elderly readability.",
      sampleOutput:
        '{ "verdict": "HIGH_RISK_SCAM", "severity": "HIGH", "action": "BLOCK_AND_WARN" }',
    },
    {
      stage: "03 · Family Escalation",
      headline: "One-Tap Guardian Alert",
      detail:
        "Alerts trusted family members immediately so no money leaves the account without confirmation.",
      sampleOutput:
        "[GUARDIAN ALERT] Potential OTP phishing blocked · 1-tap verification dispatched",
    },
  ],
  liveUrl: "https://silvershield-9275.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/silvershield_9275",
};
