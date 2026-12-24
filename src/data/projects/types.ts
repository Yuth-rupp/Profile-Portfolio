export type KnownVisualId =
  | "pypath-main"
  | "pypath-ui"
  | "pypath-chart"
  | "cambodia-main"
  | "cambodia-chart"
  | "cambodia-ui"
  | "floodpulse-main"
  | "floodpulse-chart"
  | "floodpulse-bot"
  | "redsky-main"
  | "redsky-bench"
  | "redsky-api"
  | "shield-main"
  | "shield-chart"
  | "shield-ui"
  | "traffic-main"
  | "traffic-chart"
  | "traffic-ui"
  | "exam-main"
  | "exam-chart"
  | "exam-ui"
  | "lab-angkor"
  | "lab-edu"
  | "lab-pm25"
  | "lab-graph"
  | "lab-attendance"
  | "beijing-main"
  | "beijing-models"
  | "beijing-predict";

export type VisualId = KnownVisualId | (string & {});

export type ProjectTrack = "Data Science & ML" | "Full-Stack & AI" | "Labs";

export type ProjectFilter = "All" | ProjectTrack;

export const PROJECT_FILTERS: ProjectFilter[] = [
  "All",
  "Data Science & ML",
  "Full-Stack & AI",
  "Labs",
];

export interface PipelineStage {
  stage: string;
  headline: string;
  detail: string;
  sampleOutput: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectVisualView {
  id: VisualId;
  label: string;
  caption: string;
  imageSrc: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectCoverConfig {
  kicker: string;
  headline: [string, string];
  stat: string;
  accent: string;
  bgGradient: string;
  device: "browser" | "mobile";
  coverVisualId: VisualId;
  coverImageSrc: string;
}

export type InteractiveKind =
  | "pypath"
  | "cambodia"
  | "floodpulse"
  | "redsky"
  | "pipeline";

export interface Project {
  id: string;
  name: string;
  displayTitle: string;
  subtitle: string;
  track: ProjectTrack;
  category: string;
  monoMeta: string;
  year: string;
  badge: string;
  featured?: boolean;
  summary: string;
  problem: string;
  role?: string;
  solution?: string;
  architecture: string;
  results?: string;
  limitations?: string;
  whatILearned?: string;
  highlights: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  cover: ProjectCoverConfig;
  views: [ProjectVisualView, ProjectVisualView, ProjectVisualView];
  realScreenshots?: ProjectScreenshot[];
  interactiveKind: InteractiveKind;
  pipelineStages?: PipelineStage[];
  liveUrl?: string;
  embedDemo?: boolean;
  repoUrl: string;
}

export interface SecondaryLab {
  id: string;
  name: string;
  subtitle: string;
  track: ProjectTrack;
  category: string;
  monoMeta: string;
  year: string;
  stack: string;
  visual: VisualId;
  imageSrc: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  pipelineStages: PipelineStage[];
  liveUrl?: string;
  embedDemo?: boolean;
  repoUrl: string;
}

export interface AchievementItem {
  id: string;
  eyebrow: string;
  title: string;
  detail: string;
  year: string;
}
