import { ChromeBar, GridOverlay } from "./VisualChrome";

export function ExamMain() {
  const roles = [
    { id: "01 · ADMIN", desc: "Users & Audit Gates", col: "#F472B6" },
    { id: "02 · INSTRUCTOR", desc: "Bank & Auto-Grade", col: "#38BDF8" },
    { id: "03 · PROCTOR", desc: "Live Integrity Guard", col: "#FF8A4C" },
    { id: "04 · STUDENT", desc: "Server-Synced Timer", col: "#4ADE80" },
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#0D0C1D] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="online-exam · LARAVEL 12 + MYSQL"
        tag="4-ROLE RBAC · DEMO"
        tagColor="#818CF8"
      />
      <div className="relative flex-1 min-h-0 p-3.5 sm:p-4 flex flex-col justify-between gap-3">
        <div className="grid grid-cols-2 gap-2.5 flex-1">
          {roles.map((r) => (
            <div
              key={r.id}
              className="rounded-xl border bg-[#141328]/90 p-3 flex flex-col justify-start gap-2"
              style={{ borderColor: `${r.col}45` }}
            >
              <span className="font-mono text-[10px] sm:text-xs font-bold" style={{ color: r.col }}>
                {r.id}
              </span>
              <div>
                <p className="text-white font-semibold text-xs sm:text-sm leading-tight">
                  {r.desc}
                </p>
                <span className="font-mono text-[9.5px] text-[#D7E2EA]/55 block mt-0.5">
                  Laravel Authorization Policy
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-white/10 bg-black/80 px-3 py-2.5 font-mono text-[9.5px] sm:text-[10.5px] shrink-0">
          <p className="text-[#818CF8] font-bold">PROCTORING INTEGRITY LOG · DEMO SESSION</p>
          <p className="text-[#D7E2EA]/80 truncate mt-0.5">
            [OK] role_gate=ACTIVE · focus_loss=0 · tab_guard=ENFORCED · PHP 8.5 + MySQL 8
          </p>
        </div>
      </div>
    </div>
  );
}

export function ExamChart({ uid }: { uid: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#0D0C1E] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="laravel_ops · PHP 8.5 + MYSQL 8"
        tag="SERVER FLOW · DEMO"
        tagColor="#818CF8"
      />
      <div className="relative flex-1 min-h-0 p-3.5">
        <svg viewBox="0 0 360 165" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`${uid}-lat`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 14 108 L 48 92 L 82 98 L 116 78 L 150 86 L 184 72 L 218 82 L 252 68 L 286 76 L 320 64 L 346 70 L 346 150 L 14 150 Z"
            fill={`url(#${uid}-lat)`}
          />
          <path
            d="M 14 108 L 48 92 L 82 98 L 116 78 L 150 86 L 184 72 L 218 82 L 252 68 L 286 76 L 320 64 L 346 70"
            fill="none"
            stroke="#A5B4FC"
            strokeWidth="2.8"
          />
          <text x="16" y="26" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            SERVER-SYNCED SESSION HEARTBEAT · MYSQL 8
          </text>
        </svg>
      </div>
    </div>
  );
}

export function ExamUi() {
  const specs = [
    ["Role Guard", "4-Role Laravel Policies (Admin / Instructor / Proctor / Student)"],
    ["Anti-Cheat", "Server-Synced Timer & Focus-Loss Event Logging"],
    ["Database", "Normalized MySQL 8 Tables & Migrations"],
    ["Live Demo", "Web Preview Hosted on Vercel"],
  ];
  return (
    <div className="w-full h-full flex flex-col bg-[#0D0C1D] relative overflow-hidden">
      <GridOverlay />
      <ChromeBar
        title="proctor_guard.php · INTEGRITY"
        tag="4 ROLES · DEMO"
        tagColor="#F472B6"
      />
      <div className="relative flex-1 min-h-0 p-4 flex flex-col justify-start gap-2.5">
        {specs.map(([k, v]) => (
          <div
            key={k}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
          >
            <span className="font-mono text-[10.5px] font-bold text-[#A5B4FC] shrink-0">
              {k}
            </span>
            <span className="text-xs text-[#D7E2EA]/90 text-right truncate">
              {v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
