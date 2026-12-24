import { useEffect, useRef } from "react";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";

/**
 * Ultra-subtle trailing warm-gold ambient glow tracking the desktop cursor.
 * Zero pointer interference; disabled on touch, low-spec, and reduced-motion devices.
 */
export default function PointerGlow() {
  const { allowInteractiveMotion } = useMotionCapabilities();
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!allowInteractiveMotion) return;
    const el = glowRef.current;
    if (!el) return;

    let targetX = -400;
    let targetY = -400;
    let curX = -400;
    let curY = -400;
    let visible = false;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      el.style.transform = `translate3d(${(curX - 128).toFixed(1)}px, ${(curY - 128).toFixed(1)}px, 0)`;

      if (
        Math.abs(targetX - curX) > 0.3 ||
        Math.abs(targetY - curY) > 0.3
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        curX = targetX;
        curY = targetY;
        el.style.opacity = "1";
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [allowInteractiveMotion]);

  if (!allowInteractiveMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-30 w-64 h-64 rounded-full blur-3xl pointer-events-none bg-amber-500/5 mix-blend-screen opacity-0 transition-opacity duration-300 will-change-transform"
    />
  );
}
