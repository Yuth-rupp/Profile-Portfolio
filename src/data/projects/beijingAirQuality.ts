import type { Project } from "./types";

export const beijingAirQualityProject: Project = {
  id: "beijing-air-quality",
  name: "Beijing Air Quality — 12-Station PM2.5 Forecasting",
  displayTitle: "BEIJING AIR QUALITY",
  subtitle: "12-Station Multi-Site PM2.5 Forecasting (RF vs. LSTM) & Interactive Analytics App",
  track: "Data Science & ML",
  category: "Data Science & ML",
  monoMeta: "DATA SCIENCE & ML · 2026",
  year: "2026",
  badge: "12 STATIONS · RF vs. LSTM",
  summary:
    "End-to-end 12-station Beijing multi-site PM2.5 forecasting workflow comparing Random Forest and LSTM models, paired with a full-stack interactive web application featuring scenario prediction, batch CSV attribution, historical station replay, and automated GitHub Actions CI.",
  problem:
    "Urban air-quality planning across a multi-station network like Beijing requires understanding both nonlinear meteorological interactions and temporal haze persistence across seasons, while translating raw notebook findings into an accessible tool for scenario testing and batch analysis.",
  role:
    "Designed and built the complete data science pipeline, model comparison notebook (`Beijing_Air_Quality_Prediction_RF_vs_LSTM.ipynb`), 18 diagnostic evaluation plots, full-stack React/TypeScript + Express web platform, Gemini assistant integration, and automated CI test suites.",
  solution:
    "Combined a reproducible Random Forest vs. LSTM modeling workflow with a 6-view interactive web platform (`Overview`, `Dashboard`, `Models`, `Predict`, `Stations`, `About`) that supports single-scenario forecasting, batch CSV upload with factor attribution, historical station replay, and horizon-decay plus regime-error inspection.",
  architecture:
    "Python (`TensorFlow/Keras` and `Scikit-learn`) training and diagnostic pipeline generating 18 evaluation plots (STL decomposition, seasonality, correlation, residuals, feature importance, LSTM learning curves, and AQI confusion matrices), served through a React + TypeScript + Vite frontend and Express API with rate-limiting, a Gemini assistant drawer, a client-side local fallback for Vercel reliability, and 4 automated test suites (`api`, `aqi`, `replay`, `validation`) in GitHub Actions CI.",
  results:
    "Delivered a unified 12-station analytical benchmark contrasting tree-based ensembles (Random Forest) against recurrent sequence models (LSTM) across seasonal regimes, forecast horizons, and AQI severity classes, alongside a resilient live web deployment verified by continuous automated testing. Exact numerical holdout metrics will be synced directly from `modelResults.json`.",
  limitations:
    "Multi-hour haze forecasting remains sensitive to abrupt synoptic wind shifts, sudden emission spikes outside historical regimes, and compounding uncertainty at longer forecast horizons; live inference also relies on validated client-side fallback logic whenever serverless cold starts or API rate limits occur.",
  whatILearned:
    "Shipping ML beyond notebooks requires equal attention to diagnostic rigor (residual structure, horizon decay, and regime errors) and production resilience—input validation, rate limiting, deterministic local fallbacks, and automated test suites for API, AQI mapping, replay logic, and validation.",
  highlights: [
    "Compared Random Forest and LSTM forecasting pipelines across 12 Beijing monitoring stations with 18 diagnostic plots covering STL decomposition, seasonality, correlation, residuals, feature importance, LSTM learning curves, and AQI confusion matrices.",
    "Engineered a 6-view full-stack web application (Overview, Dashboard, Models, Predict, Stations, About) supporting single-scenario prediction, batch CSV upload with factor attribution, historical station replay, and horizon-decay / regime-error analysis.",
    "Hardened deployment reliability with a client-side local fallback for Vercel, a rate-limited Express API + Gemini assistant drawer, and 4 automated test suites (api, aqi, replay, validation) running in GitHub Actions CI.",
  ],
  metrics: [
    { label: "Monitoring Network", value: "12 Beijing Stations" },
    { label: "Model Benchmark", value: "RF vs. LSTM" },
    { label: "Diagnostic Suite", value: "18 Evaluation Plots" },
    { label: "CI Test Coverage", value: "4 Automated Suites" },
  ],
  techStack: [
    "Python",
    "TensorFlow/Keras",
    "Scikit-learn",
    "React",
    "TypeScript",
    "Vite",
    "Express",
    "Gemini API",
    "GitHub Actions",
  ],
  cover: {
    kicker: "12-STATION PM2.5 · RF vs. LSTM",
    headline: ["BEIJING", "AIR QUALITY"],
    stat: "12 Stations · 18 Diagnostic Plots",
    accent: "#38BDF8",
    bgGradient:
      "radial-gradient(circle at 68% 45%, rgba(56,189,248,0.22), transparent 56%), linear-gradient(135deg, #0d2744 0%, #173d66 52%, #255382 100%)",
    device: "browser",
    coverVisualId: "beijing-main",
    coverImageSrc: "",
  },
  views: [
    {
      id: "beijing-main",
      label: "Haze Explorer & Stations",
      caption:
        "12-station Beijing AQI overview paired with historical station replay controls and atmospheric haze context.",
      imageSrc: "",
    },
    {
      id: "beijing-models",
      label: "RF vs. LSTM Analysis",
      caption:
        "Qualitative Random Forest vs. LSTM comparison covering feature importance drivers, horizon decay, and regime-error behavior.",
      imageSrc: "",
    },
    {
      id: "beijing-predict",
      label: "Scenario & Batch Predict",
      caption:
        "Single-scenario meteorological inputs, batch CSV upload workflow, factor attribution breakdown, and local fallback status.",
      imageSrc: "",
    },
  ],
  realScreenshots: [],
  interactiveKind: "pipeline",
  pipelineStages: [
    {
      stage: "01 · Multi-Station EDA",
      headline: "12-Station Diagnostics & Decomposition",
      detail:
        "Runs STL decomposition, seasonal profiling, and correlation audits across all 12 Beijing monitoring sites.",
      sampleOutput:
        "NOTEBOOK: Beijing_Air_Quality_Prediction_RF_vs_LSTM.ipynb · 18 plots generated",
    },
    {
      stage: "02 · Model Comparison",
      headline: "Random Forest vs. LSTM Evaluation",
      detail:
        "Benchmarks ensemble feature importance against LSTM learning curves, horizon decay, and AQI confusion matrices.",
      sampleOutput:
        "MODELS: RandomForest & Keras LSTM evaluated across seasonal regimes",
    },
    {
      stage: "03 · Full-Stack Delivery",
      headline: "Interactive App, Fallback & CI Suites",
      detail:
        "Serves scenario forecasting, CSV batch attribution, historical replay, and Gemini assistant verified by 4 CI test suites.",
      sampleOutput:
        "CI_CHECKS: api · aqi · replay · validation · Vercel local fallback ready",
    },
  ],
  liveUrl: "https://beijing-a-ir-quality.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/Beijing-AIr-Quality",
};
