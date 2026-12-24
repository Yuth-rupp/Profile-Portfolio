import { useEffect, useRef, useState, type ReactNode } from "react";

export const VIRTUAL_WIDTH = 800;
export const VIRTUAL_HEIGHT = 500;

interface CoverScalerProps {
  background: string;
  glow?: string;
  children: ReactNode;
  ariaLabel: string;
}

/**
 * Responsive 16:10 scaler wrapping a fixed 800x500 virtual design canvas.
 * Guarantees pixel-identical device layout and typography at any viewport width (including 375px mobile).
 */
export function CoverCanvas({
  background,
  glow,
  children,
  ariaLabel,
}: CoverScalerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.72);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / VIRTUAL_WIDTH);
      }
    };

    update();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(update);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      className="relative w-full aspect-[16/10] rounded-[20px] overflow-hidden select-none shadow-[0_14px_34px_-16px_rgba(18,11,10,0.34)] ring-1 ring-black/10 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_24px_48px_-16px_rgba(18,11,10,0.44)]"
      style={{ background }}
    >
      <div
        className="absolute top-0 left-0 w-[800px] h-[500px] origin-top-left overflow-hidden"
        style={{ transform: `scale(${scale})` }}
      >
        {/* Subtle 32px white architectural grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Ambient radial highlight behind hardware mockups */}
        {glow && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: glow }}
          />
        )}

        {/* Inner glossy edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/10"
        />

        <div className="relative z-10 w-full h-full">{children}</div>
      </div>
    </div>
  );
}

interface CoverHeaderBlockProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  tags: string[];
  className?: string;
  align?: "left" | "center";
  tagClassName?: string;
}

export function CoverTypography({
  icon,
  title,
  subtitle,
  tags,
  className = "",
  align = "left",
  tagClassName = "bg-white/10 border-white/15 text-white/90",
}: CoverHeaderBlockProps) {
  const isCentered = align === "center";
  return (
    <div
      className={`flex flex-col ${
        isCentered ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {icon && (
        <div className="w-11 h-11 rounded-[12px] bg-white/10 border border-white/15 flex items-center justify-center text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] mb-4">
          {icon}
        </div>
      )}
      <h3
        className={`font-editorial font-extrabold tracking-[-0.03em] text-white leading-[1.06] ${
          isCentered ? "text-[34px]" : "text-[31px]"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-2 text-[14.5px] leading-[1.45] text-white/75 font-medium ${
          isCentered ? "max-w-[540px]" : "max-w-[240px]"
        }`}
      >
        {subtitle}
      </p>
      {tags.length > 0 && (
        <div
          className={`mt-4 flex flex-wrap gap-2 ${
            isCentered ? "justify-center" : "justify-start"
          }`}
        >
          {tags.map((tag) => (
            <span
              key={tag}
              className={`cover-tag-lift px-2.5 py-1 rounded-[8px] border text-[12px] font-semibold tracking-[0.01em] leading-none group-hover:border-gold/55 ${tagClassName}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function DemoBadge({
  tone = "light",
}: {
  tone?: "light" | "dark" | "gold";
}) {
  const classes =
    tone === "dark"
      ? "bg-white/12 text-white/85 border-white/15"
      : tone === "gold"
        ? "bg-amber-400/15 text-amber-200 border-amber-300/30"
        : "bg-slate-900/[0.06] text-slate-600 border-slate-900/10";
  return (
    <span
      className={`inline-flex items-center px-1.5 py-[2px] rounded-[4px] border text-[8.5px] font-semibold tracking-[0.03em] uppercase leading-none ${classes}`}
    >
      Demo
    </span>
  );
}

interface IPhoneFrameProps {
  children: ReactNode;
  className?: string;
  screenBg?: string;
  darkStatus?: boolean;
  elevated?: boolean;
}

/**
 * Realistic modern iPhone hardware frame with metallic rim, Dynamic Island, status bar & home indicator.
 */
export function IPhoneFrame({
  children,
  className = "",
  screenBg = "bg-white",
  darkStatus = false,
  elevated = false,
}: IPhoneFrameProps) {
  return (
    <div className={`cover-phone-float w-full h-full`}>
      <div
        className={`cover-depth-layer relative w-full h-full rounded-[28px] p-[6px] bg-gradient-to-b from-[#2f323a] via-[#17191e] to-[#0f1014] ring-1 ring-white/25 ${
          elevated
            ? "shadow-[0_28px_56px_-12px_rgba(0,0,0,0.72),0_10px_22px_-6px_rgba(0,0,0,0.5)]"
            : "shadow-[0_20px_42px_-12px_rgba(0,0,0,0.62)]"
        } ${className}`}
      >
      {/* Subtle hardware side buttons */}
      <div
        aria-hidden="true"
        className="absolute -left-[2px] top-[58px] w-[2px] h-[18px] rounded-l bg-white/30"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[2px] top-[84px] w-[2px] h-[28px] rounded-l bg-white/25"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[2px] top-[72px] w-[2px] h-[34px] rounded-r bg-white/25"
      />

      {/* Inner display glass */}
      <div
        className={`relative w-full h-full rounded-[22px] overflow-hidden flex flex-col ${screenBg}`}
      >
        {/* Status bar + Dynamic Island */}
        <div
          className={`relative z-20 flex items-center justify-between px-3.5 pt-[7px] pb-[5px] text-[8px] font-bold tracking-tight ${
            darkStatus ? "text-white" : "text-slate-900"
          }`}
        >
          <span>9:41</span>
          <div className="absolute left-1/2 -translate-x-1/2 top-[5px] w-[44px] h-[12px] rounded-full bg-[#090a0d] flex items-center justify-end pr-1.5">
            <span className="w-[4px] h-[4px] rounded-full bg-[#1e293b] ring-1 ring-white/15" />
          </div>
          <div className="flex items-center gap-[3px]">
            <svg width="10" height="7" viewBox="0 0 10 7" fill="currentColor">
              <rect x="0" y="4.5" width="1.6" height="2.5" rx="0.4" />
              <rect x="2.6" y="3" width="1.6" height="4" rx="0.4" />
              <rect x="5.2" y="1.5" width="1.6" height="5.5" rx="0.4" />
              <rect x="7.8" y="0" width="1.6" height="7" rx="0.4" />
            </svg>
            <svg width="13" height="7" viewBox="0 0 13 7" fill="none">
              <rect
                x="0.5"
                y="0.5"
                width="10"
                height="6"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="0.9"
                opacity="0.7"
              />
              <rect
                x="1.6"
                y="1.6"
                width="7.6"
                height="3.8"
                rx="0.7"
                fill="currentColor"
              />
              <rect
                x="11.2"
                y="2.2"
                width="1.2"
                height="2.6"
                rx="0.5"
                fill="currentColor"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>

        {/* Screen body */}
        <div className="relative flex-1 overflow-hidden flex flex-col">
          {children}
        </div>

        {/* Home indicator */}
        <div className="pointer-events-none absolute bottom-[4px] left-1/2 -translate-x-1/2 z-20 w-[44px] h-[3px] rounded-full bg-current opacity-25" />
      </div>
      </div>
    </div>
  );
}

interface LaptopFrameProps {
  children: ReactNode;
  className?: string;
  screenHeight?: number;
  angled?: boolean;
  darkScreen?: boolean;
}

/**
 * Realistic modern laptop hardware frame with dark bezel, camera dot, aluminum deck lip, and optional 3D angle.
 */
export function LaptopFrame({
  children,
  className = "",
  screenHeight = 328,
  angled = false,
  darkScreen = false,
}: LaptopFrameProps) {
  return (
    <div
      className={`cover-depth-layer relative ${className}`}
      style={
        angled
          ? {
              transform: "perspective(1100px) rotateY(-14deg) rotateX(4deg)",
              transformStyle: "preserve-3d",
            }
          : undefined
      }
    >
      {/* Screen Lid */}
      <div
        className={`relative rounded-t-[16px] rounded-b-[4px] p-[9px] pb-[11px] bg-gradient-to-b from-[#252831] via-[#13151a] to-[#0d0e12] ring-1 ring-white/20 ${
          angled
            ? "shadow-[18px_28px_52px_-12px_rgba(0,0,0,0.72),3px_0_0_0_rgba(148,163,184,0.28)]"
            : "shadow-[0_26px_54px_-14px_rgba(0,0,0,0.72)]"
        }`}
      >
        {/* Top webcam dot */}
        <div
          aria-hidden="true"
          className="absolute top-[3.5px] left-1/2 -translate-x-1/2 w-[4.5px] h-[4.5px] rounded-full bg-[#1e293b] ring-1 ring-white/20"
        />

        {/* Screen viewport */}
        <div
          className={`w-full rounded-[7px] overflow-hidden ${
            darkScreen ? "bg-[#0e1018]" : "bg-white"
          }`}
          style={{ height: `${screenHeight}px` }}
        >
          {children}
        </div>
      </div>

      {/* Brushed aluminum base deck lip */}
      <div className="relative mx-[-18px] h-[13px] rounded-b-[11px] rounded-t-[2px] bg-gradient-to-b from-[#d4d8e2] via-[#9aa3b2] to-[#5f6775] shadow-[0_18px_34px_-6px_rgba(0,0,0,0.68)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[68px] h-[4.5px] rounded-b-[5px] bg-[#6d7584]" />
        <div className="absolute inset-x-0 top-0 h-[1px] bg-white/55" />
      </div>
    </div>
  );
}

interface BrowserWindowFrameProps {
  title: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  rightSlot?: ReactNode;
}

/**
 * Crisp macOS-style browser window with traffic-light controls and layered drop shadow.
 */
export function BrowserWindowFrame({
  title,
  children,
  className = "",
  dark = false,
  rightSlot,
}: BrowserWindowFrameProps) {
  return (
    <div
      className={`cover-depth-layer rounded-[13px] overflow-hidden border shadow-[0_24px_48px_-14px_rgba(0,0,0,0.62)] ${
        dark
          ? "bg-[#11131f] border-white/15"
          : "bg-white border-black/10"
      } ${className}`}
    >
      {/* Window Titlebar */}
      <div
        className={`flex items-center justify-between px-3 py-2 border-b ${
          dark
            ? "bg-[#181b2c] border-white/10"
            : "bg-[#f8fafc] border-slate-200/90"
        }`}
      >
        <div className="flex items-center gap-[5px]">
          <span className="w-[8px] h-[8px] rounded-full bg-[#ff5f56]" />
          <span className="w-[8px] h-[8px] rounded-full bg-[#ffbd2e]" />
          <span className="w-[8px] h-[8px] rounded-full bg-[#27c93f]" />
        </div>
        <span
          className={`text-[10px] font-semibold tracking-tight truncate px-2 ${
            dark ? "text-white/75" : "text-slate-600"
          }`}
        >
          {title}
        </span>
        <div className="min-w-[34px] flex justify-end">{rightSlot}</div>
      </div>

      {/* Window Content */}
      <div className="relative">{children}</div>
    </div>
  );
}

/**
 * Reusable smooth SVG area/line chart for crisp vector dashboard mockups.
 */
export function MiniTrendChart({
  stroke,
  fillId,
  fillColor,
  points,
  width = 180,
  height = 68,
}: {
  stroke: string;
  fillId: string;
  fillColor: string;
  points: number[];
  width?: number;
  height?: number;
}) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = Math.max(max - min, 1);
  const stepX = width / (points.length - 1);

  const coords = points.map((v, i) => ({
    x: i * stepX,
    y: height - 8 - ((v - min) / span) * (height - 16),
  }));

  let lineD = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cx = (prev.x + curr.x) / 2;
    lineD += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  const areaD = `${lineD} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={fillColor} stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {/* Subtle horizontal gridlines */}
      {[0.25, 0.55, 0.85].map((ratio) => (
        <line
          key={ratio}
          x1="0"
          y1={height * ratio}
          x2={width}
          y2={height * ratio}
          stroke="#e2e8f0"
          strokeWidth="0.7"
          strokeDasharray="2 2"
        />
      ))}
      <path d={areaD} fill={`url(#${fillId})`} />
      <path
        d={lineD}
        pathLength={100}
        className="cover-chart-line"
        fill="none"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Highlight dot at end */}
      <circle
        cx={coords[coords.length - 1].x}
        cy={coords[coords.length - 1].y}
        r="3"
        fill="#ffffff"
        stroke={stroke}
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * Reusable crisp SVG Donut Chart.
 */
export function MiniDonutChart({
  segments,
  size = 64,
  strokeWidth = 9,
  centerLabel,
  centerSub,
}: {
  segments: { value: number; color: string }[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerSub?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  let offset = 0;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg, idx) => {
          const dash = (seg.value / total) * circumference;
          const el = (
            <circle
              key={idx}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${Math.max(dash - 1.5, 1)} ${circumference}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      {centerLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
          <span className="text-[11px] font-extrabold text-slate-800">
            {centerLabel}
          </span>
          {centerSub && (
            <span className="text-[6.5px] font-semibold text-slate-400 mt-[1px]">
              {centerSub}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
