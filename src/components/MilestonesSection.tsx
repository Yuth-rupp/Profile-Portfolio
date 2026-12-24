import { ACHIEVEMENTS } from "../data/projects";
import { ACHIEVEMENTS_KM } from "../data/i18n/projectsKm";
import { useLanguage } from "../hooks/useLanguage";
import Reveal from "./Reveal";

function RoyalWaxMedal({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="w-11 h-11 shrink-0 drop-shadow-[2px_2px_0_#0A0504]"
      fill="none"
    >
      {/* Ribbon tails */}
      <path d="M16 32 L13 46 L20 42 L23 46 L23 33 Z" fill="#8E1C13" />
      <path d="M32 32 L35 46 L28 42 L25 46 L25 33 Z" fill="#6B130C" />
      {/* Wax seal / scalloped gold medal disc */}
      <circle
        cx="24"
        cy="20"
        r="15"
        fill={index % 2 === 0 ? "#8E1C13" : "#140D0B"}
        stroke="#D9A032"
        strokeWidth="2.5"
      />
      <circle
        cx="24"
        cy="20"
        r="10.5"
        stroke="#D9A032"
        strokeWidth="1"
        strokeDasharray="2.5 2.5"
      />
      {/* Center 4-point royal star */}
      <path
        d="M24 12.5 L26 18 L31.5 20 L26 22 L24 27.5 L22 22 L16.5 20 L22 18 Z"
        fill="#D9A032"
      />
    </svg>
  );
}

export default function MilestonesSection() {
  const { isKhmer } = useLanguage();

  return (
    <section
      id="milestones"
      className="editorial-grain overflow-hidden bg-ink text-cream py-20 sm:py-28 border-b-2 border-gold/40"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-cream/15">
            <div className="space-y-2">
              <span className="inline-block -rotate-1 px-3 py-0.5 rounded-[5px] bg-crimson text-cream border-2 border-gold/70 text-[11.5px] font-bold uppercase tracking-wider">
                {isKhmer
                  ? "កិត្តិយស និងការទទួលស្គាល់"
                  : "Royal Honors & Recognition"}
              </span>
              <h2 className="font-editorial font-extrabold text-[clamp(2.1rem,4.6vw,3.9rem)] tracking-[-0.035em] leading-[1.02] text-cream">
                {isKhmer ? "បទពិសោធន៍ និងសមិទ្ធផល" : "Experience & milestones"}
              </h2>
            </div>
            <p className="text-[16px] leading-[1.65] text-cream/75 max-w-[44ch]">
              {isKhmer
                ? "ការប្រកួតប្រជែង កម្មវិធីសិក្សា និងការទទួលស្គាល់ពីស្នាដៃវិទ្យាសាស្ត្រទិន្នន័យ និង AI ក្នុងសាកលវិទ្យាល័យ។"
                : "Competitions, programs, and recognitions from university data science and applied AI work."}
            </p>
          </div>
        </Reveal>

        {/* Royal Medal & Wax-Seal Card Grid */}
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const km = isKhmer ? ACHIEVEMENTS_KM[item.id] : undefined;
            const eyebrow = km?.eyebrow ?? item.eyebrow;
            const title = km?.title ?? item.title;
            const detail = km?.detail ?? item.detail;

            return (
              <Reveal key={item.id} delayMs={idx * 70} className="min-w-0">
                <li className="h-full list-none rounded-[16px] bg-[#1C1210] border-2 border-gold/55 hover:border-gold p-6 sm:p-7 shadow-[5px_5px_0_#0A0504] flex flex-col justify-between gap-6 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <RoyalWaxMedal index={idx} />
                      <span className="text-[11.5px] font-mono font-semibold uppercase tracking-[0.12em] text-gold leading-snug">
                        {eyebrow}
                      </span>
                    </div>

                    {/* Year Stamp */}
                    <span
                      className={`shrink-0 px-3 py-1 rounded-[6px] bg-gold text-ink border-2 border-ink shadow-editorial-sm font-editorial font-extrabold text-[15px] tabular-nums ${
                        idx % 2 === 0 ? "rotate-2" : "-rotate-2"
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-cream/15">
                    <h3 className="font-editorial font-extrabold text-2xl tracking-[-0.02em] text-cream leading-snug">
                      {title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.6] text-cream/80">
                      {detail}
                    </p>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
