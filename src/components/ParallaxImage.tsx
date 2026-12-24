import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";

interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  offsetPx?: number;
}

export default function ParallaxImage({
  children,
  className = "",
  offsetPx = 22,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { allowInteractiveMotion } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offsetPx, offsetPx]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {allowInteractiveMotion ? (
        <motion.div
          style={{ y }}
          className="w-full h-[112%] -mt-[6%] will-change-transform"
        >
          {children}
        </motion.div>
      ) : (
        <div className="w-full h-full">{children}</div>
      )}
    </div>
  );
}
