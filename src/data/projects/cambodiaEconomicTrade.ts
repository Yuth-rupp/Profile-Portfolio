import type { Project } from "./types";

export const cambodiaEconomicTradeProject: Project = {
  id: "cambodia-economic-trade",
  name: "Cambodia Trade Analytics",
  displayTitle: "CAMBODIA TRADE ANALYTICS",
  subtitle: "2024 Provincial Enterprises & 2021–2025 International Trade Suite",
  track: "Data Science & ML",
  category: "Data Science",
  monoMeta: "DATA SCIENCE · 2026",
  year: "2026",
  badge: "LIVE ON VERCEL",
  summary:
    "Interactive economic dashboard analyzing 2024 provincial enterprises & markets alongside 2021–2025 international trade flows with deterministic data validation audits.",
  problem:
    "Official economic and customs CSV tables contain trailing blank rows, decimal-formatted integer strings, mixed Final/Provisional releases, and rounding discrepancies that hinder clean executive reporting.",
  architecture:
    "React + TypeScript + Recharts Vite suite powered by a deterministic PapaParse CSV cleaning engine (csvCleaner.ts) feeding Executive Overview, International Trade, Provincial Breakdown, and Data Quality Audit views.",
  highlights: [
    "Deterministic client-side CSV sanitizer stripping trailing null records, normalizing numeric strings, and surfacing schema mismatches.",
    "Four modular views covering Executive KPIs, 1,260 monthly GDCE trade records (2021–2025), and all 25 Cambodian provinces.",
    "Explicit Final vs. Provisional release provenance badges and automated rounding reconciliation audit logs.",
  ],
  metrics: [
    { label: "Provincial Data", value: "25 Provinces (2024)" },
    { label: "Trade Records", value: "1,260 Monthly Rows" },
    { label: "Data Pipeline", value: "Client CSV Cleaner" },
    { label: "Audit Suite", value: "4 Modular Views" },
  ],
  techStack: [
    "React",
    "TypeScript",
    "Vite",
    "Recharts",
    "PapaParse",
    "Tailwind CSS",
    "Data Audit",
  ],
  cover: {
    kicker: "GDCE + DATAEF · 2024",
    headline: ["CAMBODIA", "TRADE DATA"],
    stat: "25 Provinces · 1,260 Trade Rows",
    accent: "#38BDF8",
    bgGradient:
      "radial-gradient(circle at 20% 25%, rgba(56,189,248,0.24), transparent 55%), linear-gradient(135deg, #07101E 0%, #0D1B2E 58%, #0C1524 100%)",
    device: "browser",
    coverVisualId: "cambodia-main",
    coverImageSrc: "/projects/cambodia-main.webp",
  },
  views: [
    {
      id: "cambodia-main",
      label: "Trade Overview",
      caption:
        "2021–2025 Cambodia export and import flows with Final vs. Provisional version tracking.",
      imageSrc: "/projects/cambodia-main.webp",
    },
    {
      id: "cambodia-chart",
      label: "Provincial Share",
      caption:
        "Enterprise and market concentration across 25 Cambodian provinces from DataEF 2024.",
      imageSrc: "/projects/cambodia-chart.webp",
    },
    {
      id: "cambodia-ui",
      label: "Data Quality Audit",
      caption:
        "Automated CSV schema verification, blank-row stripping, and rounding reconciliation checks.",
      imageSrc: "/projects/cambodia-ui.webp",
    },
  ],
  interactiveKind: "cambodia",
  liveUrl: "https://cambodia-economic-analysis.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/Cambodia_Economic_Analysis",
};
