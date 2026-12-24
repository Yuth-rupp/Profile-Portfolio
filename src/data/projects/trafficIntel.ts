import type { Project } from "./types";

export const trafficIntelProject: Project = {
  id: "traffic-intel",
  name: "PP Traffic Intelligence",
  displayTitle: "PP TRAFFIC INTELLIGENCE",
  subtitle: "Urban Corridor Congestion Explorer & Next.js 15 Analytics",
  track: "Data Science & ML",
  category: "Web Analytics",
  monoMeta: "WEB ANALYTICS · 2026",
  year: "2026",
  badge: "SMART MOBILITY",
  summary:
    "Urban traffic intelligence and corridor analytics platform built with Next.js 15 and Tailwind CSS, pairing arterial congestion telemetry with ANN research.",
  problem:
    "Commuters and city analysts lack a unified visual view of peak-hour corridor bottlenecks across central Phnom Penh.",
  architecture:
    "Built in Next.js 15 and Tailwind CSS with structured corridor status telemetry designed to connect with feed-forward ANN congestion detection models.",
  highlights: [
    "Graph-mapped arterial network covering Monivong, Russian Blvd, Norodom, Mao Tse Toung, and Riverside bottlenecks.",
    "Feed-forward Artificial Neural Network research estimating 30-minute spillback severity during 08:00 and 17:30 peaks.",
    "Responsive Next.js 15 + TypeScript dashboard rendering corridor speeds and congestion indices at 60fps.",
  ],
  metrics: [
    { label: "Domain", value: "Urban Mobility" },
    { label: "ML Research", value: "ANN Detection" },
    { label: "Frontend", value: "Next.js 15 + Tailwind" },
    { label: "Coverage", value: "9 Arterial Nodes" },
  ],
  techStack: [
    "Next.js 15",
    "TypeScript",
    "Tailwind CSS",
    "ANN Modeling",
    "Urban Data",
  ],
  cover: {
    kicker: "NEXT.JS 15 · ANN MODELING",
    headline: ["PP TRAFFIC", "INTELLIGENCE"],
    stat: "9 Corridors · 30m Spillback Index",
    accent: "#38BDF8",
    bgGradient:
      "radial-gradient(circle at 22% 72%, rgba(56,189,248,0.22), transparent 52%), linear-gradient(135deg, #070B16 0%, #0E1729 56%, #13111E 100%)",
    device: "browser",
    coverVisualId: "traffic-main",
    coverImageSrc: "/projects/traffic-main.webp",
  },
  views: [
    {
      id: "traffic-main",
      label: "Corridor Graph",
      caption:
        "Weighted Phnom Penh arterial graph highlighting peak-hour congestion hotspots.",
      imageSrc: "/projects/traffic-main.webp",
    },
    {
      id: "traffic-chart",
      label: "24h Peak Curve",
      caption:
        "Diurnal congestion curve modeled by the ANN layer showing morning and evening spikes.",
      imageSrc: "/projects/traffic-chart.webp",
    },
    {
      id: "traffic-ui",
      label: "Live Corridor Board",
      caption:
        "Arterial speed and flow status cards built for quick commuter and analyst scanning.",
      imageSrc: "/projects/traffic-ui.webp",
    },
  ],
  interactiveKind: "pipeline",
  pipelineStages: [
    {
      stage: "01 · Corridor Ingestion",
      headline: "Arterial Density Sampling",
      detail:
        "Tracks corridor speeds and peak-hour bottlenecks along Monivong, Russian Blvd, and Norodom.",
      sampleOutput:
        '{ "corridor": "Monivong Blvd", "avg_speed_kmh": 14.2, "status": "HEAVY" }',
    },
    {
      stage: "02 · ANN Inference",
      headline: "30-Minute Congestion Forecast",
      detail:
        "Neural scoring layer estimates spillback severity across adjacent Phnom Penh intersections.",
      sampleOutput:
        '{ "congestion_index": 0.84, "eta_delay_min": "+19m", "trend": "RISING" }',
    },
    {
      stage: "03 · Dashboard UI",
      headline: "Responsive Corridor Explorer",
      detail:
        "Renders real-time corridor cards and bottleneck indicators in a sleek Next.js interface.",
      sampleOutput:
        "UI_READY: 9 arterial nodes · 10 weighted corridors · 60fps mobile/desktop",
    },
  ],
  liveUrl: "https://website-traffic-liard.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/Website-Traffic",
};
