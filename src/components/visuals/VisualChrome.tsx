import { useEffect, useState, type ReactNode } from "react";

const STAGE_THEMES: Record<string, { background: string; glow: string }> = {
  pypath: {
    background: "linear-gradient(135deg, #151130 0%, #22194a 52%, #312163 100%)",
    glow: "radial-gradient(circle at 68% 42%, rgba(167, 139, 250, 0.2), transparent 58%)",
  },
  "cambodia-economic-trade": {
    background: "linear-gradient(135deg, #071d36 0%, #0a2d52 52%, #0e3f6e 100%)",
    glow: "radial-gradient(circle at 70% 45%, rgba(56, 189, 248, 0.18), transparent 58%)",
  },
  "floodpulse-ai": {
    background: "linear-gradient(145deg, #052c29 0%, #083e38 52%, #0c5449 100%)",
    glow: "radial-gradient(circle at 50% 54%, rgba(52, 211, 153, 0.18), transparent 58%)",
  },
  "redsky-86": {
    background: "linear-gradient(135deg, #360a0d 0%, #4d1015 50%, #66151c 100%)",
    glow: "radial-gradient(circle at 65% 50%, rgba(244, 63, 94, 0.18), transparent 58%)",
  },
  "online-exam": {
    background: "linear-gradient(135deg, #11103b 0%, #1b185c 52%, #26237a 100%)",
    glow: "radial-gradient(circle at 70% 45%, rgba(129, 140, 248, 0.2), transparent 58%)",
  },
  "silver-shield": {
    background: "linear-gradient(135deg, #062426 0%, #093535 50%, #0f4c46 100%)",
    glow: "radial-gradient(circle at 55% 48%, rgba(45, 212, 191, 0.18), transparent 58%)",
  },
  "traffic-intel": {
    background: "linear-gradient(135deg, #2b1304 0%, #431e07 52%, #5e2c0a 100%)",
    glow: "radial-gradient(circle at 38% 50%, rgba(245, 158, 11, 0.18), transparent 58%)",
  },
  "beijing-air-quality": {
    background: "linear-gradient(135deg, #0d2744 0%, #173d66 52%, #255382 100%)",
    glow: "radial-gradient(circle at 68% 45%, rgba(125, 211, 252, 0.2), transparent 58%)",
  },
  "course-of-angkor": {
    background: "linear-gradient(145deg, #1c1409 0%, #31220c 52%, #4a3210 100%)",
    glow: "radial-gradient(circle at 50% 55%, rgba(217, 160, 50, 0.2), transparent 58%)",
  },
};

const DEFAULT_STAGE_THEME = {
  background: "linear-gradient(135deg, #120B0A 0%, #1d1413 52%, #2a1816 100%)",
  glow: "radial-gradient(circle at 65% 45%, rgba(217, 160, 50, 0.16), transparent 58%)",
};

/**
 * Polished Studio Presentation Stage wrapping Case Study visuals so they match
 * the editorial Work grid covers with theme-matched dark gradients, subtle grid,
 * crisp 1px window framing, and soft drop shadows.
 */
export function StudioStage({
  projectId,
  children,
}: {
  projectId: string;
  children: ReactNode;
}) {
  const theme = STAGE_THEMES[projectId] ?? DEFAULT_STAGE_THEME;

  return (
    <div
      className="relative w-full aspect-[16/10] max-h-[520px] rounded-2xl overflow-hidden p-4 md:p-7 border border-white/15 shadow-[0_24px_56px_-22px_rgba(18,11,10,0.5)] flex items-stretch justify-center"
      style={{ background: theme.background }}
    >
      {/* Subtle 32px white architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ambient theme glow + subtle warm gold/crimson editorial edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `${theme.glow}, radial-gradient(circle at 12% 14%, rgba(217, 160, 50, 0.12), transparent 44%), radial-gradient(circle at 88% 88%, rgba(142, 27, 18, 0.14), transparent 46%)`,
        }}
      />

      {/* Subtle inner rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/12"
      />

      {/* Framed Visual Window */}
      <div className="relative z-10 w-full h-full max-w-[960px] mx-auto rounded-xl overflow-hidden border border-white/15 bg-[#090A0E] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.78)]">
        {children}
      </div>
    </div>
  );
}

export function ChromeBar({
  title,
  tag,
  tagColor = "#FF8A4C",
}: {
  title: string;
  tag: string;
  tagColor?: string;
}) {
  return (
    <div className="relative z-10 flex items-center justify-between gap-2 px-3.5 py-2 bg-[#090A0E]/95 border-b border-white/10 shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/85" />
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] text-[#D7E2EA]/80 truncate">
          {title}
        </span>
      </div>
      <span
        className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap"
        style={{
          color: tagColor,
          borderColor: `${tagColor}55`,
          background: `${tagColor}16`,
        }}
      >
        {tag}
      </span>
    </div>
  );
}

export function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(215,226,234,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(215,226,234,0.12) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
  );
}

export function GenericFallbackVisual({
  id,
  title,
  subtitle,
}: {
  id: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="w-full h-full flex flex-col bg-[#0A090E] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 28% 28%, rgba(255,99,15,0.2), transparent 55%), radial-gradient(circle at 80% 78%, rgba(182,0,168,0.16), transparent 55%)",
        }}
      />
      <GridOverlay />
      <ChromeBar title={id} tag="PREVIEW" tagColor="#FF8A4C" />
      <div className="relative flex-1 min-h-0 p-4 flex flex-col items-start justify-end gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF8A4C]">
          Visual Asset
        </span>
        <p className="text-base sm:text-lg font-semibold text-white leading-snug">
          {title ?? id}
        </p>
        {subtitle && (
          <p className="text-xs text-[#D7E2EA]/65 line-clamp-2">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

interface VisualImageFrameProps {
  imageSrc?: string;
  alt: string;
  fallback: ReactNode;
  preferFallback?: boolean;
}

/**
 * Loads project screenshots lazily with async decoding and swaps seamlessly
 * to the bespoke dark-editorial fallback component if the asset is absent.
 */
export function VisualImageFrame({
  imageSrc,
  alt,
  fallback,
  preferFallback = false,
}: VisualImageFrameProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    imageSrc && !preferFallback ? "loading" : "error",
  );

  useEffect(() => {
    setStatus(imageSrc && !preferFallback ? "loading" : "error");
  }, [imageSrc, preferFallback]);

  return (
    <div className="relative w-full h-full bg-[#090A0E] overflow-hidden">
      {status !== "loaded" && <div className="w-full h-full">{fallback}</div>}

      {imageSrc && !preferFallback && status !== "error" && (
        <img
          src={imageSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          draggable={false}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) {
              setStatus("loaded");
            } else {
              setStatus("error");
            }
          }}
          onError={() => setStatus("error")}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            status === "loaded"
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          }`}
        />
      )}
    </div>
  );
}
