import { useLanguage } from "../hooks/useLanguage";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";

const MARQUEE_ROW_ONE = [
  "Python",
  "TensorFlow / Keras",
  "scikit-learn",
  "Pandas",
  "NumPy",
  "LightGBM",
  "XGBoost",
  "CatBoost",
  "LSTM & RF",
  "SHAP",
  "Power BI",
  "Gemini AI API",
  "Pyodide WASM",
  "GitHub Actions",
] as const;

const MARQUEE_ROW_TWO = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Vite",
  "Express",
  "FastAPI",
  "Pydantic",
  "PHP",
  "Laravel 12/13",
  "Flutter",
  "Dart",
  "PostgreSQL",
  "MySQL",
  "SQLite",
  "IndexedDB",
  "PWA",
  "Vercel",
] as const;

export default function ToolMarquee() {
  const { motionPaused } = useMotionCapabilities();
  const { isKhmer } = useLanguage();

  return (
    <section
      aria-label={isKhmer ? "ឧបករណ៍ និងបច្ចេកវិទ្យា" : "Tools and technologies"}
      className="editorial-grain bg-ink text-cream border-b-2 border-gold/40 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
        <div className="space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          {/* Row 1: Moving Left — pauses on hover and via global Pause motion toggle */}
          <div className="marquee-row overflow-hidden py-1">
            <div
              className={`marquee-track items-center gap-3 ${motionPaused ? "is-paused" : ""}`}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-3 pr-3 shrink-0"
                >
                  {MARQUEE_ROW_ONE.map((tool, idx) => (
                    <span
                      key={`${dup}-${tool}`}
                      className={`inline-flex items-center px-4 py-1.5 rounded-[8px] border-2 border-gold/55 bg-ink-soft text-[13.5px] font-semibold text-cream shadow-[2px_2px_0_#0A0504] hover:border-gold hover:text-gold transition-colors whitespace-nowrap ${
                        idx % 2 === 0 ? "-rotate-[1deg]" : "rotate-[1deg]"
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Moving Right — pauses on hover and via global Pause motion toggle */}
          <div className="marquee-row overflow-hidden py-1">
            <div
              className={`marquee-track-reverse items-center gap-3 ${motionPaused ? "is-paused" : ""}`}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-3 pr-3 shrink-0"
                >
                  {MARQUEE_ROW_TWO.map((tool, idx) => (
                    <span
                      key={`${dup}-${tool}`}
                      className={`inline-flex items-center px-4 py-1.5 rounded-[8px] border-2 border-cream/25 bg-crimson/25 text-[13.5px] font-semibold text-gold shadow-[2px_2px_0_#0A0504] hover:border-gold hover:bg-crimson/40 transition-colors whitespace-nowrap ${
                        idx % 2 === 0 ? "rotate-[1deg]" : "-rotate-[1deg]"
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
