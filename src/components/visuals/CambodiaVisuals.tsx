import { ChromeBar, GridOverlay } from "./VisualChrome";

export function CambodiaMain({ uid }: { uid: string }) {
  const years = [
    { yr: "2021", exp: 19.3, imp: 28.7 },
    { yr: "2022", exp: 22.5, imp: 29.9 },
    { yr: "2023", exp: 23.6, imp: 24.4 },
    { yr: "2024", exp: 26.2, imp: 28.5 },
    { yr: "2025*", exp: 29.8, imp: 31.1 },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#060B10] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 26% 30%, rgba(56,189,248,0.24), transparent 55%), radial-gradient(circle at 78% 72%, rgba(74,222,128,0.2), transparent 52%)",
        }}
      />
      <GridOverlay />
      <ChromeBar
        title="cambodia-economic-analysis · GDCE + DATAEF"
        tag="2021–2025 LIVE"
        tagColor="#38BDF8"
      />

      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-between gap-2">
        <div className="relative flex-1 min-h-0 rounded-xl border border-sky-400/20 bg-[#05080F]/80 overflow-hidden p-2">
          <svg
            viewBox="0 0 560 270"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id={`${uid}-exp`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#16A34A" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id={`${uid}-imp`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            <text
              x="28"
              y="26"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
            >
              CAMBODIA INTERNATIONAL TRADE FLOWS (USD BILLIONS)
            </text>
            <text
              x="28"
              y="42"
              fill="#38BDF8"
              fontSize="9.5"
              fontFamily="monospace"
            >
              EXPORTS (GREEN) vs IMPORTS (BLUE) · FINAL + 2025 PROVISIONAL
            </text>

            <line
              x1="28"
              y1="226"
              x2="532"
              y2="226"
              stroke="#D7E2EA"
              strokeOpacity="0.25"
            />
            {[90, 135, 180].map((y) => (
              <line
                key={y}
                x1="28"
                y1={y}
                x2="532"
                y2={y}
                stroke="#D7E2EA"
                strokeOpacity="0.09"
                strokeDasharray="4 4"
              />
            ))}

            {years.map((d, idx) => {
              const xBase = 58 + idx * 96;
              const expH = d.exp * 4.8;
              const impH = d.imp * 4.8;
              return (
                <g key={d.yr}>
                  <rect
                    x={xBase}
                    y={226 - expH}
                    width="24"
                    height={expH}
                    rx="5"
                    fill={`url(#${uid}-exp)`}
                  />
                  <rect
                    x={xBase + 30}
                    y={226 - impH}
                    width="24"
                    height={impH}
                    rx="5"
                    fill={`url(#${uid}-imp)`}
                  />
                  <text
                    x={xBase + 27}
                    y="246"
                    textAnchor="middle"
                    fill="#D7E2EA"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    {d.yr}
                  </text>
                </g>
              );
            })}

            <path
              d="M 70 133 L 166 118 L 262 112 L 358 100 L 454 83"
              fill="none"
              stroke="#FACC15"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
            {[
              [70, 133],
              [166, 118],
              [262, 112],
              [358, 100],
              [454, 83],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="4"
                fill="#FFFFFF"
                stroke="#FACC15"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-2 shrink-0">
          {[
            { k: "PROVINCES", v: "25 Audited", c: "#38BDF8" },
            { k: "TRADE ROWS", v: "1,260 Monthly", c: "#4ADE80" },
            { k: "VIEWS", v: "4 Analytics", c: "#FACC15" },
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

export function CambodiaChart() {
  const provinces = [
    { name: "Phnom Penh", pct: 95, val: "21,468", col: "#38BDF8" },
    { name: "Kandal", pct: 54, val: "4,612", col: "#4ADE80" },
    { name: "Siem Reap", pct: 48, val: "3,945", col: "#FACC15" },
    { name: "Preah Sihanouk", pct: 42, val: "3,420", col: "#FF8A4C" },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#070B12] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="ProvincialView.tsx · 2024 ENTERPRISES"
        tag="25 PROVINCES"
        tagColor="#4ADE80"
      />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-center gap-2">
        {provinces.map((p) => (
          <div key={p.name} className="flex flex-col gap-1">
            <div className="flex justify-between font-mono text-[10px] sm:text-[11px] tabular-nums">
              <span className="text-white font-semibold">{p.name}</span>
              <span style={{ color: p.col }}>{p.val}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${p.pct}%`,
                  background: `linear-gradient(90deg, ${p.col}88, ${p.col})`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CambodiaUi() {
  const checks = [
    { k: "csvCleaner.ts", v: "Blank Rows Stripped", col: "#4ADE80" },
    { k: "VersionBadge", v: "Final vs Provisional", col: "#38BDF8" },
    { k: "Rounding Audit", v: "6 Diffs Flagged", col: "#FACC15" },
    { k: "CSV Upload", v: "Live Schema Check", col: "#E879F9" },
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#080A12] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 80%, rgba(56,189,248,0.18), transparent 55%)",
        }}
      />
      <GridOverlay />
      <ChromeBar
        title="DataQualityAuditView.tsx · VALIDATOR"
        tag="AUDIT PASS"
        tagColor="#38BDF8"
      />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-center gap-1.5">
        {checks.map((c) => (
          <div
            key={c.k}
            className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5"
          >
            <span
              className="font-mono text-[10px] font-bold"
              style={{ color: c.col }}
            >
              {c.k}
            </span>
            <span className="text-xs text-[#D7E2EA]/90 truncate">{c.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
