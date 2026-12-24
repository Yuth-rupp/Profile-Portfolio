import { ChromeBar, GridOverlay } from "./VisualChrome";

const BEIJING_STATIONS = [
  { name: "Aotizhongxin", band: "Moderate", color: "#FACC15" },
  { name: "Changping", band: "Clear", color: "#34D399" },
  { name: "Dingling", band: "Clear", color: "#34D399" },
  { name: "Dongsi", band: "Haze Watch", color: "#FB923C" },
  { name: "Guanyuan", band: "Moderate", color: "#FACC15" },
  { name: "Gucheng", band: "Haze Watch", color: "#FB923C" },
  { name: "Huairou", band: "Clear", color: "#34D399" },
  { name: "Nongzhanguan", band: "Elevated", color: "#F87171" },
  { name: "Shunyi", band: "Moderate", color: "#FACC15" },
  { name: "Tiantan", band: "Moderate", color: "#FACC15" },
  { name: "Wanliu", band: "Haze Watch", color: "#FB923C" },
  { name: "Wanshouxigong", band: "Elevated", color: "#F87171" },
] as const;

/**
 * TAB 1: Haze Explorer & Stations (12-station AQI overview + historical replay preview, labeled Demo)
 */
export function BeijingMain() {
  return (
    <div className="w-full h-full flex flex-col bg-[#081526] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="beijing-air-quality · OVERVIEW & STATIONS"
        tag="12 STATIONS · DEMO"
        tagColor="#38BDF8"
      />

      <div className="relative flex-1 min-h-0 p-3 sm:p-4 flex flex-col justify-start gap-3 overflow-hidden">
        {/* Atmospheric Banner + Historical Replay Bar */}
        <div
          className="rounded-xl border border-sky-300/20 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(14,44,77,0.92) 0%, rgba(30,78,125,0.78) 60%, rgba(56,120,168,0.5) 100%)",
          }}
        >
          <div className="min-w-0">
            <span className="block font-mono text-[9px] uppercase tracking-widest text-sky-200/85">
              See Through Beijing Haze · Demo View
            </span>
            <p className="text-xs sm:text-sm font-bold text-white truncate">
              12-Station Multi-Site Monitoring &amp; Historical Replay
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2 py-0.5 rounded-md bg-slate-950/60 border border-white/15 font-mono text-[9px] text-sky-200">
              STL + Seasonal View
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/35 font-mono text-[9px] font-semibold text-emerald-200">
              REPLAY READY
            </span>
          </div>
        </div>

        {/* 12-Station Qualitative Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-2 sm:grid-cols-4 gap-2 content-start">
          {BEIJING_STATIONS.map((st) => (
            <div
              key={st.name}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 flex flex-col justify-between gap-1 min-w-0"
            >
              <div className="flex items-center justify-between gap-1.5 min-w-0">
                <span className="text-[10.5px] sm:text-[11px] font-semibold text-white truncate">
                  {st.name}
                </span>
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: st.color }}
                />
              </div>
              <span
                className="font-mono text-[9px] font-medium truncate"
                style={{ color: st.color }}
              >
                {st.band}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Docked Historical Replay Scrubber */}
        <div className="rounded-lg border border-white/10 bg-[#050e1a] px-3 py-2 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[9px] font-bold uppercase text-sky-300 shrink-0">
              REPLAY
            </span>
            <span className="text-[10px] text-white/75 truncate">
              Winter Inversion Episode · Multi-Station Trajectory
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 w-36 shrink-0">
            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="w-2/3 h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-300" />
            </div>
            <span className="font-mono text-[8.5px] text-white/60">DEMO</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * TAB 2: RF vs. LSTM Analysis (model comparison, feature importance & horizon decay layout, labeled Demo)
 */
