import type { ReactNode } from "react";
import type { VisualId } from "../../data/projects";
import { GenericFallbackVisual } from "./VisualChrome";
import { PyPathChart, PyPathMain, PyPathUi } from "./PyPathVisuals";
import { CambodiaChart, CambodiaMain, CambodiaUi } from "./CambodiaVisuals";
import {
  FloodPulseBot,
  FloodPulseChart,
  FloodPulseMain,
} from "./FloodPulseVisuals";
import { RedSkyApi, RedSkyBench, RedSkyMain } from "./RedSkyVisuals";
import { ShieldChart, ShieldMain, ShieldUi } from "./ShieldVisuals";
import { TrafficChart, TrafficMain, TrafficUi } from "./TrafficVisuals";
import { ExamChart, ExamMain, ExamUi } from "./ExamVisuals";
import {
  LabAngkor,
  LabAttendance,
  LabEdu,
  LabGraph,
  LabPm25,
} from "./LabVisuals";
import { BeijingMain, BeijingModels, BeijingPredict } from "./BeijingVisuals";

export { VisualImageFrame } from "./VisualChrome";

/**
 * Exact set of verified project image assets bundled in `/public/projects/`.
 * Visuals whose legacy `.webp` files contain baked-in unverified metrics or
 * outdated copy are excluded so they render their clean coded React/SVG views.
 */
export const AVAILABLE_PROJECT_IMAGES = new Set<string>([
  "/projects/floodpulse-bot.webp",
  "/projects/floodpulse-main.webp",
  "/projects/lab-angkor.webp",
  "/projects/lab-graph.webp",
  "/projects/redsky-api.webp",
  "/projects/redsky-bench.webp",
  "/projects/redsky-main.webp",
  "/projects/traffic-chart.webp",
  "/projects/traffic-main.webp",
  "/projects/traffic-ui.webp",
]);

export function resolveVisualImagePath(id: VisualId, imageSrc?: string): string {
  return imageSrc ?? `/projects/${id}.webp`;
}

export function renderFallbackVisual(
  id: VisualId,
  uid: string,
  title?: string,
  subtitle?: string,
): ReactNode {
  switch (id) {
    case "pypath-main":
      return <PyPathMain />;
    case "pypath-ui":
      return <PyPathUi />;
    case "pypath-chart":
      return <PyPathChart uid={uid} />;
    case "cambodia-main":
      return <CambodiaMain uid={uid} />;
    case "cambodia-chart":
      return <CambodiaChart />;
    case "cambodia-ui":
      return <CambodiaUi />;
    case "floodpulse-main":
      return <FloodPulseMain uid={uid} />;
    case "floodpulse-chart":
      return <FloodPulseChart uid={uid} />;
    case "floodpulse-bot":
      return <FloodPulseBot />;
    case "redsky-main":
      return <RedSkyMain uid={uid} />;
    case "redsky-bench":
      return <RedSkyBench />;
    case "redsky-api":
      return <RedSkyApi />;
    case "shield-main":
      return <ShieldMain uid={uid} />;
    case "shield-chart":
      return <ShieldChart />;
    case "shield-ui":
      return <ShieldUi />;
    case "traffic-main":
      return <TrafficMain />;
    case "traffic-chart":
      return <TrafficChart uid={uid} />;
    case "traffic-ui":
      return <TrafficUi />;
    case "exam-main":
      return <ExamMain />;
    case "exam-chart":
      return <ExamChart uid={uid} />;
    case "exam-ui":
      return <ExamUi />;
    case "lab-angkor":
      return <LabAngkor uid={uid} />;
    case "lab-edu":
      return <LabEdu uid={uid} />;
    case "lab-pm25":
      return <LabPm25 />;
    case "lab-graph":
      return <LabGraph />;
    case "lab-attendance":
      return <LabAttendance />;
    case "beijing-main":
      return <BeijingMain />;
    case "beijing-models":
      return <BeijingModels uid={uid} />;
    case "beijing-predict":
      return <BeijingPredict />;
    default:
      return <GenericFallbackVisual id={id} title={title} subtitle={subtitle} />;
  }
}
