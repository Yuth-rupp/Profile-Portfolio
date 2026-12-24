import { useEffect, useRef, useState } from "react";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";
import {
  ExamPlatformCover,
  SilverShieldCover,
  TradeAnalyticsCover,
} from "./covers/CoversPartOne";
import {
  CourseOfAngkorCover,
  FloodPulseCover,
  PyPathCover,
  RedSkyCover,
  TrafficIntelCover,
} from "./covers/CoversPartTwo";
import { BeijingCover } from "./covers/BeijingCover";

interface ProjectCoverProps {
  id: string;
}

function renderCoverById(id: string) {
  switch (id) {
    case "silver-shield":
      return <SilverShieldCover />;
    case "online-exam":
      return <ExamPlatformCover />;
    case "cambodia-economic-trade":
      return <TradeAnalyticsCover />;
    case "floodpulse-ai":
      return <FloodPulseCover />;
    case "redsky-86":
      return <RedSkyCover />;
    case "traffic-intel":
      return <TrafficIntelCover />;
    case "pypath":
      return <PyPathCover />;
    case "beijing-air-quality":
      return <BeijingCover />;
    case "course-of-angkor":
      return <CourseOfAngkorCover />;
    default:
      return <PyPathCover />;
  }
}

/**
 * Pure React + CSS + SVG 800x500 responsively scaled cover dispatcher
 * wrapped in a lightweight IntersectionObserver that toggles `.cover-in-view`
 * ONLY while visible on screen (respecting global data-motion="paused" & prefers-reduced-motion).
 */
export default function ProjectCover({ id }: ProjectCoverProps) {
  const { motionPaused } = useMotionCapabilities();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (motionPaused) {
      setInView(false);
      return;
    }

    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [motionPaused]);

  return (
    <div
      ref={wrapperRef}
      className={`w-full ${inView && !motionPaused ? "cover-in-view" : ""}`}
    >
      {renderCoverById(id)}
    </div>
  );
}
