import type { Project } from "./types";

export const floodpulseAiProject: Project = {
  id: "floodpulse-ai",
  name: "FloodPulse AI",
  displayTitle: "FLOODPULSE AI",
  subtitle: "Multi-Sensor Hydrological Risk Simulation & Bilingual Alert System",
  track: "Full-Stack & AI",
  category: "Simulation & AI",
  monoMeta: "SIMULATION & AI · 2026",
  year: "2026",
  badge: "LIVE ON VERCEL",
  summary:
    "Full-stack flood risk simulation and decision analytics system combining Open-Meteo river discharge modeling, FastAPI, Next.js, and automated bilingual Telegram alerts.",
  problem:
    "Rapid monsoon shifts require automated multi-source anomaly scoring and instant Khmer/English alerts rather than slow manual monitoring.",
  architecture:
    "FastAPI Python risk engine ingests Open-Meteo, ECMWF GloFAS discharge, and station telemetry into SQLite (floodpulse.db), powering a live Next.js dashboard on Vercel and an automated Telegram alert bot.",
  highlights: [
    "Real-time fusion of Open-Meteo rainfall forecasts, ECMWF GloFAS river discharge, and station gauge baselines into a 0–100 composite risk index.",
    "Automated bilingual (English & Khmer) Telegram alerting pipeline triggered by station threshold breaches.",
    "SQLite telemetry logging paired with a responsive Next.js geospatial risk explorer deployed on Vercel.",
  ],
  metrics: [
    { label: "Live App", value: "Vercel Deployed" },
    { label: "Weather & Flood", value: "Open-Meteo + GloFAS" },
    { label: "Alert Bot", value: "Bilingual Telegram" },
    { label: "Risk Engine", value: "FastAPI + SQLite" },
  ],
  techStack: [
    "Python",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "SQLite",
    "Open-Meteo",
    "Telegram API",
  ],
  cover: {
    kicker: "TONLE SAP BASIN · LIVE",
    headline: ["FLOOD", "PULSE AI"],
    stat: "Open-Meteo · GloFAS · Telegram Bot",
    accent: "#FB923C",
    bgGradient:
      "radial-gradient(circle at 22% 76%, rgba(234,88,12,0.28), transparent 55%), linear-gradient(135deg, #090B14 0%, #151020 55%, #1F120C 100%)",
    device: "browser",
    coverVisualId: "floodpulse-main",
    coverImageSrc: "/projects/floodpulse-main.webp",
  },
  views: [
    {
      id: "floodpulse-main",
      label: "Basin Risk Map",
      caption:
        "Composite hydrological risk surface across Battambang, Phnom Penh, Kandal, and Kampong Cham.",
      imageSrc: "/projects/floodpulse-main.webp",
    },
    {
      id: "floodpulse-chart",
      label: "72h Discharge",
      caption:
        "Short-range rainfall and river gauge discharge projection against critical 8.0m thresholds.",
      imageSrc: "/projects/floodpulse-chart.webp",
    },
    {
      id: "floodpulse-bot",
      label: "Bilingual Bot",
      caption:
        "Automated English and Khmer flood alert dispatch logged directly to SQLite.",
      imageSrc: "/projects/floodpulse-bot.webp",
    },
  ],
  interactiveKind: "floodpulse",
  liveUrl: "https://floodpulse-ai.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/hackathon-project",
};
