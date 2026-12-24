import { ChromeBar, GridOverlay } from "./VisualChrome";

const TRACE_STEPS = [
  {
    line: 2,
    vars: [
      { name: "cards", type: "list", val: "['Loops', 'Dicts']", changed: true },
      { name: "ease", type: "float", val: "2.50", changed: false },
      { name: "interval", type: "int", val: "1", changed: false },
    ],
    stdout: "Pyodide 0.27 WASM worker initialized (offline cache)",
  },
  {
    line: 4,
    vars: [
      { name: "cards", type: "list", val: "['Loops', 'Dicts']", changed: false },
      { name: "ease", type: "float", val: "2.60", changed: true },
      { name: "interval", type: "int", val: "6", changed: true },
    ],
    stdout: "SM-2 review quality=5 -> next interval: 6 days",
  },
  {
    line: 6,
    vars: [
      { name: "cards", type: "list", val: "['Loops', 'Dicts']", changed: false },
      { name: "ease", type: "float", val: "2.60", changed: false },
      { name: "interval", type: "int", val: "16", changed: true },
    ],
    stdout: "Saved notebook & review schedule to IndexedDB",
  },
] as const;

const CODE_LINES = [
  { n: 1, tokens: [{ c: "#C084FC", t: "def " }, { c: "#38BDF8", t: "sm2_next" }, { c: "#D7E2EA", t: "(interval, ease, q):" }] },
  { n: 2, tokens: [{ c: "#D7E2EA", t: "  cards = [" }, { c: "#4ADE80", t: "'Loops'" }, { c: "#D7E2EA", t: ", " }, { c: "#4ADE80", t: "'Dicts'" }, { c: "#D7E2EA", t: "]" }] },
  { n: 3, tokens: [{ c: "#C084FC", t: "  if " }, { c: "#D7E2EA", t: "q >= " }, { c: "#FF8A4C", t: "4" }, { c: "#D7E2EA", t: ":" }] },
  { n: 4, tokens: [{ c: "#D7E2EA", t: "    interval = " }, { c: "#38BDF8", t: "round" }, { c: "#D7E2EA", t: "(interval * ease)" }] },
  { n: 5, tokens: [{ c: "#D7E2EA", t: "    ease = " }, { c: "#38BDF8", t: "min" }, { c: "#D7E2EA", t: "(ease + " }, { c: "#FF8A4C", t: "0.1" }, { c: "#D7E2EA", t: ", " }, { c: "#FF8A4C", t: "2.8" }, { c: "#D7E2EA", t: ")" }] },
  { n: 6, tokens: [{ c: "#C084FC", t: "  return " }, { c: "#D7E2EA", t: "interval, ease" }] },
];

