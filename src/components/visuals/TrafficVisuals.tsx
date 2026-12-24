import { ChromeBar, GridOverlay } from "./VisualChrome";

export function TrafficMain() {
  const nodes: Record<string, [number, number]> = {
    "Wat Phnom": [125, 62],
    Monivong: [265, 130],
    "Russian Blvd": [88, 165],
    "Kampuchea Krom": [178, 120],
    Norodom: [412, 108],
    "Mao Tse Toung": [296, 224],
    Riverside: [486, 74],
    "Chbar Ampov": [492, 232],
  };
  const edges: [string, string, string][] = [
    ["Wat Phnom", "Monivong", "#EF4444"],
    ["Monivong", "Mao Tse Toung", "#EF4444"],
    ["Russian Blvd", "Kampuchea Krom", "#F97316"],
    ["Kampuchea Krom", "Monivong", "#F97316"],
    ["Monivong", "Norodom", "#FACC15"],
    ["Norodom", "Riverside", "#4ADE80"],
    ["Mao Tse Toung", "Chbar Ampov", "#F97316"],
    ["Norodom", "Chbar Ampov", "#FACC15"],
    ["Wat Phnom", "Riverside", "#38BDF8"],
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#060912] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="pp-traffic-intelligence · NEXT.JS + ANN" tag="MOBILITY AI" tagColor="#38BDF8" />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-between gap-2">
        <div className="relative flex-1 min-h-0 rounded-xl border border-sky-400/20 bg-[#050810]/80 overflow-hidden">
          <svg viewBox="0 0 580 280" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {edges.map(([a, b, col], idx) => {
              const [x1, y1] = nodes[a];
              const [x2, y2] = nodes[b];
              return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth="4" strokeOpacity="0.85" />;
            })}
            {Object.entries(nodes).map(([label, [x, y]]) => (
              <g key={label}>
                <circle cx={x} cy={y} r="5.5" fill="#0B0E17" stroke="#FFFFFF" strokeWidth="2.2" />
                <text x={x} y={y - 12} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-2 shrink-0">
          {[
            { k: "PEAK CORRIDOR", v: "Monivong", c: "#EF4444" },
            { k: "ANN INDEX", v: "0.84 HIGH", c: "#FF8A4C" },
            { k: "AVG DELAY", v: "+19 min", c: "#38BDF8" },
          ].map((m) => (
            <div key={m.k} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
              <span className="block font-mono text-[8px] sm:text-[9px] text-[#D7E2EA]/55">{m.k}</span>
              <span className="block font-mono text-xs sm:text-sm font-bold tabular-nums" style={{ color: m.c }}>
                {m.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TrafficChart({ uid }: { uid: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#080A12] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="ann_traffic.py · 24H PEAK CURVE" tag="NEXT.JS" tagColor="#FACC15" />
      <div className="relative flex-1 min-h-0 p-2.5">
        <svg viewBox="0 0 360 170" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`${uid}-peak`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF630F" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#B600A8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 12 142 C 52 138, 86 44, 122 46 C 162 48, 186 116, 220 112 C 254 108, 276 24, 304 28 C 326 32, 340 120, 348 134 L 348 156 L 12 156 Z"
            fill={`url(#${uid}-peak)`}
          />
          <path
            d="M 12 142 C 52 138, 86 44, 122 46 C 162 48, 186 116, 220 112 C 254 108, 276 24, 304 28 C 326 32, 340 120, 348 134"
            fill="none"
            stroke="#FF8A4C"
            strokeWidth="3"
          />
        </svg>
      </div>
    </div>
  );
}

export function TrafficUi() {
  const rows = [
    { road: "Monivong Blvd", spd: "14 km/h", st: "HEAVY", col: "#EF4444" },
    { road: "Mao Tse Toung", spd: "18 km/h", st: "HEAVY", col: "#EF4444" },
    { road: "Russian Blvd", spd: "21 km/h", st: "MODERATE", col: "#F97316" },
    { road: "Norodom Blvd", spd: "32 km/h", st: "FLOWING", col: "#4ADE80" },
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#080B12] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="corridors.tsx · LIVE BOARD" tag="VERCEL" tagColor="#38BDF8" />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-center gap-1.5">
        {rows.map((r) => (
          <div key={r.road} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
            <span className="text-xs font-medium text-white truncate">{r.road}</span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-[10px] text-[#D7E2EA]/75 tabular-nums">{r.spd}</span>
              <span className="font-mono text-[9px] font-bold" style={{ color: r.col }}>
                {r.st}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
