import { useEffect, useRef } from "react";
import { Brain, MapPin, Zap } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";
import { usePhnomPenhClock } from "../hooks/usePhnomPenhClock";

export default function PortraitCanvas() {
  const { allowInteractiveMotion } = useMotionCapabilities();
  const { isKhmer } = useLanguage();
  const clock = usePhnomPenhClock();
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const tiltRafRef = useRef<number>(0);
  const tiltTargetRef = useRef({ rx: 0, ry: 0, ax: 0, ay: 0, active: false });
  const tiltCurrentRef = useRef({ rx: 0, ry: 0, ax: 0, ay: 0 });

  // Reset inline 3D transform immediately if motion is paused or touch device is active
  useEffect(() => {
    if (!allowInteractiveMotion) {
      if (tiltRafRef.current) {
        window.cancelAnimationFrame(tiltRafRef.current);
        tiltRafRef.current = 0;
      }
      tiltTargetRef.current = { rx: 0, ry: 0, ax: 0, ay: 0, active: false };
      tiltCurrentRef.current = { rx: 0, ry: 0, ax: 0, ay: 0 };
      if (frameRef.current) frameRef.current.style.transform = "";
      if (auraRef.current) auraRef.current.style.transform = "";
    }
  }, [allowInteractiveMotion]);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current) {
        window.cancelAnimationFrame(tiltRafRef.current);
      }
    };
  }, []);

  const startTiltLoop = () => {
    if (tiltRafRef.current) return;

    const tick = () => {
      const frame = frameRef.current;
      const aura = auraRef.current;
      if (!frame) {
        tiltRafRef.current = 0;
        return;
      }

      const t = tiltTargetRef.current;
      const c = tiltCurrentRef.current;
      const ease = 0.14;

      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.ax += (t.ax - c.ax) * ease;
      c.ay += (t.ay - c.ay) * ease;

      frame.style.transform = `perspective(960px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
      if (aura) {
        aura.style.transform = `translate3d(${c.ax.toFixed(1)}px, ${c.ay.toFixed(1)}px, 0)`;
      }

      const settled =
        !t.active &&
        Math.abs(c.rx) < 0.03 &&
        Math.abs(c.ry) < 0.03 &&
        Math.abs(c.ax) < 0.1 &&
        Math.abs(c.ay) < 0.1;

      if (settled) {
        frame.style.transform = "";
        if (aura) aura.style.transform = "";
        tiltRafRef.current = 0;
      } else {
        tiltRafRef.current = window.requestAnimationFrame(tick);
      }
    };

    tiltRafRef.current = window.requestAnimationFrame(tick);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowInteractiveMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    tiltTargetRef.current = {
      rx: (0.5 - py) * 7.5,
      ry: (px - 0.5) * 7.5,
      ax: (0.5 - px) * 14,
      ay: (0.5 - py) * 12,
      active: true,
    };

    startTiltLoop();
  };

  const handlePointerLeave = () => {
    if (!allowInteractiveMotion) return;
    tiltTargetRef.current = { rx: 0, ry: 0, ax: 0, ay: 0, active: false };
    startTiltLoop();
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full max-w-[430px] flex flex-col items-center lg:items-end select-none"
    >
      {/* Top Padded Poster Stage: compact on <sm so face is clearly visible on first screen at 390px */}
      <div className="relative w-full max-w-[208px] sm:max-w-[372px] pt-3 sm:pt-5 px-2 sm:px-4">
        {/* Warm-Gold Ambient Radial Aura behind the poster */}
        <div
          ref={auraRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <div
            className="w-full h-full rounded-full blur-3xl animate-gold-aura"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(217, 160, 50, 0.34) 0%, rgba(217, 160, 50, 0.10) 48%, transparent 74%)",
            }}
          />
        </div>

        {/* Corner Sticker Tag (Top-Left, positioned on frame border — never covers face) */}
        <div className="absolute top-0.5 sm:top-1 left-0 z-30 animate-float-slow">
          <div className="-rotate-2 rounded-[7px] sm:rounded-[8px] bg-ink border-2 border-gold shadow-editorial-sm px-2 py-1 sm:px-3 sm:py-1.5 flex items-center gap-1 sm:gap-1.5">
            <Brain className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span className="text-[10px] sm:text-[11.5px] font-semibold text-gold whitespace-nowrap">
              {isKhmer ? "ឆ្នាំទី ៣ · RUPP" : "Year 3 · RUPP"}
            </span>
          </div>
        </div>

        {/* Round Rotating SVG Circular Seal Sticker (Top-Right corner of frame) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 right-0 sm:top-0 z-30 w-[64px] h-[64px] sm:w-[98px] sm:h-[98px]"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full drop-shadow-[3px_3px_0_#140D0B]"
          >
            <defs>
              <path
                id="royalSealTextPath"
                d="M 60, 60 m -39, 0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0"
              />
            </defs>
            {/* Cream stamp base with crisp ink outline */}
            <circle
              cx="60"
              cy="60"
              r="56"
              fill="#FFF6E8"
              stroke="#140D0B"
              strokeWidth="3"
            />
            <circle
              cx="60"
              cy="60"
              r="28"
              fill="none"
              stroke="#8E1C13"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            {/* Rotating text ring (GPU transform: rotate only) */}
            <g className="animate-seal-spin" style={{ transformOrigin: "60px 60px" }}>
              <text
                fill="#140D0B"
                fontSize="9.8"
                fontWeight="700"
                letterSpacing="2.25"
                fontFamily="Inter, sans-serif"
              >
                <textPath href="#royalSealTextPath" startOffset="0%">
                  OPEN TO WORK · PHNOM PENH ·
                </textPath>
              </text>
            </g>
            {/* Center crimson 4-point editorial star */}
            <path
              d="M60 45 L63.8 56.2 L75 60 L63.8 63.8 L60 75 L56.2 63.8 L45 60 L56.2 56.2 Z"
              fill="#8E1C13"
            />
          </svg>
        </div>

        {/* Hanging Poster Sway Layer (rotate -1.5deg to 1.5deg, smooth 6s infinite) */}
        <div className="relative z-10 animate-poster-sway">
          {/* Desktop Mouse-Tilt Layer (disabled on touch and when motion is paused) */}
          <div
            ref={frameRef}
            className="will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Double-Lined Royal Gold Editorial Poster Frame */}
            <div className="p-1.5 sm:p-2 rounded-[12px] sm:rounded-[14px] bg-ink border-2 border-gold shadow-[6px_6px_0_#140D0B] sm:shadow-[7px_7px_0_#140D0B]">
              <div className="p-1 sm:p-1.5 rounded-[8px] sm:rounded-[9px] border border-gold/85 bg-ink">
                <div className="relative w-full aspect-[4/5] rounded-[5px] overflow-hidden bg-crimson-deep">
                  <img
                    src="/jack.jpg"
                    alt={
                      isKhmer
                        ? "រូបភាព យូ ផាត់យុទ្ធ — និស្សិតវិទ្យាសាស្ត្រទិន្នន័យ និង Machine Learning"
                        : "Portrait of You Phatyuth wearing a dark embroidered coat against a deep crimson backdrop"
                    }
                    draggable={false}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Status Cards docked cleanly below frame in normal flow:
          never cover the face, never collide with each other, and never get clipped at 1440x900 */}
      <div className="relative z-20 mt-5 w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Status Card 1: Live Phnom Penh Clock (Ink & Deep Red on Warm Cream — strict contrast) */}
        <div className="animate-float-mid">
          <div className="-rotate-[1deg] rounded-[10px] bg-cream border-2 border-ink shadow-editorial px-3.5 py-2.5 text-left">
            <div className="flex items-center gap-1.5">
              <MapPin
                className="w-3.5 h-3.5 text-crimson shrink-0"
                aria-hidden="true"
              />
              <span className="text-[12.5px] font-semibold text-ink whitespace-nowrap">
                {isKhmer ? "ភ្នំពេញ, កម្ពុជា" : "Phnom Penh, KH"}
              </span>
            </div>
            <p className="mt-0.5 pl-5 font-mono text-[11.5px] font-semibold text-crimson tabular-nums whitespace-nowrap">
              {clock.formatted}
            </p>
          </div>
        </div>

        {/* Status Card 2: Availability (Royal Gold & Warm Cream on Deep Ink) */}
        <div className="animate-float-alt">
          <div className="rotate-[1deg] rounded-[10px] bg-ink border-2 border-gold shadow-editorial px-3.5 py-2.5 text-left">
            <div className="flex items-center gap-1.5">
              <Zap
                className="w-3.5 h-3.5 text-gold shrink-0"
                aria-hidden="true"
              />
              <span className="text-[12.5px] font-semibold text-gold whitespace-nowrap">
                {isKhmer ? "ទំនេរសម្រាប់ការងារ" : "Available"}
              </span>
            </div>
            <p className="mt-0.5 text-[11.5px] text-cream/90 whitespace-nowrap truncate">
              {isKhmer
                ? "បើកទទួលឱកាស Data/ML"
                : "Open for Data/ML Opportunities"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
