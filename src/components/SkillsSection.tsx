import { useLanguage } from "../hooks/useLanguage";
import Reveal from "./Reveal";

interface StackGroup {
  index: string;
  title: string;
  titleKm: string;
  summary: string;
  summaryKm: string;
  stickerTone: "white" | "ink" | "crimson";
  skills: string[];
}

const STACK_GROUPS: readonly StackGroup[] = [
  {
    index: "01",
    title: "Data Science & ML",
    titleKm: "វិទ្យាសាស្ត្រទិន្នន័យ & ML",
    summary:
      "Statistical preprocessing, tabular ensembles, time-series models, and explainable evaluation.",
    summaryKm:
      "ការសម្អាតទិន្នន័យស្ថិតិ ម៉ូដែល Ensembles ការព្យាករណ៍តាមពេលវេលា និងការវាយតម្លៃម៉ូដែលច្បាស់លាស់។",
    stickerTone: "white",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "LightGBM",
      "XGBoost",
      "CatBoost",
      "LSTM / Deep Learning",
      "SHAP",
      "Power BI",
      "Excel",
    ],
  },
  {
    index: "02",
    title: "Full-Stack & Mobile",
    titleKm: "Full-Stack & កម្មវិធីទូរស័ព្ទ",
    summary:
      "Typed web interfaces, backend inference APIs, and cross-platform mobile applications.",
    summaryKm:
      "ផ្ទាំងគេហទំព័រអន្តរកម្ម API ព្យាករណ៍ Backend និងកម្មវិធីទូរស័ព្ទប្រើបានគ្រប់ប្រព័ន្ធ។",
    stickerTone: "ink",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
      "FastAPI",
      "Pydantic",
      "PHP",
      "Laravel 12/13",
      "Flutter",
      "Dart",
    ],
  },
  {
    index: "03",
    title: "AI, Databases & Cloud",
    titleKm: "AI, មូលដ្ឋានទិន្នន័យ & Cloud",
    summary:
      "Browser-native WebAssembly runtimes, relational storage, offline persistence, and deployment.",
    summaryKm:
      "ការដំណើរការ WebAssembly ក្នុង Browser មូលដ្ឋានទិន្នន័យ ការរក្សាទុក Offline និងការដាក់ផ្សាយលើ Cloud។",
    stickerTone: "crimson",
    skills: [
      "Gemini AI API",
      "Pyodide WASM",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "IndexedDB",
      "PWA",
      "Vercel",
      "Railway",
      "Git & GitHub",
    ],
  },
];

function getStickerClass(tone: StackGroup["stickerTone"]): string {
  if (tone === "ink") {
    return "bg-ink text-cream border-2 border-ink hover:text-gold";
  }
  if (tone === "crimson") {
    return "bg-crimson text-cream border-2 border-ink hover:bg-ink hover:text-gold";
  }
  return "bg-white text-ink border-2 border-ink hover:bg-gold hover:text-ink";
}

export default function SkillsSection() {
  const { isKhmer } = useLanguage();

  return (
    <section
      id="stack"
      className="scroll-mt-24 bg-cream text-ink py-20 sm:py-28 border-b-2 border-ink overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 overflow-x-clip">
        <Reveal className="pb-10 border-b-2 border-ink flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-editorial font-extrabold text-[clamp(2.2rem,5vw,4.5rem)] tracking-[-0.035em] leading-[0.98] text-ink">
            {isKhmer ? "ជំនាញបច្ចេកទេស" : "Stack"}
          </h2>
          <p className="text-[15.5px] text-ink/75 max-w-[44ch]">
            {isKhmer
              ? "ឧបករណ៍ផលិតផលពិតសម្រាប់ម៉ូដែល ML គេហទំព័រ Full-Stack កម្មវិធីទូរស័ព្ទ និងការដាក់ផ្សាយ។"
              : "Production tools across modeling, full-stack web, mobile, and deployment—grouped by how they ship."}
          </p>
        </Reveal>

        <div className="space-y-6 pt-10">
          {STACK_GROUPS.map((group, groupIdx) => (
            <Reveal
              key={group.index}
              delayMs={groupIdx * 70}
              className="min-w-0"
            >
              <div className="rounded-[16px] bg-white/85 border-2 border-ink shadow-editorial p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start min-w-0">
                <div className="lg:col-span-5 flex items-start gap-4 min-w-0">
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-[9px] bg-ink text-gold border-2 border-ink shadow-[3px_3px_0_#8E1C13] font-editorial font-extrabold text-[16px] tabular-nums shrink-0 ${
                      groupIdx % 2 === 0 ? "-rotate-2" : "rotate-2"
                    }`}
                  >
                    {group.index}
                  </span>
                  <div className="space-y-1.5 min-w-0">
                    <h3 className="font-editorial font-extrabold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.12] text-ink break-words">
                      {isKhmer ? group.titleKm : group.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-ink/75 max-w-[44ch]">
                      {isKhmer ? group.summaryKm : group.summary}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 min-w-0">
                  <ul className="flex flex-wrap gap-2.5 sm:gap-3 min-w-0">
                    {group.skills.map((skill) => (
                      <li key={skill} className="min-w-0 max-w-full">
                        <span
                          className={`inline-flex items-center px-3.5 py-2 rounded-[8px] text-[14px] sm:text-[15px] font-semibold transition-colors duration-150 break-words max-w-full ${getStickerClass(group.stickerTone)}`}
                        >
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
