import { ChromeBar, GridOverlay } from "./VisualChrome";

export function RedSkyMain({ uid }: { uid: string }) {
  const pts = [
    [52, 232], [92, 206], [134, 186], [178, 165], [218, 148],
    [264, 128], [308, 106], [356, 86], [408, 66], [462, 48], [488, 39],
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#060C0A] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="redsky_86_f1 · RIDGE YIELD REGRESSION"
        tag="R² 0.8914"
        tagColor="#4ADE80"
      />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-between gap-2">
        <div className="relative flex-1 min-h-0 rounded-xl border border-emerald-400/20 bg-[#050908]/80 overflow-hidden p-2">
          <svg viewBox="0 0 540 270" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id={`${uid}-band`} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <polygon points="36,256 508,52 508,16 36,220" fill={`url(#${uid}-band)`} />
            <line x1="36" y1="238" x2="508" y2="34" stroke="#4ADE80" strokeWidth="2" strokeDasharray="6 5" />
            {pts.map(([cx, cy], idx) => {
              const jitter = ((idx * 17) % 15) - 7;
              const col = idx % 2 === 0 ? "#4ADE80" : "#38BDF8";
              return (
                <circle key={idx} cx={cx} cy={cy + jitter} r="5" fill={col} stroke="#FFFFFF" strokeWidth="1.2" />
              );
            })}
            <text x="42" y="26" fill="#D7E2EA" fontSize="11" fontFamily="monospace" fontWeight="700">
              ACTUAL vs PREDICTED HARVEST YIELD (CATEGORY A &amp; B)
            </text>
            <text x="42" y="42" fill="#4ADE80" fontSize="10" fontFamily="monospace">
              ±1 RMSE CONFIDENCE RIBBON · 3.7583 kg · 9/9 PYTEST PASSED
            </text>
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-2 shrink-0">
          {[
            { k: "BEST MODEL", v: "Ridge ML", c: "#4ADE80" },
            { k: "TEST R²", v: "0.8914", c: "#38BDF8" },
            { k: "TEST RMSE", v: "3.7583 kg", c: "#FACC15" },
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

export function RedSkyBench() {
  const models = [
    { name: "Ridge", score: 0.8914, pct: 94, col: "#4ADE80" },
    { name: "Linear", score: 0.874, pct: 86, col: "#38BDF8" },
    { name: "GradBoost", score: 0.858, pct: 79, col: "#C084FC" },
    { name: "XGBoost", score: 0.849, pct: 74, col: "#FF8A4C" },
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#080B10] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="benchmark.py · 5-MODEL EVAL" tag="WINNER: RIDGE" tagColor="#4ADE80" />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-center gap-2">
        {models.map((m) => (
          <div key={m.name} className="flex flex-col gap-1">
            <div className="flex justify-between font-mono text-[10px] sm:text-[11px] tabular-nums">
              <span className="text-white font-semibold">{m.name}</span>
              <span style={{ color: m.col }}>{m.score.toFixed(4)}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${m.pct}%`, background: m.col }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RedSkyApi() {
  return (
    <div className="w-full h-full flex flex-col bg-[#090810] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar title="fastapi · CASHFLOW SIMULATOR" tag="PYTEST 9/9" tagColor="#A78BFA" />
      <div className="relative flex-1 min-h-0 p-3 flex flex-col justify-between gap-2">
        <div className="grid grid-cols-2 gap-2">
          {[
            { k: "BLOCK YIELD", v: "412 kg", c: "#4ADE80" },
            { k: "NET CASHFLOW", v: "$364 USD", c: "#38BDF8" },
            { k: "CATEGORY", v: "Grade A", c: "#FACC15" },
            { k: "PYTEST SUITE", v: "9 / 9 Pass", c: "#E879F9" },
          ].map((c) => (
            <div key={c.k} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <span className="block font-mono text-[9px] text-[#D7E2EA]/55">{c.k}</span>
              <strong className="block text-sm font-bold tabular-nums mt-0.5" style={{ color: c.c }}>
                {c.v}
              </strong>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-emerald-400/30 bg-black/80 px-2.5 py-2 font-mono text-[10px] text-[#4ADE80] truncate">
          POST /api/v1/predict &rarr; 200 OK · block=&quot;A-04&quot; · passed=9/9
        </div>
      </div>
    </div>
  );
}