export function BeijingModels({ uid }: { uid: string }) {
  const drivers = [
    { label: "Lagged PM2.5", tier: "Primary", width: 92, color: "#38BDF8" },
    { label: "Dew Point & Temp", tier: "High", width: 76, color: "#60A5FA" },
    { label: "Wind Speed & Dir", tier: "High", width: 70, color: "#818CF8" },
    { label: "Barometric Press.", tier: "Moderate", width: 54, color: "#34D399" },
    { label: "Season & Hour", tier: "Context", width: 44, color: "#FACC15" },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#081322] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="Beijing_Air_Quality_Prediction_RF_vs_LSTM.ipynb"
        tag="18 PLOTS · DEMO"
        tagColor="#60A5FA"
      />

      <div className="relative flex-1 min-h-0 p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch overflow-hidden">
        {/* Left: Qualitative Feature Importance & Model Comparison */}
        <div className="sm:col-span-7 flex flex-col justify-start gap-2.5 min-w-0">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-2.5 space-y-1">
              <span className="block font-mono text-[9px] font-bold text-sky-300 uppercase">
                Random Forest
              </span>
              <p className="text-[10.5px] text-white/85 leading-snug">
                Nonlinear meteorological splits &amp; interpretable feature attribution.
              </p>
            </div>
            <div className="rounded-xl border border-indigo-400/30 bg-indigo-500/10 p-2.5 space-y-1">
              <span className="block font-mono text-[9px] font-bold text-indigo-300 uppercase">
                Keras LSTM
              </span>
              <p className="text-[10.5px] text-white/85 leading-snug">
                Sequential temporal memory across multi-hour haze persistence.
              </p>
            </div>
          </div>

          <div className="flex-1 min-h-0 rounded-xl border border-white/10 bg-white/[0.03] p-3 flex flex-col justify-start gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-white/80">
                Qualitative Driver Importance
              </span>
              <span className="font-mono text-[8.5px] text-sky-300">
                DEMO PREVIEW
              </span>
            </div>
            <div className="space-y-2">
              {drivers.map((d) => (
                <div key={d.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-white/90 font-medium">{d.label}</span>
                    <span className="font-mono text-[9px] text-white/60">
                      {d.tier}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${d.width}%`, backgroundColor: d.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Horizon-Decay & Regime-Error Schematic */}
        <div className="sm:col-span-5 flex flex-col justify-start gap-2.5 min-w-0">
          <div className="flex-1 min-h-0 rounded-xl border border-white/10 bg-[#050d18] p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/80">
                Horizon Decay Profile
              </span>
              <span className="font-mono text-[8.5px] text-amber-300">
                SCHEMATIC
              </span>
            </div>

            <svg
              viewBox="0 0 220 115"
              className="w-full flex-1 my-1"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={`${uid}-decay`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[25, 55, 85].map((y) => (
                <line
                  key={y}
                  x1="10"
                  y1={y}
                  x2="210"
                  y2={y}
                  stroke="#ffffff"
                  strokeOpacity="0.08"
                  strokeDasharray="3 3"
                />
              ))}
              {/* Schematic uncertainty growth curves across forecast horizons */}
              <path
                d="M 14 96 C 62 88, 120 66, 206 34 L 206 106 L 14 106 Z"
                fill={`url(#${uid}-decay)`}
              />
              <path
                d="M 14 96 C 62 88, 120 66, 206 34"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.4"
              />
              <path
                d="M 14 92 C 66 80, 126 52, 206 24"
                fill="none"
                stroke="#A78BFA"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            </svg>

            <div className="flex items-center justify-between text-[8.5px] font-mono text-white/60">
              <span>Near-Term</span>
              <span>Mid-Horizon</span>
              <span>Extended</span>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 space-y-1 shrink-0">
            <span className="block font-mono text-[9px] font-semibold uppercase text-emerald-300">
              Diagnostic Suite · 18 Plots
            </span>
            <p className="text-[10px] text-white/75 leading-snug">
              STL decomposition, residuals, LSTM learning curves, regime error &amp; AQI confusion matrices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * TAB 3: Scenario & Batch Predict (scenario inputs, CSV batch upload & factor attribution view, labeled Demo)
 */
export function BeijingPredict() {
  const inputs = [
    { label: "Station", value: "Dongsi (Urban Core)" },
    { label: "Season", value: "Winter Episode" },
    { label: "Wind Regime", value: "Low Calm Drift" },
    { label: "Model Engine", value: "RF + LSTM Compare" },
  ];

  const factors = [
    { label: "Prior PM2.5 Persistence", impact: "Upward Driver", color: "#F87171", pct: 84 },
    { label: "Low Wind Dispersion", impact: "Upward Driver", color: "#FB923C", pct: 68 },
    { label: "Dew Point / Inversion", impact: "Moderate Driver", color: "#FACC15", pct: 52 },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#081524] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="predict.tsx · SCENARIO & BATCH CSV FORECAST"
        tag="LOCAL FALLBACK · DEMO"
        tagColor="#34D399"
      />

      <div className="relative flex-1 min-h-0 p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch overflow-hidden">
        {/* Left: Single Scenario Controls + CSV Upload */}
        <div className="sm:col-span-6 flex flex-col justify-start gap-2.5 min-w-0">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] font-semibold uppercase text-sky-300">
                Single-Scenario Inputs
              </span>
              <span className="font-mono text-[8.5px] text-white/55">DEMO</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {inputs.map((inp) => (
                <div
                  key={inp.label}
                  className="rounded-lg border border-white/10 bg-[#050d18] px-2.5 py-1.5 min-w-0"
                >
                  <span className="block font-mono text-[8px] text-white/50 uppercase">
                    {inp.label}
                  </span>
                  <span className="block text-[10px] font-semibold text-white truncate">
                    {inp.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-0 rounded-xl border border-dashed border-sky-400/35 bg-sky-500/[0.06] p-3 flex flex-col justify-center gap-1">
            <span className="font-mono text-[9.5px] font-bold uppercase text-sky-200">
              Batch CSV Upload
            </span>
            <p className="text-[10.5px] text-white/75 leading-snug">
              Drop multi-row station CSV files for automated schema validation,
              row-level AQI classification, and factor attribution export.
            </p>
          </div>
        </div>

        {/* Right: Factor Attribution & Reliability Guards */}
        <div className="sm:col-span-6 flex flex-col justify-start gap-2.5 min-w-0">
          <div className="flex-1 min-h-0 rounded-xl border border-white/10 bg-[#050e1a] p-3 flex flex-col justify-start gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] font-semibold uppercase text-amber-200">
                Factor Attribution
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-400/15 border border-amber-300/30 font-mono text-[8.5px] text-amber-200">
                Elevated Haze Risk
              </span>
            </div>

            <div className="space-y-2.5">
              {factors.map((f) => (
                <div key={f.label} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="text-white/90 font-medium truncate">
                      {f.label}
                    </span>
                    <span
                      className="font-mono text-[8.5px] shrink-0"
                      style={{ color: f.color }}
                    >
                      {f.impact}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${f.pct}%`, backgroundColor: f.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.08] px-3 py-2 flex items-center justify-between gap-2 shrink-0">
            <span className="font-mono text-[9px] text-emerald-200 truncate">
              CI Suites: api · aqi · replay · validation
            </span>
            <span className="font-mono text-[8.5px] font-semibold text-white/80 shrink-0">
              Gemini Drawer
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