export function PyPathMain() {
  const stepIdx = 1;
  const current = TRACE_STEPS[stepIdx];

  return (
    <div className="w-full h-full flex flex-col bg-[#0A0911] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 22%, rgba(167,139,250,0.18), transparent 52%), radial-gradient(circle at 84% 78%, rgba(255,138,76,0.14), transparent 52%)",
        }}
      />
      <GridOverlay />
      <ChromeBar
        title="pypath-lab.vercel.app · lesson_04_sm2.ipynb"
        tag="PYODIDE WASM · DEMO"
        tagColor="#FF8A4C"
      />

      <div className="relative flex-1 min-h-0 p-3 sm:p-4 flex flex-col justify-between gap-2.5">
        {/* Toolbar row */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-white/10 bg-[#12111D]/90 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#FF8A4C] whitespace-nowrap">
              Code Stepper
            </span>
            <span className="text-[10.5px] text-[#D7E2EA]/55 hidden sm:inline truncate">
              Client Web Worker · Local IndexedDB Persistence
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="px-2.5 py-0.5 rounded-md border border-[#FF8A4C]/50 bg-[#FF630F]/15 text-[#FF9E64] font-mono text-[10px] font-semibold">
              Step {stepIdx + 1}/{TRACE_STEPS.length} ▸
            </span>
          </div>
        </div>

        {/* Main split: Editor + Variables Inspector — top-aligned with zero empty void */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-2.5 items-stretch">
          {/* Code Editor */}
          <div className="col-span-7 rounded-xl border border-white/10 bg-[#0D0C16]/95 p-3 flex flex-col justify-start gap-2 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 shrink-0">
              <span className="font-mono text-[10px] font-semibold text-[#D7E2EA]/75">
                sm2_study.py
              </span>
              <span className="font-mono text-[9.5px] text-[#4ADE80]">
                IndexedDB Saved
              </span>
            </div>

            <div className="space-y-1.5 font-mono text-[10px] sm:text-[11.5px] leading-relaxed">
              {CODE_LINES.map((row) => {
                const isActive = row.n === current.line;
                return (
                  <div
                    key={row.n}
                    className={`flex items-center gap-2.5 px-2 py-1 rounded transition-colors ${
                      isActive
                        ? "bg-[#FF630F]/18 ring-1 ring-[#FF8A4C]/45"
                        : "opacity-85"
                    }`}
                  >
                    <span
                      className={`w-3.5 text-right tabular-nums shrink-0 ${
                        isActive ? "text-[#FF8A4C] font-bold" : "text-[#D7E2EA]/35"
                      }`}
                    >
                      {row.n}
                    </span>
                    <span className="truncate">
                      {row.tokens.map((tok, i) => (
                        <span key={i} style={{ color: tok.c }}>
                          {tok.t}
                        </span>
                      ))}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[9.5px] text-[#D7E2EA]/55 shrink-0">
              <span>Python 3.12 · Pyodide WASM</span>
              <span className="text-[#C084FC]">Web Worker</span>
            </div>
          </div>

          {/* Variables Inspector — strictly top-aligned */}
          <div className="col-span-5 rounded-xl border border-white/10 bg-[#0F0E19]/95 p-3 flex flex-col justify-start items-stretch gap-2 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 shrink-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D7E2EA]/80">
                Variables
              </span>
              <span className="font-mono text-[9.5px] text-[#38BDF8] tabular-nums">
                Line {current.line}
              </span>
            </div>

            <div className="flex flex-col justify-start items-stretch gap-2">
              {current.vars.map((v) => (
                <div
                  key={v.name}
                  className={`rounded-lg border px-2.5 py-2 font-mono transition-colors ${
                    v.changed
                      ? "border-[#FF8A4C]/45 bg-[#FF630F]/12"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[9.5px]">
                    <span className="text-white font-semibold">{v.name}</span>
                    <span className="text-[#D7E2EA]/45">{v.type}</span>
                  </div>
                  <span
                    className="block text-[10.5px] sm:text-[11.5px] font-bold truncate tabular-nums mt-0.5"
                    style={{ color: v.changed ? "#FF9E64" : "#38BDF8" }}
                  >
                    {v.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Output Console docked cleanly at bottom without unproven latency */}
        <div className="rounded-xl border border-white/10 bg-black/90 px-3.5 py-2.5 font-mono text-[10px] sm:text-[11px] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[#4ADE80] font-bold shrink-0">OUT▸</span>
            <span className="text-[#D7E2EA]/90 truncate">{current.stdout}</span>
          </div>
          <span className="text-[#D7E2EA]/50 text-[9.5px] shrink-0 hidden sm:inline">
            WASM Worker
          </span>
        </div>
      </div>
    </div>
  );
}

export function PyPathUi() {
  return (
    <div className="w-full h-full flex flex-col bg-[#0B0812] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 25%, rgba(182,0,168,0.22), transparent 55%), radial-gradient(circle at 18% 85%, rgba(255,99,15,0.18), transparent 50%)",
        }}
      />
      <GridOverlay />
      <ChromeBar
        title="Gemini AI Tutor · EN / KH Sheet"
        tag="BILINGUAL PWA · DEMO"
        tagColor="#E879F9"
      />

      <div className="relative flex-1 min-h-0 p-3.5 sm:p-4 flex flex-col justify-start gap-3">
        <div className="rounded-xl border border-white/12 bg-[#141122]/90 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-[10.5px] font-mono">
            <span className="text-[#FF9E64] font-semibold">AI Python Tutor</span>
            <span className="text-[#D7E2EA]/55">EN + ខ្មែរ</span>
          </div>
          <p className="text-xs sm:text-[13px] text-[#D7E2EA]/95 leading-relaxed">
            Base case stops recursion at <code className="text-[#38BDF8]">n == 0</code> before returning stack frames.
          </p>
          <p className="text-[11.5px] sm:text-xs text-[#D7E2EA]/75 leading-relaxed">
            លក្ខខណ្ឌបញ្ឈប់ <code className="text-[#FF9E64]">n == 0</code> ការពារកុំឱ្យអនុគមន៍ហៅខ្លួនឯងគ្មានទីបញ្ចប់។
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
            <span className="block font-mono text-[9px] uppercase text-[#D7E2EA]/50">
              Smart Import
            </span>
            <span className="block font-mono text-xs font-semibold text-[#4ADE80] mt-1">
              .ipynb · .py
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
            <span className="block font-mono text-[9px] uppercase text-[#D7E2EA]/50">
              Pomodoro Focus
            </span>
            <span className="block font-mono text-xs font-semibold text-[#FF9E64] tabular-nums mt-1">
              25:00 · Study
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 col-span-2 sm:col-span-1">
            <span className="block font-mono text-[9px] uppercase text-[#D7E2EA]/50">
              Offline Storage
            </span>
            <span className="block font-mono text-xs font-semibold text-[#38BDF8] mt-1">
              IndexedDB + JSON
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PyPathChart({ uid }: { uid: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#080912] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 25%, rgba(255,99,15,0.18), transparent 58%)",
        }}
      />
      <GridOverlay />
      <ChromeBar
        title="sm2_engine.ts · Retention & IndexedDB"
        tag="OFFLINE-FIRST · DEMO"
        tagColor="#4ADE80"
      />
      <div className="relative flex-1 min-h-0 p-3.5 flex flex-col justify-between gap-2">
        <svg
          viewBox="0 0 360 132"
          className="w-full flex-1 min-h-0"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`${uid}-sm2`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF8A4C" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FF8A4C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1="12"
            y1="30"
            x2="348"
            y2="30"
            stroke="#4ADE80"
            strokeDasharray="4 4"
            strokeOpacity="0.45"
          />
          <text
            x="14"
            y="22"
            fill="#4ADE80"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
          >
            SM-2 SPACED REPETITION CURVE · DEMO SCHEDULE
          </text>
          <path
            d="M 14 96 C 55 86, 85 52, 118 40 L 122 68 C 165 56, 200 34, 232 28 L 236 48 C 278 38, 312 24, 346 22 L 346 122 L 14 122 Z"
            fill={`url(#${uid}-sm2)`}
          />
          <path
            d="M 14 96 C 55 86, 85 52, 118 40 L 122 68 C 165 56, 200 34, 232 28 L 236 48 C 278 38, 312 24, 346 22"
            fill="none"
            stroke="#FF8A4C"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [118, 40],
            [232, 28],
            [346, 22],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="4"
              fill="#FFFFFF"
              stroke="#FF8A4C"
              strokeWidth="2"
            />
          ))}
        </svg>
        <div className="flex items-center justify-between font-mono text-[10px] text-[#D7E2EA]/65 px-1 shrink-0">
          <span>Day 1 → Day 6 → Day 16</span>
          <span className="text-[#4ADE80]">JSON Backup Ready</span>
        </div>
      </div>
    </div>
  );
}
