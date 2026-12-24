import { useEffect, useRef, type ReactNode } from "react";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
}

/**
 * 60fps CSS-variable & requestAnimationFrame 3D perspective tilt wrapper
 * with moving warm-gold specular light sheen and hover border glow.
 * Automatically disabled on touch devices, low-spec devices, and reduced-motion.
 */
export default function TiltCard({
  children,
  className = "",
  maxTiltDeg = 5,
}: TiltCardProps) {
  const { allowInteractiveMotion } = useMotionCapabilities();
  const outerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const targetRef = useRef({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });
  const currentRef = useRef({ rx: 0, ry: 0, mx: 50, my: 50 });

  useEffect(() => {
    if (!allowInteractiveMotion) {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
      targetRef.current = { rx: 0, ry: 0, mx: 50, my: 50, hovered: false };
      currentRef.current = { rx: 0, ry: 0, mx: 50, my: 50 };
      if (outerRef.current) {
        outerRef.current.style.transform = "";
      }
    }
  }, [allowInteractiveMotion]);

  useEffect(() => {
    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const startLoop = () => {
    if (frameRef.current) return;

    const tick = () => {
      const el = outerRef.current;
      if (!el) {
        frameRef.current = 0;
        return;
      }

      const t = targetRef.current;
      const c = currentRef.current;
      const ease = 0.16;

      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.mx += (t.mx - c.mx) * 0.22;
      c.my += (t.my - c.my) * 0.22;

      const scale = t.hovered ? 1.015 : 1;
      el.style.transform = `perspective(1000px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) scale3d(${scale}, ${scale}, 1)`;
      el.style.setProperty("--mouse-x", `${c.mx.toFixed(1)}%`);
      el.style.setProperty("--mouse-y", `${c.my.toFixed(1)}%`);

      const settled =
        !t.hovered &&
        Math.abs(c.rx) < 0.03 &&
        Math.abs(c.ry) < 0.03;

      if (settled) {
        el.style.transform = "";
        frameRef.current = 0;
      } else {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };

    frameRef.current = window.requestAnimationFrame(tick);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowInteractiveMotion || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    targetRef.current = {
      rx: (0.5 - py) * (maxTiltDeg * 2),
      ry: (px - 0.5) * (maxTiltDeg * 2),
      mx: px * 100,
      my: py * 100,
      hovered: true,
    };

    startLoop();
  };

  const handlePointerLeave = () => {
    if (!allowInteractiveMotion) return;
    targetRef.current = {
      rx: 0,
      ry: 0,
      mx: 50,
      my: 50,
      hovered: false,
    };
    startLoop();
  };

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt-card relative rounded-[20px] transition-[box-shadow] duration-300 will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}

      {/* Moving warm-gold specular sheen & subtle border illumination on desktop hover */}
      {allowInteractiveMotion && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(217, 160, 50, 0.2), transparent 62%)",
              mixBlendMode: "screen",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-[20px] ring-1 ring-inset ring-gold/0 group-hover:ring-gold/40 transition-all duration-300"
          />
        </>
      )}
    </div>
  );
}
