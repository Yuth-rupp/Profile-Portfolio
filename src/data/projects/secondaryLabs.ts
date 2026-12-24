import type { SecondaryLab } from "./types";

export const secondaryLabs: SecondaryLab[] = [
  {
    id: "course-of-angkor",
    name: "Course of Angkor",
    subtitle: "Scroll-Driven Historical Web Storytelling for the Khmer Empire",
    track: "Labs",
    category: "Interactive Web",
    monoMeta: "INTERACTIVE WEB · 2026",
    year: "2026",
    stack: "Vite · TypeScript · CSS Motion",
    visual: "lab-angkor",
    imageSrc: "/projects/lab-angkor.webp",
    summary:
      "Scroll-driven historical web storytelling experience narrating the architectural and cultural legacy of the Khmer Angkor Empire (802–1431 CE), engineered with Vite.",
    problem:
      "Static historical articles fail to convey architectural scale, chronological momentum, and visual depth across modern desktop and mobile browsers.",
    architecture:
      "Lightweight Vite + TypeScript frontend mapping continuous scroll progress to layered chapter choreography, composited WebP artwork, and smooth GPU-accelerated transitions.",
    highlights: [
      "Continuous scroll-mapped chapter transitions narrating Khmer Angkor architectural eras from 802 to 1431 CE.",
      "Curated Angkor architectural artwork paired with responsive editorial overlays and reduced-motion accessibility.",
    ],
    metrics: [
      { label: "Timeline", value: "802–1431 CE" },
      { label: "Format", value: "Interactive Essay" },
    ],
    techStack: ["Vite", "TypeScript", "CSS Motion", "Responsive UI"],
    pipelineStages: [
      {
        stage: "01 · Scroll Engine",
        headline: "Chapter Progress Choreography",
        detail:
          "Maps continuous scroll offsets to layered historical transitions across desktop and mobile.",
        sampleOutput:
          '{ "era": "Angkor Wat · 1113 CE", "chapter": "active" }',
      },
      {
        stage: "02 · Visual Staging",
        headline: "Curated Artwork Compositing",
        detail:
          "Pairs Angkor architectural visuals with crisp responsive narrative overlays.",
        sampleOutput:
          "ASSETS_LOADED: chapter visuals decoded · reduced-motion aware",
      },
    ],
    liveUrl: "https://angkor-empire.vercel.app",
    repoUrl: "https://github.com/Yuth-rupp/Angkor-Empire",
  },
  {
    id: "education-analytics",
    name: "Education Analytics",
    subtitle: "25-Province Enrollment & Literacy Exploration Dashboard",
    track: "Labs",
    category: "Exploratory Data Science",
    monoMeta: "STREAMLIT EDA · 2026",
    year: "2026",
    stack: "Python · Streamlit",
    visual: "lab-edu",
    imageSrc: "/projects/lab-edu.webp",
    summary:
      "Interactive Streamlit analytics dashboard uncovering multi-year enrollment and literacy patterns across all 25 Cambodian provinces.",
    problem:
      "Public education tables hide regional trends inside static spreadsheets.",
    architecture:
      "Pandas cleaning pipeline paired with a custom-styled Streamlit UI and dynamic provincial slicing.",
    highlights: [
      "Normalized multi-year regional CSV tables into a zero-null Pandas analytical dataframe covering all 25 provinces.",
      "Custom-styled Streamlit views enabling cohort progression comparisons and interactive provincial filters.",
    ],
    metrics: [
      { label: "Coverage", value: "25 Provinces" },
      { label: "Interface", value: "Custom Streamlit" },
    ],
    techStack: ["Python", "Pandas", "NumPy", "Streamlit", "Custom CSS"],
    pipelineStages: [
      {
        stage: "01 · Data Pipeline",
        headline: "Multi-Year Provincial Normalization",
        detail:
          "Cleans raw CSV education indicators and calculates cohort progression metrics.",
        sampleOutput: "PANDAS_DF: 25 provinces · 0 missing KPI rows",
      },
      {
        stage: "02 · Interactive EDA",
        headline: "Dynamic Streamlit Dashboard",
        detail:
          "Filterable charts with custom dark/light CSS styling for midterm presentation.",
        sampleOutput:
          '{ "tier": "Secondary", "provinces": 25, "status": "LIVE_EDA" }',
      },
    ],
    repoUrl: "https://github.com/Yuth-rupp",
  },
  {
    id: "tourism-graph-recommender",
    name: "Tourism Graph Recommender",
    subtitle: "From-Scratch Python Hash Tables, Trees & Weighted Graph Router",
    track: "Labs",
    category: "Algorithms & DSA",
    monoMeta: "PYTHON DSA · 2026",
    year: "2026",
    stack: "Python · Hash / Graph",
    visual: "lab-graph",
    imageSrc: "/projects/lab-graph.webp",
    summary:
      "Custom Python Hash Tables, Trees, and Weighted Graphs for Phnom Penh landmark indexing and shortest multi-stop tourism routing.",
    problem:
      "Understanding algorithmic time complexity and graph pathfinding requires implementing core structures from first principles.",
    architecture:
      "Pure-Python CSV-backed DSA engine delivering O(1) landmark lookups and Dijkstra-based shortest itineraries.",
    highlights: [
      "Engineered custom Hash Tables, Trees, and Weighted Graphs in pure Python without external graph libraries.",
      "Loads Phnom Penh landmark datasets from CSV to recommend optimal multi-stop sightseeing routes.",
    ],
    metrics: [
      { label: "Lookup", value: "O(1) Hash Table" },
      { label: "Routing", value: "Weighted Graph" },
    ],
    techStack: ["Python", "Hash Tables", "Trees", "Weighted Graphs", "CSV"],
    pipelineStages: [
      {
        stage: "01 · Index Build",
        headline: "CSV Landmark Hash Table",
        detail:
          "Parses Phnom Penh landmark coordinates and categories into a custom chained hash map.",
        sampleOutput: "HASH_INDEX: 48 landmarks indexed · load_factor=0.62",
      },
      {
        stage: "02 · Path Solver",
        headline: "Shortest Multi-Stop Itinerary",
        detail:
          "Computes optimal walking and transit routes across weighted city edges.",
        sampleOutput:
          "ROUTE: Wat Phnom -> National Museum -> Royal Palace (3.1 km)",
      },
    ],
    repoUrl: "https://github.com/Yuth-rupp",
  },
  {
    id: "school-attendance-flutter",
    name: "School Attendance Flutter App",
    subtitle: "Feature-First Cross-Platform Mobile Roster & Attendance Tracker",
    track: "Labs",
    category: "Mobile Engineering",
    monoMeta: "FLUTTER & DART · 2026",
    year: "2026",
    stack: "Flutter · Dart",
    visual: "lab-attendance",
    imageSrc: "/projects/lab-attendance.webp",
    summary:
      "Modular feature-first Flutter mobile application for daily classroom attendance, student rosters, and structured reporting.",
    problem:
      "Paper attendance sheets slow down classroom roll-calls and make longitudinal student absence tracking error-prone.",
    architecture:
      "Clean feature-first Dart architecture separating auth, roster state, attendance logs, and summary reports into isolated layers.",
    highlights: [
      "Structured feature-first Flutter modules isolating authentication, class rosters, attendance capture, and reports.",
      "Fast tap-to-mark roll-call workflow designed for reliable mobile usability on campus.",
    ],
    metrics: [
      { label: "Architecture", value: "Feature-First Dart" },
      { label: "Platform", value: "iOS & Android" },
    ],
    techStack: ["Flutter", "Dart", "Mobile UI", "State Architecture"],
    pipelineStages: [
      {
        stage: "01 · Feature Layers",
        headline: "Modular Dart Folder Structure",
        detail:
          "Isolates auth, rosters, attendance capture, and reporting into independent feature packages.",
        sampleOutput: "lib/features/{auth, rosters, attendance, reports} · OK",
      },
      {
        stage: "02 · Daily Roll-Call",
        headline: "Fast Classroom Attendance Sync",
        detail:
          "Marks Present, Late, or Excused states in one tap with structured daily summaries.",
        sampleOutput:
          '{ "class": "DS-Y3-M1", "present": 36, "absent": 2, "synced": true }',
      },
    ],
    repoUrl: "https://github.com/Yuth-rupp",
  },
];
