import { ChromeBar, GridOverlay } from "./VisualChrome";

export function FloodPulseMain({ uid }: { uid: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#07090E] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 44% 50%, rgba(255,99,15,0.28), transparent 55%), radial-gradient(circle at 76% 32%, rgba(56,189,248,0.2), transparent 50%)",
        }}
      />
      <GridOverlay />
      <ChromeBar
        title="floodpulse-ai.vercel.app · TONLE SAP BASIN"
        tag="DEMO PREVIEW"
        tagColor="#FF8A4C"
      />

      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-between gap-2">
        <div className="relative flex-1 min-h-0 rounded-xl border border-white/10 bg-[#05070B]/70 overflow-hidden">
          <svg
            viewBox="0 0 600 320"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id={`${uid}-h1`} cx="38%" cy="54%" r="36%">
                <stop offset="0%" stopColor="#FFF08A" stopOpacity="0.95" />
                <stop offset="32%" stopColor="#FF630F" stopOpacity="0.78" />
                <stop offset="65%" stopColor="#B91C1C" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#07090E" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${uid}-h2`} cx="69%" cy="44%" r="30%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
                <stop offset="38%" stopColor="#EA580C" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#07090E" stopOpacity="0" />
              </radialGradient>
              <linearGradient
                id={`${uid}-river`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#0EA5E9" />
              </linearGradient>
            </defs>

            <ellipse cx="235" cy="172" rx="190" ry="122" fill={`url(#${uid}-h1)`} />
            <ellipse cx="415" cy="142" rx="150" ry="105" fill={`url(#${uid}-h2)`} />

            {[1, 2, 3, 4].map((ring) => (
              <ellipse
                key={ring}
                cx="235"
                cy="172"
                rx={38 * ring}
                ry={24 * ring}
                fill="none"
                stroke="#FDE68A"
                strokeOpacity={0.35 - ring * 0.06}
                strokeWidth="1"
              />
            ))}

            <path
              d="M 48 64 C 135 88, 178 135, 232 162 C 288 188, 355 152, 418 144 C 478 136, 526 172, 578 242"
              fill="none"
              stroke={`url(#${uid}-river)`}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 386 18 C 396 72, 412 108, 418 144 C 425 202, 404 252, 434 314"
              fill="none"
              stroke={`url(#${uid}-river)`}
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.9"
            />

            {[
              { x: 118, y: 112, name: "Battambang", val: "38 WATCH", col: "#FACC15" },
              { x: 256, y: 186, name: "Phnom Penh", val: "74 WARN", col: "#FF630F" },
              { x: 416, y: 138, name: "Kampong Cham", val: "82 CRIT", col: "#EF4444" },
            ].map((st) => (
              <g key={st.name}>
                <circle cx={st.x} cy={st.y} r="14" fill={st.col} fillOpacity="0.22" />
                <circle cx={st.x} cy={st.y} r="5.5" fill="#FFFFFF" stroke={st.col} strokeWidth="2.5" />
                <rect
                  x={st.x + 10}
                  y={st.y - 22}
                  width="118"
                  height="32"
                  rx="7"
                  fill="#0A0D14"
                  fillOpacity="0.9"
                  stroke={st.col}
                  strokeOpacity="0.65"
                  strokeWidth="1"
                />
                <text x={st.x + 18} y={st.y - 9} fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="monospace">
                  {st.name}
                </text>
                <text x={st.x + 18} y={st.y + 4} fill={st.col} fontSize="9" fontWeight="700" fontFamily="monospace">
                  {st.val}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-2 shrink-0">
          {[
            { k: "RISK INDEX", v: "82 / 100", c: "#FF8A4C" },
            { k: "RIVER GAUGE", v: "8.6m (+0.9)", c: "#38BDF8" },
            { k: "24H RAINFALL", v: "74 mm", c: "#4ADE80" },
          ].map((m) => (
            <div
              key={m.k}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5"
            >
              <span className="block font-mono text-[8px] sm:text-[9px] text-[#D7E2EA]/55">
                {m.k}
              </span>
              <span
                className="block font-mono text-xs sm:text-sm font-bold tabular-nums"
                style={{ color: m.c }}
              >
                {m.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FloodPulseChart({ uid }: { uid: string }) {
  const bars = [22, 28, 35, 42, 54, 68, 78, 86, 74, 61, 48, 39, 31, 24];
  return (
    <div className="w-full h-full flex flex-col bg-[#080B12] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="risk_engine.py · 72H DISCHARGE"
        tag="OPEN-METEO"
        tagColor="#38BDF8"
      />
      <div className="relative flex-1 min-h-0 p-2.5">
        <svg viewBox="0 0 360 175" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`${uid}-linefill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF630F" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FF630F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="12" y1="44" x2="348" y2="44" stroke="#EF4444" strokeDasharray="4 4" strokeOpacity="0.7" />
          <text x="16" y="38" fill="#F87171" fontSize="9" fontFamily="monospace" fontWeight="700">
            CRITICAL GAUGE THRESHOLD · 8.0m
          </text>
          {bars.map((h, i) => (
            <rect
              key={i}
              x={16 + i * 23.5}
              y={158 - h * 1.1}
              width="14"
              height={h * 1.1}
              rx="3"
              fill="#38BDF8"
              fillOpacity="0.35"
            />
          ))}
          <path
            d="M 22 132 C 75 124, 125 96, 178 52 C 228 24, 275 46, 336 74 L 336 160 L 22 160 Z"
            fill={`url(#${uid}-linefill)`}
          />
          <path
            d="M 22 132 C 75 124, 125 96, 178 52 C 228 24, 275 46, 336 74"
            fill="none"
            stroke="#FF630F"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function FloodPulseBot() {
  return (
    <div className="w-full h-full flex flex-col bg-[#0A0810] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="telegram_bot.py · BILINGUAL ALERT"
        tag="BOT ONLINE"
        tagColor="#4ADE80"
      />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-center">
        <div className="rounded-xl border border-[#FF630F]/45 bg-[#12131A]/90 p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
            <span className="text-[#FF8A4C] font-bold">CRITICAL FLOOD ALERT</span>
            <span className="text-[#4ADE80]">SQLite LOGGED</span>
          </div>
          <p className="text-white font-semibold text-sm leading-tight">
            Kampong Cham Basin · Risk 82 / 100
          </p>
          <div className="space-y-1 font-mono text-[10px] text-[#D7E2EA]/80">
            <p>&gt; EN: River gauge 8.6m (+0.9m) · Prepare high ground</p>
            <p>&gt; KH: កម្ពស់ទឹកទន្លេ 8.6m · ប្រុងប្រយ័ត្នទឹកជំនន់</p>
          </div>
        </div>
      </div>
    </div>
  );
}
