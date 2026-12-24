import type { Project } from "./types";

export const courseOfAngkorProject: Project = {
  id: "course-of-angkor",
  name: "Course of Angkor",
  displayTitle: "COURSE OF ANGKOR",
  subtitle: "Scroll-Driven Historical Web Storytelling for the Khmer Empire",
  track: "Full-Stack & AI",
  category: "Interactive Web",
  monoMeta: "INTERACTIVE WEB · 2026",
  year: "2026",
  badge: "VITE SCROLL ENGINE",
  summary:
    "Scroll-driven historical web storytelling experience narrating the architectural and cultural legacy of the Khmer Angkor Empire (802–1431 CE), engineered with Vite.",
  problem:
    "Static historical articles fail to convey architectural scale, chronological momentum, and visual depth across modern desktop and mobile browsers.",
  architecture:
    "Lightweight Vite + TypeScript frontend mapping continuous scroll progress to layered chapter choreography, composited WebP artwork, and 60fps GPU-accelerated transitions.",
  highlights: [
    "Continuous scroll-mapped chapter transitions delivering fluid 60fps historical storytelling on desktop and mobile.",
    "Curated Angkor architectural artwork composited with responsive editorial overlays and clean typography.",
    "Zero-bloat Vite build architecture prioritizing fast first paint and smooth mobile touch scrolling.",
  ],
  metrics: [
    { label: "Timeline", value: "802–1431 CE" },
    { label: "Engine", value: "Vite Scroll Web" },
    { label: "Frame Budget", value: "60fps Composited" },
    { label: "Format", value: "Interactive Essay" },
  ],
  techStack: ["Vite", "TypeScript", "CSS Motion", "Responsive UI"],
  cover: {
    kicker: "VITE · SCROLL STORYTELLING",
    headline: ["COURSE OF", "ANGKOR"],
    stat: "Khmer Empire · 802–1431 CE",
    accent: "#F59E0B",
    bgGradient:
      "radial-gradient(circle at 24% 30%, rgba(217,119,6,0.3), transparent 55%), linear-gradient(135deg, #140F09 0%, #1F160C 56%, #0E0B08 100%)",
    device: "browser",
    coverVisualId: "lab-angkor",
    coverImageSrc: "/projects/lab-angkor.webp",
  },
  views: [
    {
      id: "lab-angkor",
      label: "Angkor Chapter Stage",
      caption:
        "Scroll-choreographed historical staging highlighting Khmer Angkor architectural eras.",
      imageSrc: "/projects/lab-angkor.webp",
    },
    {
      id: "lab-angkor",
      label: "Era Timeline",
      caption:
        "Continuous chapter progress mapping from 802 CE foundation through Angkor Wat.",
      imageSrc: "/projects/lab-angkor.webp",
    },
    {
      id: "lab-angkor",
      label: "Responsive Layout",
      caption:
        "Optimized WebP artwork decoding and reduced-motion accessibility fallback.",
      imageSrc: "/projects/lab-angkor.webp",
    },
  ],
  interactiveKind: "pipeline",
  pipelineStages: [
    {
      stage: "01 · Scroll Engine",
      headline: "Chapter Progress Choreography",
      detail:
        "Maps continuous scroll offsets to layered historical transitions at 60fps.",
      sampleOutput:
        '{ "era": "Angkor Wat · 1113 CE", "progress": 0.64, "fps": 60 }',
    },
    {
      stage: "02 · Visual Staging",
      headline: "Curated Artwork Compositing",
      detail:
        "Pairs high-resolution Angkor paintings with crisp narrative overlays.",
      sampleOutput:
        "ASSETS_LOADED: angkor-1..3.webp decoded · smooth mobile scroll",
    },
  ],
  liveUrl: "https://angkor-empire.vercel.app",
  embedDemo: true,
  repoUrl: "https://github.com/Yuth-rupp/Angkor-Empire",
};
