import {
  Activity,
  CloudRain,
  Compass,
  Droplets,
  MapPin,
  Navigation,
  Send,
  Sparkles,
  Sprout,
  Terminal,
  Waves,
} from "lucide-react";
import {
  BrowserWindowFrame,
  CoverCanvas,
  CoverTypography,
  DemoBadge,
  IPhoneFrame,
  LaptopFrame,
  MiniDonutChart,
  MiniTrendChart,
} from "./DeviceFrames";

/**
 * COVER 4: FloodPulse AI (Web — Deep Emerald Teal, Centered Header + Laptop & iPhone)
 */
export function FloodPulseCover() {
  return (
    <CoverCanvas
      ariaLabel="FloodPulse AI hydrological risk dashboard and mobile alert showcase"
      background="linear-gradient(145deg, #052c29 0%, #083e38 52%, #0c5449 100%)"
      glow="radial-gradient(circle at 50% 62%, rgba(52, 211, 153, 0.2), transparent 55%)"
    >
      {/* Top Centered Header */}
      <div className="absolute inset-x-0 top-[24px] px-10 flex flex-col items-center text-center">
        <CoverTypography
          icon={null}
          align="center"
          title="FloodPulse AI"
          subtitle="Multi-Sensor Hydrological Risk Simulation & Bilingual Alert System"
          tags={[]}
        />
      </div>

      {/* Bottom Center: Laptop left + Overlapping iPhone right */}
      <div className="absolute left-[62px] top-[148px] w-[530px] z-10">
        <LaptopFrame screenHeight={300}>
          <div className="w-full h-full flex bg-[#f6fbf9] text-slate-900">
            {/* Emerald Sidebar */}
            <div className="w-[104px] shrink-0 bg-gradient-to-b from-[#064e3b] to-[#022c22] text-white p-2.5 flex flex-col">
              <div className="flex items-center gap-1.5 mb-3.5">
                <div className="w-5 h-5 rounded-[6px] bg-emerald-400/25 border border-emerald-300/30 flex items-center justify-center">
                  <Waves className="w-3 h-3 text-emerald-200" />
                </div>
                <span className="text-[9.5px] font-extrabold tracking-tight">
                  FloodPulse
                </span>
              </div>
              <div className="space-y-1">
                {[
                  { label: "Flood map", active: true },
                  { label: "Weather", active: false },
                  { label: "Risk", active: false },
                  { label: "Alerts", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`px-2 py-1.5 rounded-[6px] text-[8px] font-semibold flex items-center gap-1.5 ${
                      item.active
                        ? "bg-white/15 text-white"
                        : "text-emerald-100/70"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.active ? "bg-emerald-300" : "bg-white/25"
                      }`}
                    />
                    {item.label}
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-[6px] bg-white/10 p-1.5">
                <div className="text-[6.5px] text-emerald-200">Sensors</div>
                <div className="text-[7.5px] font-bold">Open-Meteo · GloFAS</div>
              </div>
            </div>

            {/* Laptop Main Content */}
            <div className="flex-1 p-3 flex flex-col gap-2 overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-extrabold text-slate-900">
                  Tonle Sap Basin Monitor
                </div>
                <DemoBadge />
              </div>

              {/* KPI Row */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Water Level", value: "7.8 m", sub: "+0.4m", cls: "text-amber-600" },
                  { label: "Rainfall", value: "64 mm", sub: "24h", cls: "text-teal-700" },
                  { label: "Risk", value: "74 / 100", sub: "Warn", cls: "text-rose-600" },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="rounded-[7px] bg-white border border-slate-200/80 px-2 py-1.5"
                  >
                    <div className="text-[6.8px] font-semibold text-slate-400">
                      {k.label}
                    </div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-[11px] font-extrabold text-slate-900">
                        {k.value}
                      </span>
                      <span className={`text-[6.5px] font-bold ${k.cls}`}>
                        {k.sub}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map + Risk Donut */}
              <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">
                {/* Vector SVG River / Flood Basin Map */}
                <div className="col-span-8 rounded-[9px] bg-[#0b2528] border border-emerald-950/20 relative overflow-hidden p-2">
                  <svg
                    viewBox="0 0 240 140"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <defs>
                      <radialGradient id="fp-heat" cx="52%" cy="54%" r="50%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.65" />
                        <stop offset="55%" stopColor="#0d9488" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#0b2528" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="240" height="140" fill="#0b2528" />
                    <ellipse cx="122" cy="72" rx="88" ry="48" fill="url(#fp-heat)" />
                    {/* Basin contour rings */}
                    <ellipse
                      cx="122"
                      cy="72"
                      rx="72"
                      ry="36"
                      fill="none"
                      stroke="#2dd4bf"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                    />
                    <ellipse
                      cx="122"
                      cy="72"
                      rx="46"
                      ry="22"
                      fill="none"
                      stroke="#fbbf24"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    {/* Tonle Sap river path */}
                    <path
                      d="M 18 34 C 58 40, 82 54, 118 68 C 148 80, 178 96, 224 118"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeOpacity="0.7"
                    />
                    <path
                      d="M 18 34 C 58 40, 82 54, 118 68 C 148 80, 178 96, 224 118"
                      pathLength={100}
                      className="cover-chart-line"
                      fill="none"
                      stroke="#bae6fd"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    {/* Tributary */}
                    <path
                      d="M 60 112 C 80 96, 98 86, 118 68"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      strokeOpacity="0.55"
                    />
                    {/* Station Markers */}
                    {[
                      { x: 112, y: 60, label: "Tonle Sap", col: "#fbbf24" },
                      { x: 162, y: 90, label: "Kampong Chhnang", col: "#fb7185" },
                      { x: 64, y: 92, label: "Pursat", col: "#34d399" },
                    ].map((st) => (
                      <g key={st.label}>
                        <circle cx={st.x} cy={st.y} r="7" fill={st.col} fillOpacity="0.24" />
                        <circle cx={st.x} cy={st.y} r="3.2" fill={st.col} stroke="#fff" strokeWidth="1" />
                        <rect
                          x={st.x + 6}
                          y={st.y - 8}
                          width={st.label.length * 4.5 + 8}
                          height="13"
                          rx="3"
                          fill="#051719"
                          fillOpacity="0.86"
                        />
                        <text
                          x={st.x + 10}
                          y={st.y + 1}
                          fill="#ecfeff"
                          fontSize="6.8"
                          fontWeight="700"
                        >
                          {st.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Risk Donut Card */}
                <div className="col-span-4 rounded-[9px] bg-white border border-slate-200/80 p-2 flex flex-col items-center justify-between">
                  <span className="text-[7.5px] font-bold text-slate-700 self-start">
                    Basin Risk
                  </span>
                  <MiniDonutChart
                    size={58}
                    strokeWidth={8}
                    centerLabel="74%"
                    centerSub="Index"
                    segments={[
                      { value: 46, color: "#0d9488" },
                      { value: 28, color: "#f59e0b" },
                      { value: 26, color: "#f43f5e" },
                    ]}
                  />
                  <div className="w-full flex justify-between text-[6.5px] font-semibold text-slate-500">
                    <span>Watch</span>
                    <span>Warn</span>
                    <span>Crit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </LaptopFrame>
      </div>

      {/* Overlapping iPhone on right */}
      <div className="absolute right-[52px] top-[158px] w-[178px] h-[332px] z-30">
        <IPhoneFrame screenBg="bg-[#f8fafc]" elevated>
          <div className="px-2.5 pt-1 pb-2.5 flex-1 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold text-slate-900">
                Flood risk
              </span>
              <DemoBadge />
            </div>

            {/* Mobile Mini Map Card */}
            <div className="h-[74px] rounded-[10px] bg-[#0a2a2c] relative overflow-hidden p-2">
              <svg viewBox="0 0 150 66" className="w-full h-full">
                <path
                  d="M 8 18 C 44 22, 72 36, 142 54"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="4.5"
                  strokeOpacity="0.8"
                />
                <circle cx="72" cy="34" r="14" fill="#f59e0b" fillOpacity="0.28" />
                <circle cx="72" cy="34" r="3.5" fill="#fbbf24" stroke="#fff" strokeWidth="1" />
                <circle cx="108" cy="44" r="3" fill="#fb7185" stroke="#fff" strokeWidth="1" />
              </svg>
              <span className="absolute bottom-1.5 left-2 px-1.5 py-[1px] rounded bg-black/60 text-[6.5px] font-bold text-emerald-200">
                Tonle Sap · Elevated
              </span>
            </div>

            {/* 4 Quick Action Icon Tiles */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { icon: <MapPin className="w-3 h-3 text-teal-700" />, bg: "bg-teal-50" },
                { icon: <CloudRain className="w-3 h-3 text-sky-700" />, bg: "bg-sky-50" },
                { icon: <Droplets className="w-3 h-3 text-amber-700" />, bg: "bg-amber-50" },
                { icon: <Send className="w-3 h-3 text-emerald-700" />, bg: "bg-emerald-50" },
              ].map((t, idx) => (
                <div
                  key={idx}
                  className={`h-7 rounded-[7px] flex items-center justify-center border border-black/[0.04] ${t.bg}`}
                >
                  {t.icon}
                </div>
              ))}
            </div>

            {/* Alert Rows */}
            <div className="space-y-1.5 mt-0.5">
              {[
                { title: "Heavy rain", sub: "64mm forecast", badge: "Warn", cls: "bg-amber-100 text-amber-800" },
                { title: "River level", sub: "7.8m · rising", badge: "High", cls: "bg-rose-100 text-rose-700" },
                { title: "Khmer alert", sub: "Telegram bot sent", badge: "EN/KH", cls: "bg-emerald-100 text-emerald-800" },
              ].map((row) => (
                <div
                  key={row.title}
                  className="flex items-center justify-between rounded-[8px] bg-white px-2 py-1.5 border border-slate-200/75"
                >
                  <div>
                    <div className="text-[8px] font-bold text-slate-800 leading-none">
                      {row.title}
                    </div>
                    <div className="text-[6.5px] text-slate-400 mt-0.5">
                      {row.sub}
                    </div>
                  </div>
                  <span
                    className={`px-1.5 py-[2px] rounded-full text-[6.5px] font-bold ${row.cls}`}
                  >
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </IPhoneFrame>
      </div>
    </CoverCanvas>
  );
}

/**
 * COVER 5: Red Sky 86 F1 (Web — Deep Crimson Red, 3 Cascading macOS Windows)
 */
export function RedSkyCover() {
  return (
    <CoverCanvas
      ariaLabel="Red Sky 86 F1 agronomic yield and cashflow modeling windows"
      background="linear-gradient(135deg, #360a0d 0%, #4d1015 50%, #66151c 100%)"
      glow="radial-gradient(circle at 68% 54%, rgba(244, 63, 94, 0.22), transparent 54%)"
    >
      {/* Left Column */}
      <div className="absolute left-[42px] top-[50%] -translate-y-1/2 w-[235px]">
        <CoverTypography
          icon={<Sprout className="w-5 h-5 text-rose-200" />}
          title="Red Sky 86 F1"
          subtitle="Agronomic Crop Yield Projection & Cashflow Modeling"
          tags={["Python", "Streamlit"]}
        />
      </div>

      {/* Right Area: 3 Cascading macOS Browser Windows */}
      <div className="absolute right-[24px] inset-y-0 w-[495px]">
        {/* Back Window — Dashboard */}
        <div className="absolute left-[0px] top-[40px] w-[405px] z-10 opacity-95">
          <BrowserWindowFrame
            title="Red Sky 86 — Dashboard"
            rightSlot={<DemoBadge />}
          >
            <div className="p-3 bg-[#fffbfb] h-[165px] flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-extrabold text-slate-800">
                  Model Benchmark · 5 Regressors
                </span>
                <span className="text-[8px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded">
                  Ridge R² 0.8914
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["Ridge", "XGBoost", "GradBoost"].map((m, i) => (
                  <div
                    key={m}
                    className="rounded-[7px] bg-white border border-rose-100 p-2"
                  >
                    <div className="text-[7px] text-slate-400 font-semibold">
                      {m}
                    </div>
                    <div className="text-[10.5px] font-extrabold text-slate-800">
                      {i === 0 ? "0.891" : i === 1 ? "0.864" : "0.858"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BrowserWindowFrame>
        </div>

        {/* Middle Window — Yield Forecast */}
        <div className="absolute left-[40px] top-[104px] w-[412px] z-20">
          <BrowserWindowFrame
            title="Red Sky 86 — Yield forecast"
            rightSlot={<DemoBadge />}
          >
            <div className="p-3 bg-[#fffafa] h-[175px] flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-extrabold text-slate-800">
                  Block Harvest Curve (±1 RMSE 3.76 kg)
                </span>
                <span className="text-[7.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                  Pytest 9/9
                </span>
              </div>
              <div className="h-[74px] rounded-[8px] bg-white border border-slate-100 p-2">
                <MiniTrendChart
                  stroke="#be123c"
                  fillId="redsky-mid-grad"
                  fillColor="#f43f5e"
                  points={[22, 34, 41, 49, 55, 62, 68]}
                  width={340}
                  height={56}
                />
              </div>
            </div>
          </BrowserWindowFrame>
        </div>

        {/* Front Window — Cashflow */}
        <div className="absolute left-[78px] top-[176px] w-[416px] z-30">
          <BrowserWindowFrame
            title="Red Sky 86 — Cashflow"
            rightSlot={<DemoBadge />}
          >
            <div className="p-3.5 bg-white flex flex-col gap-2.5">
              {/* KPI Row */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Yield", value: "61.4 kg", tag: "Block A", cls: "text-rose-700" },
                  { label: "Moisture", value: "68%", tag: "Optimal", cls: "text-emerald-600" },
                  { label: "Cashflow", value: "+$2,480", tag: "Net Est.", cls: "text-amber-700" },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="rounded-[8px] bg-[#fff8f8] border border-rose-100 px-2.5 py-2"
                  >
                    <div className="text-[7px] font-semibold text-slate-400">
                      {k.label}
                    </div>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-[11.5px] font-extrabold text-slate-900">
                        {k.value}
                      </span>
                      <span className={`text-[6.5px] font-bold ${k.cls}`}>
                        {k.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Crimson Line Chart + Distribution Donut */}
              <div className="grid grid-cols-12 gap-2.5 items-stretch">
                <div className="col-span-7 rounded-[9px] bg-[#fafafa] border border-slate-200/80 p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] font-bold text-slate-700">
                      Net Cashflow Trajectory
                    </span>
                    <span className="text-[6.8px] text-rose-600 font-bold">
                      Ridge Fit
                    </span>
                  </div>
                  <div className="h-[78px]">
                    <MiniTrendChart
                      stroke="#9f1239"
                      fillId="redsky-cash-grad"
                      fillColor="#e11d48"
                      points={[18, 28, 35, 48, 59, 71, 86]}
                      width={200}
                      height={78}
                    />
                  </div>
                </div>

                <div className="col-span-5 rounded-[9px] bg-[#fafafa] border border-slate-200/80 p-2.5 flex flex-col items-center justify-between">
                  <span className="text-[8px] font-bold text-slate-700 self-start">
                    Cost Split
                  </span>
                  <MiniDonutChart
                    size={62}
                    strokeWidth={8.5}
                    centerLabel="R²"
                    centerSub="0.89"
                    segments={[
                      { value: 48, color: "#9f1239" },
                      { value: 28, color: "#e11d48" },
                      { value: 24, color: "#f59e0b" },
                    ]}
                  />
                  <div className="w-full flex justify-between text-[6.5px] font-semibold text-slate-500">
                    <span>Net</span>
                    <span>Input</span>
                    <span>Ops</span>
                  </div>
                </div>
              </div>
            </div>
          </BrowserWindowFrame>
        </div>
      </div>
    </CoverCanvas>
  );
}

/**
 * COVER 6: PP Traffic Intelligence (Web — Deep Warm Amber/Espresso, REVERSED layout)
 */
export function TrafficIntelCover() {
  return (
    <CoverCanvas
      ariaLabel="PP Traffic Intelligence corridor explorer showcase"
      background="linear-gradient(135deg, #2b1304 0%, #431e07 52%, #5e2c0a 100%)"
      glow="radial-gradient(circle at 30% 54%, rgba(245, 158, 11, 0.22), transparent 54%)"
    >
      {/* Left Area: Front-facing Laptop fully inside left edge + Overlapping iPhone */}
      <div className="absolute left-[24px] top-[86px] w-[428px] z-10">
        <LaptopFrame screenHeight={308}>
          <div className="w-full h-full flex bg-[#fffdf9] text-slate-900">
            {/* Warm Amber Sidebar */}
            <div className="w-[88px] shrink-0 bg-gradient-to-b from-[#78350f] to-[#451a03] text-white p-2 flex flex-col">
              <div className="flex items-center gap-1.5 mb-3.5">
                <div className="w-4 h-4 rounded-[5px] bg-amber-400/25 border border-amber-300/30 flex items-center justify-center text-[8px] font-extrabold text-amber-200">
                  PP
                </div>
                <span className="text-[9px] font-extrabold tracking-tight">
                  PP Traffic
                </span>
              </div>
              <div className="space-y-1">
                {[
                  { label: "Live map", active: true },
                  { label: "Trends", active: false },
                  { label: "Forecast", active: false },
                  { label: "Reports", active: false },
                ].map((nav) => (
                  <div
                    key={nav.label}
                    className={`px-2 py-1.5 rounded-[6px] text-[8px] font-semibold flex items-center gap-1.5 ${
                      nav.active
                        ? "bg-white/15 text-white"
                        : "text-amber-100/70"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        nav.active ? "bg-amber-300" : "bg-white/25"
                      }`}
                    />
                    {nav.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Laptop Main */}
            <div className="flex-1 p-3 flex flex-col gap-2 overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="text-[10.5px] font-extrabold text-slate-900">
                  PP Traffic — Live map
                </div>
                <DemoBadge />
              </div>

              {/* Corridor KPIs */}
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { label: "Avg Speed", value: "18.4 km/h", cls: "text-amber-700" },
                  { label: "Congestion", value: "78%", cls: "text-rose-600" },
                  { label: "Roads", value: "9 Nodes", cls: "text-emerald-700" },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="rounded-[7px] bg-white border border-amber-100 px-2 py-1.5"
                  >
                    <div className="text-[6.5px] font-semibold text-slate-400">
                      {k.label}
                    </div>
                    <div className={`text-[10px] font-extrabold mt-0.5 ${k.cls}`}>
                      {k.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Vector SVG City Corridor Map */}
              <div className="h-[118px] rounded-[9px] bg-[#18120e] relative overflow-hidden border border-amber-900/20">
                <svg
                  viewBox="0 0 280 120"
                  className="w-full h-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  {/* City grid streets */}
                  {[25, 55, 85, 115, 155, 195, 235].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="120"
                      stroke="#ffffff"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                  ))}
                  {[24, 52, 82, 105].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="280"
                      y2={y}
                      stroke="#ffffff"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                  ))}
                  {/* Arterial Corridors */}
                  <path
                    d="M 40 20 L 145 58 L 160 105"
                    pathLength={100}
                    className="cover-chart-line"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 22 80 L 95 54 L 145 58 L 228 42"
                    pathLength={100}
                    className="cover-chart-line"
                    style={{ animationDelay: "120ms" }}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 40 20 L 245 24 L 228 42 L 248 96"
                    pathLength={100}
                    className="cover-chart-line"
                    style={{ animationDelay: "220ms" }}
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Nodes */}
                  {[
                    { x: 145, y: 58, t: "Monivong" },
                    { x: 95, y: 54, t: "Russian Blvd" },
                    { x: 228, y: 42, t: "Norodom" },
                  ].map((n) => (
                    <g key={n.t}>
                      <circle cx={n.x} cy={n.y} r="4" fill="#18120e" stroke="#fbbf24" strokeWidth="1.8" />
                      <text
                        x={n.x + 6}
                        y={n.y - 4}
                        fill="#fef3c7"
                        fontSize="7"
                        fontWeight="700"
                      >
                        {n.t}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Boulevard Rows */}
              <div className="space-y-1">
                {[
                  { road: "Monivong Blvd", speed: "14 km/h", badge: "Heavy", cls: "bg-rose-100 text-rose-700" },
                  { road: "Russian Blvd", speed: "22 km/h", badge: "Moderate", cls: "bg-amber-100 text-amber-800" },
                ].map((r) => (
                  <div
                    key={r.road}
                    className="flex items-center justify-between rounded-[7px] bg-white border border-slate-200/80 px-2 py-1"
                  >
                    <span className="text-[8px] font-bold text-slate-800">
                      {r.road}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[7px] text-slate-400 font-semibold">
                        {r.speed}
                      </span>
                      <span
                        className={`px-1.5 py-[1px] rounded-full text-[6.5px] font-bold ${r.cls}`}
                      >
                        {r.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </LaptopFrame>
      </div>

      {/* Overlapping iPhone to the right of laptop */}
      <div className="absolute left-[368px] top-[120px] w-[158px] h-[318px] z-30">
        <IPhoneFrame screenBg="bg-[#fffdf9]" elevated>
          <div className="px-2.5 pt-1 pb-2.5 flex-1 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[9.5px] font-extrabold text-slate-900">
                Live traffic
              </span>
              <DemoBadge />
            </div>

            {/* Mobile Mini Corridor Map */}
            <div className="h-[70px] rounded-[9px] bg-[#1a130e] relative overflow-hidden">
              <svg viewBox="0 0 140 68" className="w-full h-full">
                <path d="M 12 16 L 78 36 L 94 60" stroke="#ef4444" strokeWidth="3" fill="none" />
                <path d="M 16 48 L 78 36 L 128 24" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <path d="M 28 14 L 126 16" stroke="#22c55e" strokeWidth="2" fill="none" />
                <circle cx="78" cy="36" r="3.5" fill="#fbbf24" />
              </svg>
              <span className="absolute bottom-1.5 left-2 text-[6.5px] font-bold text-amber-200 bg-black/60 px-1.5 py-[1px] rounded">
                Peak · 17:30
              </span>
            </div>

            {/* 4 Colored Icon Tiles */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { icon: <Navigation className="w-3 h-3 text-amber-700" />, bg: "bg-amber-50" },
                { icon: <Activity className="w-3 h-3 text-rose-700" />, bg: "bg-rose-50" },
                { icon: <Compass className="w-3 h-3 text-emerald-700" />, bg: "bg-emerald-50" },
                { icon: <MapPin className="w-3 h-3 text-sky-700" />, bg: "bg-sky-50" },
              ].map((tile, i) => (
                <div
                  key={i}
                  className={`h-7 rounded-[7px] flex items-center justify-center border border-black/[0.04] ${tile.bg}`}
                >
                  {tile.icon}
                </div>
              ))}
            </div>

            {/* Corridor Rows */}
            <div className="space-y-1.5">
              {[
                { name: "Monivong Blvd", badge: "Heavy", cls: "bg-rose-100 text-rose-700" },
                { name: "Norodom", badge: "Moderate", cls: "bg-amber-100 text-amber-800" },
                { name: "Sothearos", badge: "Clear", cls: "bg-emerald-100 text-emerald-800" },
              ].map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between rounded-[8px] bg-white px-2 py-1.5 border border-slate-200/75"
                >
                  <span className="text-[7.8px] font-bold text-slate-800 truncate">
                    {c.name}
                  </span>
                  <span
                    className={`px-1.5 py-[2px] rounded-full text-[6.3px] font-bold shrink-0 ${c.cls}`}
                  >
                    {c.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </IPhoneFrame>
      </div>

      {/* Right Column Typography (Reversed Composition) */}
      <div className="absolute right-[26px] top-[50%] -translate-y-1/2 w-[224px]">
        <CoverTypography
          icon={<Activity className="w-5 h-5 text-amber-200" />}
          title="PP Traffic Intelligence"
          subtitle="Urban Corridor Congestion Explorer"
          tags={["Next.js 15", "ML"]}
        />
      </div>
    </CoverCanvas>
  );
}

/**
 * COVER 7: PyPath (Web — Deep Midnight Violet, Dark IDE Window + Floating White SM-2 Flashcard)
 */
export function PyPathCover() {
  return (
    <CoverCanvas
      ariaLabel="PyPath WebAssembly Python IDE and spaced repetition flashcard showcase"
      background="linear-gradient(135deg, #151130 0%, #22194a 52%, #312163 100%)"
      glow="radial-gradient(circle at 68% 46%, rgba(167, 139, 250, 0.25), transparent 54%)"
    >
      {/* Left Column */}
      <div className="absolute left-[40px] top-[44%] -translate-y-1/2 w-[224px]">
        <CoverTypography
          icon={<Terminal className="w-5 h-5 text-violet-200" />}
          title="PyPath"
          subtitle="Browser-Native Python & AI Study Lab"
          tags={["WebAssembly", "PWA", "AI"]}
        />
      </div>

      {/* Back-Right: Dark Mode IDE Browser Window */}
      <div className="absolute left-[316px] top-[52px] w-[460px] z-10">
        <BrowserWindowFrame
          title="PyPath Studio — main.py · Pyodide WASM"
          dark
          rightSlot={<DemoBadge tone="dark" />}
        >
          <div className="grid grid-cols-12 h-[304px] bg-[#0e101c] text-white font-mono">
            {/* Left Split: Python Code Editor */}
            <div className="col-span-7 border-r border-white/10 p-3 flex flex-col">
              <div className="flex items-center justify-between text-[8px] text-violet-300/80 mb-2">
                <span>sm2_study.py</span>
                <span className="px-1.5 py-[1px] rounded bg-violet-500/20 text-violet-200 font-sans font-semibold">
                  Python 3.12
                </span>
              </div>
              <div className="space-y-1.5 text-[9.5px] leading-[1.45]">
                <div>
                  <span className="text-slate-500 mr-2">1</span>
                  <span className="text-violet-400">def</span>{" "}
                  <span className="text-amber-300">next_interval</span>
                  <span className="text-slate-300">(reps, ef):</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-2">2</span>
                  <span className="text-slate-300 pl-3">
                    <span className="text-violet-400">if</span> reps == 1:{" "}
                    <span className="text-violet-400">return</span>{" "}
                    <span className="text-emerald-300">1</span>
                  </span>
                </div>
                <div className="bg-violet-500/15 -mx-1 px-1 rounded">
                  <span className="text-slate-500 mr-2">3</span>
                  <span className="text-slate-200 pl-3">
                    <span className="text-violet-400">return</span>{" "}
                    <span className="text-sky-300">round</span>(6 * ef)
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 mr-2">4</span>
                  <span className="text-slate-400"># Offline Web Worker</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-2">5</span>
                  <span className="text-slate-200">days = </span>
                  <span className="text-amber-300">next_interval</span>
                  <span className="text-slate-300">(2, 2.5)</span>
                </div>
                <div>
                  <span className="text-slate-500 mr-2">6</span>
                  <span className="text-sky-300">print</span>
                  <span className="text-slate-300">(f</span>
                  <span className="text-emerald-300">&quot;Review in &#123;days&#125;d&quot;</span>
                  <span className="text-slate-300">)</span>
                </div>
              </div>

              <div className="mt-auto pt-2 border-t border-white/10 flex items-center justify-between text-[7.5px] font-sans text-slate-400">
                <span>IndexedDB Offline Ready</span>
                <span className="text-emerald-400 font-semibold">Client WASM</span>
              </div>
            </div>

            {/* Right Split: Live Notebook Output & Variables */}
            <div className="col-span-5 p-3 flex flex-col gap-2.5 bg-[#121526]">
              <div className="flex items-center justify-between font-sans">
                <span className="text-[8px] font-bold text-slate-300 uppercase tracking-wider">
                  Notebook Out
                </span>
                <span className="text-[7px] font-semibold text-emerald-300">
                  Run OK
                </span>
              </div>

              <div className="rounded-[7px] bg-[#0a0c16] border border-white/10 p-2 text-[8.5px] text-emerald-300">
                <div className="text-slate-500 text-[7px] mb-1">STDOUT</div>
                <div>&gt; Review in 15d</div>
                <div className="text-violet-300 mt-0.5">&gt; EF: 2.50</div>
              </div>

              <div className="rounded-[7px] bg-white/[0.04] border border-white/10 p-2 font-sans space-y-1.5">
                <div className="text-[7.5px] font-bold text-slate-300">
                  Variables Inspector
                </div>
                {[
                  { k: "reps", v: "2 (int)" },
                  { k: "ef", v: "2.5 (float)" },
                  { k: "days", v: "15 (int)" },
                ].map((v) => (
                  <div
                    key={v.k}
                    className="flex items-center justify-between text-[7.5px] font-mono"
                  >
                    <span className="text-violet-300">{v.k}</span>
                    <span className="text-slate-300">{v.v}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto rounded-[7px] bg-violet-500/15 border border-violet-400/25 p-2 font-sans">
                <div className="flex items-center gap-1 text-[7.5px] font-bold text-violet-200">
                  <Sparkles className="w-2.5 h-2.5" />
                  EN / KH AI Tutor
                </div>
                <div className="text-[6.8px] text-violet-100/75 mt-0.5">
                  Explains loops &amp; trace steps
                </div>
              </div>
            </div>
          </div>
        </BrowserWindowFrame>
      </div>

      {/* Floating White Spaced-Repetition Flashcard overlapping bottom-left of IDE */}
      <div className="absolute left-[284px] bottom-[28px] w-[244px] z-30 rounded-[14px] bg-white text-slate-900 p-3.5 shadow-[0_24px_48px_-10px_rgba(0,0,0,0.68)] border border-white/80">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[8px] font-extrabold uppercase tracking-wider text-violet-700">
            SM-2 Flashcard
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-[7.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-[2px] rounded">
              SM-2 Queue
            </span>
            <DemoBadge />
          </div>
        </div>
        <div className="text-[11px] font-extrabold text-slate-900 leading-snug">
          What does a Python generator yield instead of returning a list?
        </div>
        <p className="text-[8px] text-slate-500 mt-1 leading-relaxed">
          Produces values lazily one at a time, preserving local state with O(1) memory.
        </p>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[7.5px] font-bold">
          <div className="py-1.5 rounded-[7px] bg-rose-50 text-rose-700">
            Again · 1m
          </div>
          <div className="py-1.5 rounded-[7px] bg-violet-600 text-white shadow-sm">
            Good · 6d
          </div>
          <div className="py-1.5 rounded-[7px] bg-emerald-50 text-emerald-700">
            Easy · 15d
          </div>
        </div>
      </div>
    </CoverCanvas>
  );
}

/**
 * COVER 8: Course of Angkor (Web — Deep Obsidian Bronze/Gold, Centered Top + Wide Angled Editorial Frame)
 */
export function CourseOfAngkorCover() {
  return (
    <CoverCanvas
      ariaLabel="Course of Angkor interactive Khmer Empire historical scroll showcase"
      background="linear-gradient(145deg, #1c1409 0%, #31220c 52%, #4a3210 100%)"
      glow="radial-gradient(circle at 50% 60%, rgba(217, 160, 50, 0.24), transparent 56%)"
    >
      {/* Centered Top Header with Gold-Tinted Tags */}
      <div className="absolute inset-x-0 top-[22px] px-10 flex flex-col items-center text-center">
        <CoverTypography
          icon={null}
          align="center"
          title="Course of Angkor"
          subtitle="Scroll-Driven Historical Web Storytelling for the Khmer Empire"
          tags={["Vite", "TypeScript"]}
          tagClassName="bg-amber-300/12 border-amber-300/30 text-amber-100"
        />
      </div>

      {/* Subtle Floating Chapter-Navigation Pill Card on Left */}
      <div className="absolute left-[40px] top-[236px] w-[144px] z-30 rounded-[13px] bg-[#161008]/92 border border-amber-300/25 p-2.5 shadow-[0_18px_36px_rgba(0,0,0,0.65)] backdrop-blur-sm">
        <div className="text-[7px] font-bold uppercase tracking-widest text-amber-300/80 mb-2">
          Chapters
        </div>
        <div className="space-y-1.5">
          {[
            { num: "01", name: "Phnom Kulen", yr: "802 CE", active: false },
            { num: "02", name: "Angkor Wat", yr: "1150 CE", active: true },
            { num: "03", name: "Bayon Era", yr: "1431 CE", active: false },
          ].map((ch) => (
            <div
              key={ch.num}
              className={`flex items-center justify-between px-2 py-1 rounded-[7px] ${
                ch.active
                  ? "bg-amber-400/20 border border-amber-300/35 text-amber-100"
                  : "text-amber-100/60"
              }`}
            >
              <span className="text-[7.8px] font-bold">
                {ch.num} · {ch.name}
              </span>
              <span className="text-[6.5px] opacity-75">{ch.yr}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Area: Wide Angled Editorial Browser/Laptop Frame */}
      <div
        className="absolute left-[138px] top-[178px] w-[600px] z-10"
        style={{
          transform: "perspective(1200px) rotateX(6deg) rotateY(-4deg)",
        }}
      >
        <LaptopFrame screenHeight={276} darkScreen>
          <div className="relative w-full h-full bg-gradient-to-b from-[#1a1308] via-[#261a0b] to-[#110c06] text-white overflow-hidden flex flex-col">
            {/* Top Minimal Editorial Nav inside browser */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-amber-200/10">
              <span className="text-[8.5px] font-bold tracking-[0.18em] uppercase text-amber-200/85">
                Khmer Empire · 802–1431 CE
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[7.5px] text-amber-100/60">
                  Scroll Choreography
                </span>
                <DemoBadge tone="gold" />
              </div>
            </div>

            {/* Center Architectural Geometric Angkor Wat SVG Silhouette */}
            <div className="relative flex-1 flex items-center justify-center">
              <svg
                viewBox="0 0 560 185"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <radialGradient id="angkor-sun" cx="50%" cy="62%" r="44%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.46" />
                    <stop offset="55%" stopColor="#b45309" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#120d06" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="temple-gold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fcd34d" />
                    <stop offset="100%" stopColor="#92400e" />
                  </linearGradient>
                </defs>

                {/* Warm golden dawn halo */}
                <rect width="560" height="185" fill="url(#angkor-sun)" />

                {/* Horizon water line */}
                <line
                  x1="28"
                  y1="132"
                  x2="532"
                  y2="132"
                  stroke="#fbbf24"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />

                {/* Minimalist Geometric 5-Tower Angkor Wat Silhouette */}
                <g fill="url(#temple-gold)" fillOpacity="0.92">
                  {/* Base gallery platform */}
                  <rect x="135" y="114" width="290" height="18" rx="1" />
                  <rect x="165" y="102" width="230" height="12" rx="1" />
                  {/* Far Left Tower */}
                  <path d="M180 102 L189 66 L194 58 L199 66 L208 102 Z" />
                  {/* Inner Left Tower */}
                  <path d="M214 102 L225 54 L232 42 L239 54 L250 102 Z" />
                  {/* Central Lotus Spire (Tallest) */}
                  <path d="M254 102 L268 42 L280 20 L292 42 L306 102 Z" />
                  {/* Inner Right Tower */}
                  <path d="M310 102 L321 54 L328 42 L335 54 L346 102 Z" />
                  {/* Far Right Tower */}
                  <path d="M352 102 L361 66 L366 58 L371 66 L380 102 Z" />
                </g>

                {/* Subtle mirrored water reflection */}
                <g fill="#f59e0b" fillOpacity="0.16">
                  <rect x="155" y="135" width="250" height="6" rx="2" />
                  <rect x="195" y="145" width="170" height="5" rx="2" />
                  <rect x="235" y="154" width="90" height="4" rx="2" />
                </g>
              </svg>

              {/* Editorial Narrative Overlay Card on Right */}
              <div className="absolute right-[18px] top-[18px] w-[178px] rounded-[10px] bg-[#140e06]/88 border border-amber-300/25 p-2.5 backdrop-blur-sm">
                <div className="text-[7px] font-bold uppercase tracking-widest text-amber-300">
                  1150 CE · Suryavarman II
                </div>
                <div className="text-[11px] font-extrabold text-white mt-0.5 leading-tight">
                  The Celestial Temple
                </div>
                <p className="text-[7.2px] text-amber-100/70 mt-1 leading-relaxed">
                  Five lotus towers aligned to the equinox, rendered at 60fps scroll cadence.
                </p>
              </div>
            </div>

            {/* Bottom Interactive Timeline Progress Bar */}
            <div className="px-5 pb-3 pt-2 bg-[#120c05]/90 border-t border-amber-200/10">
              <div className="relative h-[3px] rounded-full bg-amber-100/15 mb-1.5">
                <div className="absolute left-0 top-0 bottom-0 w-[56%] rounded-full bg-gradient-to-r from-amber-500 to-amber-300" />
                <span className="absolute left-[56%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-amber-300 ring-2 ring-[#120c05]" />
              </div>
              <div className="flex items-center justify-between text-[7.5px] font-bold tracking-wider text-amber-200/75">
                <span>802 CE</span>
                <span className="text-amber-300">1150 CE</span>
                <span>1431 CE</span>
              </div>
            </div>
          </div>
        </LaptopFrame>
      </div>
    </CoverCanvas>
  );
}
