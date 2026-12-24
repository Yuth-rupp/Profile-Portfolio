import type { Project } from "./types";
import { pypathProject } from "./pypath";
import { cambodiaEconomicTradeProject } from "./cambodiaEconomicTrade";
import { floodpulseAiProject } from "./floodpulseAi";
import { redsky86Project } from "./redsky86";
import { onlineExamProject } from "./onlineExam";
import { silverShieldProject } from "./silverShield";
import { trafficIntelProject } from "./trafficIntel";
import { beijingAirQualityProject } from "./beijingAirQuality";
import { courseOfAngkorProject } from "./courseOfAngkor";
import { secondaryLabs } from "./secondaryLabs";

export * from "./types";
export { PROFILE, ACHIEVEMENTS } from "./profile";
export { secondaryLabs, courseOfAngkorProject, beijingAirQualityProject };

/**
 * Ordered 8 flagship projects displayed in the 2-column editorial showcase.
 * To add a future project:
 * 1. Create `src/data/projects/<slug>.ts`
 * 2. Add a coded cover in `src/components/covers/` and wire it in `ProjectCover.tsx`
 * 3. Add the export to this array.
 */
export const projects: Project[] = [
  pypathProject,
  cambodiaEconomicTradeProject,
  floodpulseAiProject,
  redsky86Project,
  onlineExamProject,
  silverShieldProject,
  trafficIntelProject,
  beijingAirQualityProject,
];

/**
 * All full case study projects (including Course of Angkor after moving to Labs)
 * so existing `#/work/<slug>` routes never break.
 */
export const allCaseStudyProjects: Project[] = [
  ...projects,
  courseOfAngkorProject,
];
