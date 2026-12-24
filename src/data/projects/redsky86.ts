import type { Project } from "./types";

export const redsky86Project: Project = {
  id: "redsky-86",
  name: "Red Sky 86 F1 — Crop Yield ML",
  displayTitle: "RED SKY 86 F1",
  subtitle: "Agronomic Crop Yield Projection & Cashflow Modeling Pipeline",
  track: "Data Science & ML",
  category: "Machine Learning",
  monoMeta: "MACHINE LEARNING · 2026",
  year: "2026",
  badge: "R² 0.8914 · PYTEST 9/9",
  summary:
    "Crop yield projection and cashflow modeling pipeline achieving Ridge R² 0.8914 (RMSE 3.7583) with automated Pytest validation, FastAPI inference, and Streamlit analytics.",
  problem:
    "Commercial growers need accurate pre-harvest yield forecasts and financial cashflow visibility per planting block instead of guesswork.",
  architecture:
    "Trained and benchmarked Ridge, Linear Regression, Random Forest, Gradient Boosting, and XGBoost models served through a FastAPI backend to an interactive Streamlit dashboard verified by 9 automated Pytest checks.",
  highlights: [
    "Benchmarked 5 regression families on real agronomic growth features, selecting regularized Ridge Regression at R² 0.8914 and 3.7583 kg RMSE.",
    "Decoupled FastAPI prediction microservice translating predicted harvest mass into block-level gross revenue and net cashflow.",
    "Verified end-to-end inference contracts and edge cases with a 9/9 passing automated Pytest suite.",
  ],
  metrics: [
    { label: "Best Model (Ridge)", value: "R² 0.8914" },
    { label: "Test RMSE", value: "3.7583 kg" },
    { label: "Test Suite", value: "9 / 9 Pytest Pass" },
    { label: "Stack", value: "FastAPI + Streamlit" },
  ],
  techStack: [
    "Python",
    "Scikit-learn",
    "XGBoost",
    "Ridge",
    "FastAPI",
    "Streamlit",
    "Pytest",
  ],
  cover: {
    kicker: "RIDGE R² 0.8914 · ML",
    headline: ["RED SKY", "86 F1 ML"],
    stat: "RMSE 3.7583 kg · 9/9 Pytest Pass",
    accent: "#34D399",
    bgGradient:
      "radial-gradient(circle at 20% 30%, rgba(16,185,129,0.24), transparent 55%), linear-gradient(135deg, #061310 0%, #0D1D19 56%, #091216 100%)",
    device: "browser",
    coverVisualId: "redsky-main",
    coverImageSrc: "/projects/redsky-main.webp",
  },
  views: [
    {
      id: "redsky-main",
      label: "Regression Fit",
      caption:
        "Actual vs. predicted harvest yield across Category A and B blocks with ±1 RMSE confidence ribbon.",
      imageSrc: "/projects/redsky-main.webp",
    },
    {
      id: "redsky-bench",
      label: "5-Model Benchmark",
      caption:
        "Holdout R² comparison across Ridge, Linear Regression, Gradient Boosting, and XGBoost.",
      imageSrc: "/projects/redsky-bench.webp",
    },
    {
      id: "redsky-api",
      label: "FastAPI Cashflow",
      caption:
        "Low-latency prediction endpoint calculating per-block harvest yield and net cashflow.",
      imageSrc: "/projects/redsky-api.webp",
    },
  ],
  interactiveKind: "redsky",
  liveUrl: "https://redsky-field-project.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/Redsky-Field-Project",
};


