import {
  BarChart3,
  Bell,
  CheckCircle2,
  FileText,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  CoverCanvas,
  CoverTypography,
  DemoBadge,
  IPhoneFrame,
  LaptopFrame,
  MiniDonutChart,
  MiniTrendChart,
} from "./DeviceFrames";

/**
 * COVER 1: SilverShield AI (Mobile — Deep Dark Teal)
 */
export function SilverShieldCover() {
  return (
    <CoverCanvas
      ariaLabel="SilverShield AI mobile anti-fraud assistant showcase"
      background="linear-gradient(135deg, #062426 0%, #093535 50%, #0f4c46 100%)"
      glow="radial-gradient(circle at 68% 52%, rgba(45, 212, 191, 0.22), transparent 54%)"
    >
      {/* Left Typography */}
      <div className="absolute left-[42px] top-[50%] -translate-y-1/2 w-[235px]">
        <CoverTypography
          icon={<ShieldAlert className="w-5 h-5 text-teal-200" />}
          title="SilverShield AI"
          subtitle="Elderly Anti-Fraud Assistant"
          tags={["Flutter", "AI"]}
        />
      </div>

      {/* Right Area: 3 iPhones side-by-side with center phone elevated */}
      <div className="absolute right-[24px] inset-y-0 w-[495px]">
        {/* Left iPhone — Protected Dashboard */}
        <div className="absolute left-[0px] top-[92px] w-[156px] h-[338px] z-10">
          <IPhoneFrame screenBg="bg-[#f4fbfa]">
            <div className="px-2.5 pt-1 pb-2 flex-1 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-extrabold text-teal-950">
                  SilverShield
                </span>
                <DemoBadge />
              </div>

              {/* Protected hero card */}
              <div className="rounded-[11px] bg-gradient-to-br from-[#0f766e] to-[#0d9488] p-2.5 text-white shadow-sm">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div>
                    <div className="text-[10.5px] font-extrabold leading-tight">
                      Protected
                    </div>
                    <div className="text-[7px] text-teal-100">
                      Call &amp; OTP Guard On
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick action tiles */}
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { label: "Scan SMS", bg: "bg-teal-50 text-teal-800" },
                  { label: "Check Call", bg: "bg-sky-50 text-sky-800" },
                  { label: "Guardian", bg: "bg-amber-50 text-amber-800" },
                  { label: "Safe Tips", bg: "bg-emerald-50 text-emerald-800" },
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className={`rounded-[8px] px-2 py-2 border border-black/[0.04] ${tile.bg}`}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-current opacity-30 mb-1" />
                    <div className="text-[8px] font-bold leading-none">
                      {tile.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent alert list */}
              <div className="mt-0.5 space-y-1.5">
                <div className="text-[7.5px] font-bold uppercase tracking-wider text-slate-400">
                  Recent activity
                </div>
                {[
                  { t: "OTP SMS Check", s: "Safe", c: "text-emerald-700 bg-emerald-100" },
                  { t: "Bank Link Scan", s: "Blocked", c: "text-rose-700 bg-rose-100" },
                  { t: "Family Ping", s: "Active", c: "text-teal-700 bg-teal-100" },
                ].map((row) => (
                  <div
                    key={row.t}
                    className="flex items-center justify-between bg-white rounded-[7px] px-2 py-1.5 border border-slate-100"
                  >
                    <span className="text-[8px] font-semibold text-slate-700">
                      {row.t}
                    </span>
                    <span
                      className={`text-[6.5px] font-bold px-1.5 py-[2px] rounded-full ${row.c}`}
                    >
                      {row.s}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </IPhoneFrame>
        </div>

        {/* Center iPhone — Elevated Scan Result */}
        <div className="absolute left-[156px] top-[46px] w-[178px] h-[386px] z-30">
          <IPhoneFrame screenBg="bg-[#f8fafc]" elevated>
            <div className="px-3 pt-1.5 pb-3 flex-1 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-slate-900">
                  Scan result
                </span>
                <DemoBadge />
              </div>

              {/* Risk Chart Card */}
              <div className="rounded-[12px] bg-white p-2.5 border border-slate-200/80 shadow-[0_4px_12px_rgba(15,23,42,0.05)]">
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <div className="text-[7.5px] font-semibold text-slate-400">
                      Threat shield status
                    </div>
                    <div className="text-[14px] font-extrabold text-teal-800 leading-tight">
                      Active
                    </div>
                  </div>
                  <span className="px-1.5 py-[2px] rounded-full bg-teal-50 text-teal-700 text-[7px] font-bold">
                    AI Guard
                  </span>
                </div>
                <div className="h-[52px]">
                  <MiniTrendChart
                    stroke="#0d9488"
                    fillId="shield-trend-grad"
                    fillColor="#14b8a6"
                    points={[24, 38, 32, 58, 52, 74, 88]}
                    width={140}
                    height={52}
                  />
                </div>
              </div>

              {/* Scan Breakdown Items */}
              <div className="space-y-1.5">
                {[
                  {
                    icon: <ShieldAlert className="w-3 h-3 text-rose-600" />,
                    iconBg: "bg-rose-50",
                    title: "Suspicious link",
                    sub: "Phishing URL intercepted",
                    pill: "Blocked",
                    pillCls: "bg-rose-100 text-rose-700",
                  },
                  {
                    icon: <PhoneCall className="w-3 h-3 text-amber-600" />,
                    iconBg: "bg-amber-50",
                    title: "Unknown caller",
                    sub: "Urgency cues detected",
                    pill: "Warn",
                    pillCls: "bg-amber-100 text-amber-700",
                  },
                  {
                    icon: <Users className="w-3 h-3 text-emerald-600" />,
                    iconBg: "bg-emerald-50",
                    title: "Family circle",
                    sub: "1-tap guardian ready",
                    pill: "Verified",
                    pillCls: "bg-emerald-100 text-emerald-700",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-2 rounded-[9px] bg-white px-2 py-1.5 border border-slate-200/75"
                  >
                    <div
                      className={`w-6 h-6 rounded-[7px] flex items-center justify-center shrink-0 ${item.iconBg}`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[8.5px] font-bold text-slate-800 truncate">
                        {item.title}
                      </div>
                      <div className="text-[6.8px] text-slate-400 truncate">
                        {item.sub}
                      </div>
                    </div>
                    <span
                      className={`px-1.5 py-[2px] rounded-full text-[6.8px] font-bold shrink-0 ${item.pillCls}`}
                    >
                      {item.pill}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="mt-auto pt-1">
                <div className="w-full py-2 rounded-[10px] bg-gradient-to-r from-[#0f766e] to-[#0d9488] text-white text-center text-[9.5px] font-bold shadow-sm">
                  Continue
                </div>
              </div>
            </div>
          </IPhoneFrame>
        </div>

        {/* Right iPhone — Alerts Dark Header */}
        <div className="absolute left-[334px] top-[102px] w-[156px] h-[332px] z-20">
          <IPhoneFrame screenBg="bg-[#0e1b1d]" darkStatus>
            <div className="flex-1 flex flex-col">
              {/* Dark Alerts Header */}
              <div className="px-3 pt-1 pb-2.5 bg-gradient-to-b from-[#132c2e] to-[#0e1b1d] border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Bell className="w-3 h-3 text-teal-300" />
                    <span className="text-[10px] font-extrabold text-white">
                      Alerts
                    </span>
                  </div>
                  <DemoBadge tone="dark" />
                </div>
                <p className="text-[7px] text-teal-200/70 mt-1">
                  Real-time scam &amp; OTP feed
                </p>
              </div>

              {/* Live alert items */}
              <div className="p-2.5 space-y-2 flex-1 bg-[#112022]">
                {[
                  {
                    title: "Fake Bank OTP",
                    desc: "High-risk SMS blocked before opening",
                    tag: "HIGH",
                    tagCls: "bg-rose-500/20 text-rose-300 border-rose-400/30",
                  },
                  {
                    title: "Voice Urgency",
                    desc: "Synthetic pressure pattern flagged",
                    tag: "WARN",
                    tagCls: "bg-amber-500/20 text-amber-300 border-amber-400/30",
                  },
                  {
                    title: "Guardian Notified",
                    desc: "Family member verified request",
                    tag: "SAFE",
                    tagCls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
                  },
                ].map((alert) => (
                  <div
                    key={alert.title}
                    className="rounded-[9px] bg-white/[0.06] border border-white/10 p-2"
                  >
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-[8px] font-bold text-white truncate">
                        {alert.title}
                      </span>
                      <span
                        className={`text-[6.2px] font-bold px-1.5 py-[1px] rounded border ${alert.tagCls}`}
                      >
                        {alert.tag}
                      </span>
                    </div>
                    <p className="text-[6.8px] text-white/60 leading-snug">
                      {alert.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </IPhoneFrame>
        </div>
      </div>
    </CoverCanvas>
  );
}

/**
 * COVER 2: Proctored Exam Platform (Web — Deep Indigo)
 */
export function ExamPlatformCover() {
  return (
    <CoverCanvas
      ariaLabel="Proctored Exam Platform Laravel 12 RBAC dashboard showcase"
      background="linear-gradient(135deg, #11103b 0%, #1b185c 52%, #26237a 100%)"
      glow="radial-gradient(circle at 72% 48%, rgba(129, 140, 248, 0.25), transparent 55%)"
    >
      {/* Left Column */}
      <div className="absolute left-[42px] top-[50%] -translate-y-1/2 w-[238px]">
        <CoverTypography
          icon={<FileText className="w-5 h-5 text-indigo-200" />}
          title="Exam Platform"
          subtitle="4-Role RBAC Laravel 12 & MySQL Examination System"
          tags={["Laravel 12", "MySQL", "Railway"]}
        />
      </div>

      {/* Right Area: Large front-facing laptop bleeding slightly off right edge */}
      <div className="absolute left-[298px] top-[66px] w-[548px]">
        <LaptopFrame screenHeight={340}>
          <div className="w-full h-full flex bg-[#f8fafc] text-slate-900">
            {/* Purple Sidebar */}
            <div className="w-[116px] shrink-0 bg-gradient-to-b from-[#312e81] to-[#1e1b4b] text-white p-3 flex flex-col">
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-5 h-5 rounded-[6px] bg-indigo-400/30 border border-indigo-300/30 flex items-center justify-center text-[9px] font-extrabold">
                  E
                </div>
                <span className="text-[10.5px] font-extrabold tracking-tight">
                  ExamOS
                </span>
              </div>
              <div className="space-y-1">
                {[
                  { label: "Dashboard", active: true },
                  { label: "Exams", active: false },
                  { label: "Questions", active: false },
                  { label: "Students", active: false },
                  { label: "Results", active: false },
                ].map((nav) => (
                  <div
                    key={nav.label}
                    className={`px-2 py-1.5 rounded-[6px] text-[8.5px] font-semibold flex items-center gap-1.5 ${
                      nav.active
                        ? "bg-white/15 text-white"
                        : "text-indigo-200/70"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        nav.active ? "bg-indigo-300" : "bg-white/25"
                      }`}
                    />
                    {nav.label}
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-[7px] bg-white/10 p-2">
                <div className="text-[7px] text-indigo-200 font-semibold">
                  RBAC Roles
                </div>
                <div className="text-[8px] font-bold text-white mt-0.5">
                  Admin · Proctor
                </div>
              </div>
            </div>

            {/* Main Dashboard Area */}
            <div className="flex-1 p-3.5 flex flex-col gap-2.5 overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[12px] font-extrabold text-slate-900 leading-tight">
                    Examination Overview
                  </div>
                  <div className="text-[7.5px] text-slate-400">
                    4-Role RBAC · Server-synced timer &amp; proctor guard
                  </div>
                </div>
                <DemoBadge />
              </div>

              {/* Top KPI Cards */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Active Sessions", value: "18", delta: "4 Roles", accent: "text-indigo-600" },
                  { label: "Question Bank", value: "420", delta: "MySQL 8", accent: "text-violet-600" },
                  { label: "Integrity Guard", value: "Active", delta: "Live Guard", accent: "text-emerald-600" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-[8px] bg-white border border-slate-200/80 px-2.5 py-2 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
                  >
                    <div className="text-[7px] font-semibold text-slate-400">
                      {kpi.label}
                    </div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-[13px] font-extrabold text-slate-900">
                        {kpi.value}
                      </span>
                      <span className={`text-[6.8px] font-bold ${kpi.accent}`}>
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-7 rounded-[9px] bg-white border border-slate-200/80 p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] font-bold text-slate-700">
                      Submission Completion
                    </span>
                    <span className="text-[7px] text-slate-400">Weekly</span>
                  </div>
                  <div className="h-[68px]">
                    <MiniTrendChart
                      stroke="#4f46e5"
                      fillId="exam-line-grad"
                      fillColor="#6366f1"
                      points={[42, 54, 48, 66, 72, 84, 91]}
                      width={210}
                      height={68}
                    />
                  </div>
                </div>

                <div className="col-span-5 rounded-[9px] bg-white border border-slate-200/80 p-2.5 flex flex-col justify-between">
                  <span className="text-[8px] font-bold text-slate-700">
                    Role Distribution
                  </span>
                  <div className="flex items-center gap-2.5 mt-1">
                    <MiniDonutChart
                      size={56}
                      strokeWidth={8}
                      centerLabel="4"
                      centerSub="Roles"
                      segments={[
                        { value: 52, color: "#4f46e5" },
                        { value: 24, color: "#8b5cf6" },
                        { value: 14, color: "#38bdf8" },
                        { value: 10, color: "#10b981" },
                      ]}
                    />
                    <div className="space-y-1 text-[7px] text-slate-600 font-semibold">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                        Student
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                        Instructor
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                        Proctor
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exam Course Status Rows */}
              <div className="rounded-[9px] bg-white border border-slate-200/80 px-2.5 py-2 space-y-1.5">
                <div className="text-[7.5px] font-bold text-slate-400 uppercase tracking-wider">
                  Scheduled Examinations
                </div>
                {[
                  {
                    course: "Data Science",
                    meta: "Midterm · 60 min timer",
                    status: "Live",
                    cls: "bg-emerald-50 text-emerald-700",
                  },
                  {
                    course: "Web Programming",
                    meta: "Laravel & SQL Practical",
                    status: "Scheduled",
                    cls: "bg-indigo-50 text-indigo-700",
                  },
                ].map((row) => (
                  <div
                    key={row.course}
                    className="flex items-center justify-between py-1 border-t border-slate-100 first:border-t-0"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-indigo-500" />
                      <div>
                        <div className="text-[8.5px] font-bold text-slate-800 leading-none">
                          {row.course}
                        </div>
                        <div className="text-[6.8px] text-slate-400 mt-0.5">
                          {row.meta}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-[2px] rounded-full text-[7px] font-bold ${row.cls}`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </LaptopFrame>
      </div>
    </CoverCanvas>
  );
}

/**
 * COVER 3: Cambodia Trade Analytics (Web — Deep Navy Blue, 3D Angled Laptop)
 */
export function TradeAnalyticsCover() {
  return (
    <CoverCanvas
      ariaLabel="Cambodia Trade Analytics TradeKH dashboard showcase"
      background="linear-gradient(135deg, #071d36 0%, #0a2d52 52%, #0e3f6e 100%)"
      glow="radial-gradient(circle at 70% 50%, rgba(56, 189, 248, 0.22), transparent 55%)"
    >
      {/* Left Column */}
      <div className="absolute left-[42px] top-[50%] -translate-y-1/2 w-[238px]">
        <CoverTypography
          icon={<BarChart3 className="w-5 h-5 text-sky-200" />}
          title="Trade Analytics"
          subtitle="2024 Provincial Enterprises & 2021–2025 Trade Insights"
          tags={["Python", "ML"]}
        />
      </div>

      {/* Right Area: 3D Angled Perspective Laptop bleeding slightly off right */}
      <div className="absolute left-[302px] top-[62px] w-[548px]">
        <LaptopFrame screenHeight={340} angled>
          <div className="w-full h-full flex bg-[#f8fafc] text-slate-900">
            {/* Deep Blue Sidebar */}
            <div className="w-[112px] shrink-0 bg-gradient-to-b from-[#0c4a6e] to-[#082f49] text-white p-3 flex flex-col">
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-5 h-5 rounded-[6px] bg-sky-400/25 border border-sky-300/30 flex items-center justify-center text-[8.5px] font-extrabold text-sky-200">
                  KH
                </div>
                <span className="text-[10.5px] font-extrabold tracking-tight">
                  TradeKH
                </span>
              </div>
              <div className="space-y-1">
                {[
                  { label: "Overview", active: true },
                  { label: "Provinces", active: false },
                  { label: "Exports", active: false },
                  { label: "Imports", active: false },
                ].map((nav) => (
                  <div
                    key={nav.label}
                    className={`px-2 py-1.5 rounded-[6px] text-[8.5px] font-semibold flex items-center gap-1.5 ${
                      nav.active ? "bg-white/15 text-white" : "text-sky-200/70"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        nav.active ? "bg-sky-300" : "bg-white/25"
                      }`}
                    />
                    {nav.label}
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-[7px] bg-white/10 p-2">
                <div className="text-[7px] text-sky-200 font-semibold">
                  Release Audit
                </div>
                <div className="text-[8px] font-bold text-white mt-0.5">
                  GDCE · DataEF
                </div>
              </div>
            </div>

            {/* Dashboard Main */}
            <div className="flex-1 p-3.5 flex flex-col gap-2.5 overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[12px] font-extrabold text-slate-900 leading-tight">
                    Cambodia Trade &amp; Enterprises
                  </div>
                  <div className="text-[7.5px] text-slate-400">
                    2021–2025 Monthly Flows · 25 Provinces Audited
                  </div>
                </div>
                <DemoBadge />
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Provinces", value: "25", tag: "2024 DataEF", cls: "text-sky-700" },
                  { label: "Trade Rows", value: "1,260", tag: "Monthly", cls: "text-blue-700" },
                  { label: "Audit Suite", value: "4 Views", tag: "5Y Span", cls: "text-emerald-600" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-[8px] bg-white border border-slate-200/80 px-2.5 py-2"
                  >
                    <div className="text-[7px] font-semibold text-slate-400">
                      {kpi.label}
                    </div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-[12.5px] font-extrabold text-slate-900">
                        {kpi.value}
                      </span>
                      <span className={`text-[6.8px] font-bold ${kpi.cls}`}>
                        {kpi.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trend + Donut */}
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-7 rounded-[9px] bg-white border border-slate-200/80 p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] font-bold text-slate-700">
                      International Trade Flow
                    </span>
                    <span className="text-[7px] text-slate-400">2021–2025</span>
                  </div>
                  <div className="h-[68px]">
                    <MiniTrendChart
                      stroke="#0284c7"
                      fillId="trade-area-grad"
                      fillColor="#38bdf8"
                      points={[38, 49, 46, 62, 70, 78, 88]}
                      width={210}
                      height={68}
                    />
                  </div>
                </div>

                <div className="col-span-5 rounded-[9px] bg-white border border-slate-200/80 p-2.5 flex flex-col justify-between">
                  <span className="text-[8px] font-bold text-slate-700">
                    Sector Share
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <MiniDonutChart
                      size={56}
                      strokeWidth={8}
                      centerLabel="25"
                      centerSub="Prov."
                      segments={[
                        { value: 44, color: "#0284c7" },
                        { value: 26, color: "#0ea5e9" },
                        { value: 18, color: "#14b8a6" },
                        { value: 12, color: "#f59e0b" },
                      ]}
                    />
                    <div className="space-y-1 text-[7px] text-slate-600 font-semibold">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                        Exports
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                        Markets
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        SMEs
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Provincial Rows */}
              <div className="rounded-[9px] bg-white border border-slate-200/80 px-2.5 py-2 space-y-1.5">
                <div className="text-[7.5px] font-bold text-slate-400 uppercase tracking-wider">
                  Top Provincial Hubs
                </div>
                {[
                  { prov: "Phnom Penh", detail: "Primary commercial & trade hub", share: "34.8%", bar: "w-[78%]" },
                  { prov: "Kandal", detail: "Industrial & logistics corridor", share: "16.2%", bar: "w-[46%]" },
                ].map((row) => (
                  <div
                    key={row.prov}
                    className="flex items-center justify-between gap-3 py-1 border-t border-slate-100 first:border-t-0"
                  >
                    <div className="min-w-0">
                      <div className="text-[8.5px] font-bold text-slate-800 leading-none">
                        {row.prov}
                      </div>
                      <div className="text-[6.8px] text-slate-400 mt-0.5">
                        {row.detail}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-[54px] h-[5px] rounded-full bg-slate-100 overflow-hidden">
                        <div className={`cover-bar-grow-x h-full rounded-full bg-sky-600 ${row.bar}`} />
                      </div>
                      <span className="text-[8px] font-bold text-slate-700 w-[30px] text-right">
                        {row.share}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </LaptopFrame>
      </div>
    </CoverCanvas>
  );
}
