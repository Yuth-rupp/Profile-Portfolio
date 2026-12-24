import {
  CoverCanvas,
  CoverTypography,
  DemoBadge,
  LaptopFrame,
} from "./DeviceFrames";

function WindHazeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M3 12.5h15.5a2.5 2.5 0 1 1-2.5 2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M5 17h7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

/**
 * COVER: Beijing Air Quality — 12-Station PM2.5 Forecasting (RF vs. LSTM)
 * Deep Atmospheric Slate-Blue gradient with front-facing sleek laptop showcasing
 * "See Through Beijing Haze", minimalist SVG Beijing skyline silhouette, and glass AQI demo card.
 */
export function BeijingCover() {
  return (
    <CoverCanvas
      ariaLabel="Beijing Air Quality 12-Station PM2.5 Forecasting (RF vs. LSTM) web platform showcase"
      background="linear-gradient(135deg, #0d2744 0%, #173d66 52%, #255382 100%)"
      glow="radial-gradient(circle at 68% 44%, rgba(125, 211, 252, 0.24), transparent 56%)"
    >
      {/* Left Typography Column */}
      <div className="absolute left-[36px] top-[98px] w-[258px] z-20">
        <CoverTypography
          icon={<WindHazeIcon />}
          title="Beijing Air Quality"
          subtitle="12-Station PM2.5 Forecasting (RF vs. LSTM)"
          tags={["Python", "LSTM", "React"]}
          tagClassName="bg-sky-300/12 border-sky-200/25 text-sky-100"
        />
      </div>

      {/* Right Area: Front-Facing Sleek Laptop Frame */}
      <div className="absolute left-[316px] top-[66px] w-[458px] z-10">
        <LaptopFrame screenHeight={340} darkScreen>
          <div
            className="relative w-full h-full flex flex-col overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, #0e2c4d 0%, #1d4e7d 36%, #4d81ae 68%, #9cbdd6 90%, #d3e1eb 100%)",
            }}
          >
            {/* Atmospheric haze soft light bloom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 78% 22%, rgba(255,244,214,0.28), transparent 44%), radial-gradient(circle at 22% 56%, rgba(186,230,253,0.18), transparent 52%)",
              }}
            />

            {/* Top Minimal Navigation Bar */}
            <div className="relative z-20 flex items-center justify-between px-4 py-2.5 border-b border-white/15 bg-slate-950/25 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.85)]" />
                <span className="text-[9.5px] font-bold tracking-wide text-white">
                  BEIJING AQI
                </span>
              </div>
              <div className="flex items-center gap-3 text-[8px] font-medium text-white/80">
                <span className="text-white font-semibold">Overview</span>
                <span>Dashboard</span>
                <span>Models</span>
                <span>Predict</span>
                <span>Stations</span>
              </div>
            </div>

            {/* Editorial Hero Copy */}
            <div className="relative z-20 px-5 pt-5 max-w-[285px]">
              <p className="text-[7.5px] font-mono font-semibold uppercase tracking-[0.16em] text-sky-100/90">
                12-Station Multi-Site Forecasting
              </p>
              <h4 className="mt-1.5 font-editorial font-extrabold text-[27px] leading-[1.03] tracking-[-0.03em] text-white drop-shadow-[0_2px_12px_rgba(10,25,47,0.45)]">
                See Through
                <br />
                Beijing Haze
              </h4>
              <p className="mt-2 text-[9px] leading-[1.45] text-white/85 max-w-[235px]">
                Random Forest vs. LSTM diagnostics, historical station replay,
                and batch CSV scenario forecasting.
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-[5px] bg-white text-slate-900 text-[8px] font-bold shadow-sm">
                  Explore Stations
                </span>
                <span className="px-2.5 py-1 rounded-[5px] bg-slate-950/35 border border-white/25 text-white text-[8px] font-semibold">
                  RF vs. LSTM
                </span>
              </div>
            </div>

            {/* Minimalist Layered SVG Beijing Skyline Silhouette */}
            <svg
              viewBox="0 0 460 150"
              className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[148px] z-10"
              preserveAspectRatio="none"
            >
              {/* Distant hazy mountain ridge */}
              <path
                d="M0 102 Q 65 74, 130 92 T 270 86 T 400 76 L 460 88 L 460 150 L 0 150 Z"
                fill="#1e4268"
                opacity="0.34"
              />
              {/* Midground haze mist layer */}
              <path
                d="M0 116 Q 110 98, 220 112 T 460 104 L 460 150 L 0 150 Z"
                fill="#143152"
                opacity="0.52"
              />
              {/* Foreground crisp Beijing architectural silhouette */}
              <path
                d="M 0 150 L 0 124 L 18 124 L 18 112 L 32 112 L 32 126 L 46 126 L 46 100 L 58 100 L 58 118 L 70 118
                   L 74 108 L 80 108 L 84 102 L 90 102 L 94 108 L 100 108 L 104 118
                   L 118 118 L 118 94 L 136 94 L 136 122 L 152 122
                   L 156 54 L 161 44 L 168 44 L 173 54 L 177 122
                   L 190 122 L 190 88 L 204 88 L 204 116 L 216 116
                   L 220 72 L 244 72 L 248 118 L 238 118 L 236 86 L 228 86 L 226 118 L 216 118
                   L 262 118 L 262 96 L 278 96 L 278 120 L 296 120
                   L 304 62 L 308 42 L 311 42 L 315 62 L 322 120
                   L 340 120 L 340 102 L 364 102 L 364 122 L 386 122 L 386 92 L 408 92 L 408 118 L 430 118 L 430 108 L 460 108 L 460 150 Z"
                fill="#0a1c33"
              />
              {/* Subtle illuminated skyline window dots */}
              <g fill="#7dd3fc" opacity="0.45">
                <rect x="162" y="58" width="2" height="2" />
                <rect x="166" y="66" width="2" height="2" />
                <rect x="162" y="76" width="2" height="2" />
                <rect x="224" y="78" width="2" height="2" />
                <rect x="238" y="78" width="2" height="2" />
                <rect x="308" y="68" width="2" height="2" />
                <rect x="394" y="99" width="2" height="2" />
              </g>
            </svg>

            {/* Bottom-Right Compact Dark Glass AQI Status Card */}
            <div className="absolute right-3.5 bottom-3.5 z-20 w-[184px] rounded-[11px] bg-slate-950/78 backdrop-blur-md border border-white/18 p-3 shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[8px] font-mono font-semibold uppercase tracking-wider text-sky-300">
                  AQI Monitor
                </span>
                <DemoBadge tone="dark" />
              </div>

              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-[12px] font-bold text-white tracking-tight">
                  12 Stations
                </span>
                <span className="text-[8.5px] font-semibold text-emerald-300">
                  Replay Ready
                </span>
              </div>

              {/* Qualitative AQI Band Indicator Bar */}
              <div className="mt-2 grid grid-cols-4 gap-1 items-end h-[8px]">
                <span className="cover-bar-grow h-[5px] rounded-full bg-emerald-400" />
                <span
                  className="cover-bar-grow h-[6px] rounded-full bg-amber-300"
                  style={{ animationDelay: "80ms" }}
                />
                <span
                  className="cover-bar-grow h-[7px] rounded-full bg-orange-400"
                  style={{ animationDelay: "160ms" }}
                />
                <span
                  className="cover-bar-grow h-[8px] rounded-full bg-rose-500/80"
                  style={{ animationDelay: "240ms" }}
                />
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[7.5px] font-mono text-white/75">
                <span>RF vs. LSTM</span>
                <span className="text-sky-200">CSV + Scenario</span>
              </div>
            </div>
          </div>
        </LaptopFrame>
      </div>
    </CoverCanvas>
  );
}
