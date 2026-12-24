import { ChromeBar, GridOverlay } from "./VisualChrome";

export function LabAngkor({ uid }: { uid: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#0D0A06] relative overflow-hidden">
      <ChromeBar title="course-of-angkor · VITE SCROLL" tag="60FPS" tagColor="#FACC15" />
      <div className="relative flex-1 min-h-0 flex flex-col justify-end p-3">
        <svg viewBox="0 0 420 190" className="w-full h-full" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <path
            d="M 45 162 L 45 144 L 88 144 L 96 116 L 106 144 L 138 144 L 152 86 L 166 144 L 188 144 L 210 44 L 232 144 L 254 144 L 268 86 L 282 144 L 314 144 L 324 116 L 332 144 L 375 144 L 375 162 Z"
            fill="#1A1208"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="2.2"
          />
          <text x="210" y="26" textAnchor="middle" fill="#FEF08A" fontSize="11" fontFamily="monospace" fontWeight="700">
            KHMER ANGKOR EMPIRE · 802–1431 CE
          </text>
        </svg>
      </div>
    </div>
  );
}

export function LabEdu({ uid }: { uid: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#060C0B] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="edu_analytics.py · STREAMLIT" tag="25 PROVINCES" tagColor="#4ADE80" />
      <div className="relative flex-1 min-h-0 p-2.5">
        <svg viewBox="0 0 380 175" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`${uid}-edu`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M 20 144 L 64 134 L 108 122 L 152 114 L 196 98 L 240 84 L 284 68 L 328 52 L 360 38 L 360 156 L 20 156 Z" fill={`url(#${uid}-edu)`} />
          <path d="M 20 144 L 64 134 L 108 122 L 152 114 L 196 98 L 240 84 L 284 68 L 328 52 L 360 38" fill="none" stroke="#4ADE80" strokeWidth="3" />
          <text x="20" y="28" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="700">
            25-PROVINCE ENROLLMENT &amp; LITERACY EDA · DEMO
          </text>
        </svg>
      </div>
    </div>
  );
}

export function LabPm25() {
  const lags = [0.89, 0.31, 0.06, -0.04, 0.03, -0.02, 0.05, -0.03, 0.02, 0.03];
  return (
    <div className="w-full h-full flex flex-col bg-[#080912] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="pm25_arima.ipynb · PACF" tag="AR(2) FIT" tagColor="#38BDF8" />
      <div className="relative flex-1 min-h-0 p-2.5">
        <svg viewBox="0 0 380 175" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <line x1="20" y1="122" x2="360" y2="122" stroke="#D7E2EA" strokeOpacity="0.35" />
          {lags.map((val, i) => {
            const x = 40 + i * 32;
            const y2 = 122 - val * 96;
            const sig = i < 2;
            const col = sig ? "#FF630F" : "#64748B";
            return (
              <g key={i}>
                <line x1={x} y1="122" x2={x} y2={y2} stroke={col} strokeWidth={sig ? 4 : 2.5} strokeLinecap="round" />
                <circle cx={x} cy={y2} r={sig ? 5 : 3.5} fill={sig ? "#FFFFFF" : col} stroke={col} strokeWidth="2" />
              </g>
            );
          })}
          <text x="22" y="24" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            LAG 1 (0.89*) · LAG 2 (0.31*) &rarr; AR(2) CONFIRMED
          </text>
        </svg>
      </div>
    </div>
  );
}

export function LabGraph() {
  const pts: [number, number, string][] = [
    [62, 62, "Wat Phnom"],
    [186, 48, "Museum"],
    [312, 82, "Royal Palace"],
    [122, 134, "Central Mkt"],
    [258, 144, "Independence"],
  ];
  const links: [number, number][] = [
    [0, 1], [1, 2], [0, 3], [1, 3], [2, 4], [3, 4],
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#0B0814] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="dsa_graph.py · HASH · TREE · GRAPH" tag="O(1) + ROUTE" tagColor="#E879F9" />
      <div className="relative flex-1 min-h-0 p-2">
        <svg viewBox="0 0 380 175" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {links.map(([a, b], i) => (
            <line
              key={i}
              x1={pts[a][0]}
              y1={pts[a][1]}
              x2={pts[b][0]}
              y2={pts[b][1]}
              stroke={i < 2 ? "#FF8A4C" : "#E879F9"}
              strokeWidth={i < 2 ? 3 : 1.8}
              strokeOpacity={i < 2 ? 0.95 : 0.45}
            />
          ))}
          {pts.map(([x, y, nm]) => (
            <g key={nm}>
              <circle cx={x} cy={y} r="5.5" fill="#FFFFFF" stroke="#E879F9" strokeWidth="2.2" />
              <text x={x} y={y + 19} textAnchor="middle" fill="#D7E2EA" fontSize="9.5" fontFamily="monospace">
                {nm}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function LabAttendance() {
  const rows = [
    { id: "DS-01", name: "Sokha M.", status: "PRESENT", col: "#4ADE80" },
    { id: "DS-02", name: "Dara V.", status: "PRESENT", col: "#4ADE80" },
    { id: "DS-03", name: "Bopha K.", status: "LATE", col: "#F59E0B" },
    { id: "DS-04", name: "Vannak S.", status: "PRESENT", col: "#4ADE80" },
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#080C17] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="attendance_app.dart · FLUTTER"
        tag="FEATURE-FIRST"
        tagColor="#38BDF8"
      />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-center gap-1.5">
        {rows.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] text-white/45">{r.id}</span>
              <span className="text-xs text-white/90 truncate">{r.name}</span>
            </div>
            <span
              className="font-mono text-[9px] font-bold shrink-0"
              style={{ color: r.col }}
            >
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
