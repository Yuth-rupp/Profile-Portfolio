import { ChromeBar, GridOverlay } from "./VisualChrome";

export function ShieldMain({ uid }: { uid: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#081315] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="silvershield_ai · ANTI-FRAUD ENGINE"
        tag="FLUTTER PROTOTYPE · DEMO"
        tagColor="#2DD4BF"
      />
      <div className="relative flex-1 min-h-0 p-3 sm:p-4 flex items-center justify-center">
        <svg viewBox="0 0 560 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <radialGradient id={`${uid}-core`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.08" />
            </radialGradient>
          </defs>
          {[118, 92, 66].map((r, i) => {
            const pts = Array.from({ length: 6 }, (_, k) => {
              const a = ((60 * k - 30) * Math.PI) / 180;
              return `${(280 + r * Math.cos(a)).toFixed(1)},${(150 + r * Math.sin(a)).toFixed(1)}`;
            }).join(" ");
            return (
              <polygon
                key={r}
                points={pts}
                fill={i === 2 ? `url(#${uid}-core)` : "none"}
                stroke="#CCFBF1"
                strokeOpacity={0.2 + i * 0.22}
                strokeWidth={i === 2 ? 2 : 1.2}
              />
            );
          })}
          <text x="280" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" fontFamily="monospace">
            SHIELD
          </text>
          <text x="280" y="166" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            SCAM INTERCEPTOR
          </text>
          {[
            { x: 18, y: 34, t: "VOICE PHISHING", s: "Urgency & tone guard", col: "#F472B6" },
            { x: 398, y: 34, t: "SMS OTP SHIELD", s: "Bank impersonation filter", col: "#38BDF8" },
            { x: 18, y: 212, t: "SENIOR-FIRST UX", s: "Large contrast · 0 jargon", col: "#FACC15" },
            { x: 398, y: 212, t: "FAMILY GUARDIAN", s: "1-tap trusted verify", col: "#4ADE80" },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y={b.y} width="144" height="54" rx="10" fill="#0D191B" fillOpacity="0.95" stroke={b.col} strokeOpacity="0.55" strokeWidth="1.2" />
              <text x={b.x + 12} y={b.y + 22} fill={b.col} fontSize="10" fontFamily="monospace" fontWeight="700">
                {b.t}
              </text>
              <text x={b.x + 12} y={b.y + 40} fill="#D7E2EA" fontSize="10" opacity="0.85">
                {b.s}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function ShieldChart() {
  const sigs = [
    { k: "OTP Ask", level: "CRITICAL", bar: 92, c: "#EF4444" },
    { k: "Transfer", level: "CRITICAL", bar: 86, c: "#F472B6" },
    { k: "Urgency", level: "HIGH", bar: 76, c: "#F97316" },
    { k: "Phish URL", level: "HIGH", bar: 70, c: "#2DD4BF" },
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#091316] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="scam_scorer.py · RELATIVE SIGNAL WEIGHTS"
        tag="DEMO WEIGHTS"
        tagColor="#F87171"
      />
      <div className="relative flex-1 min-h-0 p-4 sm:p-5 flex items-end justify-around gap-4">
        {sigs.map((s) => (
          <div key={s.k} className="flex-1 h-full flex flex-col items-center justify-end gap-2">
            <span className="font-mono text-[9.5px] font-bold text-white/85 tracking-wide">
              {s.level}
            </span>
            <div className="w-full max-w-[48px] flex-1 flex items-end bg-white/[0.06] rounded-t-lg overflow-hidden">
              <div
                className="w-full rounded-t-lg"
                style={{
                  height: `${s.bar}%`,
                  background: `linear-gradient(180deg, ${s.c}, ${s.c}44)`,
                }}
              />
            </div>
            <span className="font-mono text-[10px] text-[#D7E2EA]/80">{s.k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShieldUi() {
  return (
    <div className="w-full h-full flex flex-col bg-[#081315] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="silvershield_ai_ui · SENIOR GUARD MOBILE"
        tag="ACCESSIBLE UX · DEMO"
        tagColor="#FACC15"
      />
      <div className="relative flex-1 min-h-0 p-3 sm:p-4 flex items-center justify-center">
        {/* Centered Realistic Mobile Phone Frame */}
        <div className="w-[228px] sm:w-[244px] rounded-[28px] p-[6px] bg-gradient-to-b from-[#2f363c] via-[#151a1e] to-[#0c1012] ring-1 ring-white/25 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.75)]">
          <div className="rounded-[22px] bg-[#101418] overflow-hidden flex flex-col px-3.5 pt-2.5 pb-4">
            {/* Phone Status Bar + Dynamic Island */}
            <div className="relative flex items-center justify-between text-[8.5px] font-semibold text-white/75 mb-3">
              <span>9:41</span>
              <span className="w-12 h-3 rounded-full bg-black border border-white/10" />
              <span>5G</span>
            </div>

            {/* High-Contrast Intervention Card */}
            <div className="rounded-xl border border-rose-400/50 bg-[#191216] p-3 flex flex-col gap-2.5">
              <div className="rounded-lg bg-rose-500/20 border border-rose-400/40 px-2.5 py-1.5 text-center font-mono text-[10px] font-bold text-rose-200 tracking-wide">
                STOP · LIKELY SCAM CALL
              </div>
              <p className="text-[11.5px] text-white/90 text-center leading-snug">
                Caller requested a bank OTP code. Real banks never ask for verification codes.
              </p>
              <div className="space-y-1.5 pt-0.5">
                <div className="rounded-lg bg-rose-600 text-white text-center font-bold text-[10.5px] py-2 uppercase tracking-wider">
                  End Call &amp; Block
                </div>
                <div className="rounded-lg border border-teal-400/45 bg-teal-500/15 text-teal-200 text-center font-semibold text-[10px] py-1.5">
                  Call Family Guardian
                </div>
              </div>
            </div>

            {/* Home Indicator */}
            <div className="w-14 h-[3px] rounded-full bg-white/25 mx-auto mt-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
