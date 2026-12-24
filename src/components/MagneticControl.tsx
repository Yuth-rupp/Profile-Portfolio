import { useRef, useState, type ReactNode } from "react";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";

interface MagneticControlProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export default function MagneticControl({
  children,
  className = "",
  strength = 0.24,
}: MagneticControlProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { allowInteractiveMotion } = useMotionCapabilities();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowInteractiveMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, dx * strength)),
      y: Math.max(-7, Math.min(7, dy * strength)),
    });
  };

  const handlePointerLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
        transform: allowInteractiveMotion
          ? `translate3d(${offset.x}px, ${offset.y}px, 0)`
          : "none",
      }}
    >
      {children}
    </div>
  );
}
