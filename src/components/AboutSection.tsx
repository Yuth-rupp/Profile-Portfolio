import { useRef, useState, type ReactNode } from "react";
import { Compass, Pause, Play, Sparkles, Volume2, VolumeX } from "lucide-react";
import { PROFILE } from "../data/projects";
import { useLanguage } from "../hooks/useLanguage";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";
import { usePhnomPenhClock } from "../hooks/usePhnomPenhClock";
import { AURA_PLAYLIST } from "./MusicPlayer";
import Reveal from "./Reveal";

interface AboutSectionProps {
  isMusicPlaying: boolean;
  isMusicMuted: boolean;
  currentTrackIndex: number;
  onToggleMusic: () => void;
}

const PROCESS_STEPS_EN = [
  {
    number: "01",
    tag: "Data Audit",
    title: "Collect and clean",
    description:
      "Audit raw CSVs, sensors, and schemas to strip anomalies before any modeling begins.",
  },
  {
    number: "02",
    tag: "Benchmarks",
    title: "Model and validate",
    description:
      "Benchmark baselines, check statistical assumptions, and verify holdout metrics.",
  },
  {
    number: "03",
    tag: "Full-Stack",
    title: "Build API and UI",
    description:
      "Wrap validated logic in typed backends and clear, responsive web or mobile interfaces.",
  },
  {
    number: "04",
    tag: "Production",
    title: "Ship live",
    description:
      "Deploy to production with automated checks, offline durability, and readable documentation.",
  },
] as const;

const PROCESS_STEPS_KM = [
  {
    number: "01",
    tag: "ត្រួតពិនិត្យទិន្នន័យ",
    title: "ប្រមូល និងសម្អាត",
    description:
      "ពិនិត្យឯកសារ CSV សេនស័រ និងរចនាសម្ព័ន្ធទិន្នន័យ ដើម្បីដកភាពមិនប្រក្រតីមុនពេលចាប់ផ្តើមបង្កើតម៉ូដែល។",
  },
  {
    number: "02",
    tag: "ការប្រៀបធៀប",
    title: "បង្កើតម៉ូដែល និងផ្ទៀងផ្ទាត់",
    description:
      "ប្រៀបធៀបម៉ូដែលមូលដ្ឋាន ពិនិត្យលក្ខខណ្ឌស្ថិតិ និងផ្ទៀងផ្ទាត់លទ្ធផលលើទិន្នន័យសាកល្បង។",
  },
  {
    number: "03",
    tag: "Full-Stack",
    title: "អភិវឌ្ឍ API និងផ្ទាំង UI",
    description:
      "រៀបចំតក្កវិជ្ជាដែលបានផ្ទៀងផ្ទាត់ទៅជា Backend និងកម្មវិធីគេហទំព័រ ឬទូរស័ព្ទដែលងាយស្រួលប្រើ។",
  },
  {
    number: "04",
    tag: "ការដាក់ផ្សាយ",
    title: "ដាក់ឱ្យប្រើប្រាស់ផ្ទាល់",
    description:
      "ដាក់ផ្សាយលើប្រព័ន្ធពិតជាមួយការតេស្តស្វ័យប្រវត្តិ ភាពធន់នឹងអ៊ីនធឺណិត និងឯកសារពន្យល់ច្បាស់លាស់។",
  },
] as const;

const FOCUS_AREAS_EN = [
  {
    tag: "Time-Series",
    detail:
      "Multi-station environmental forecasting, STL decomposition, seasonal diagnostics, and horizon-decay audits.",
  },
  {
    tag: "LSTM & RF",
    detail:
      "Comparing tree ensembles against recurrent sequence networks across regime shifts and AQI severity bands.",
  },
  {
    tag: "Full-Stack AI",
    detail:
      "Pairing Python/FastAPI and Express inference pipelines with responsive React/TypeScript interfaces and Gemini assistants.",
  },
  {
    tag: "Edge Deployment",
    detail:
      "Offline-first Pyodide WebAssembly execution, IndexedDB persistence, and deterministic client-side fallbacks on Vercel.",
  },
] as const;

const FOCUS_AREAS_KM = [
  {
    tag: "Time-Series",
    detail:
      "ការព្យាករណ៍បរិស្ថានពហុស្ថានីយ, STL decomposition, ការវិភាគតាមរដូវ និងការត្រួតពិនិត្យកំហុសតាមរយៈពេល។",
  },
  {
    tag: "LSTM & RF",
    detail:
      "ការប្រៀបធៀបម៉ូដែល Tree Ensembles ជាមួយបណ្តាញ Recurrent (LSTM) តាមកម្រិតភាពធ្ងន់ធ្ងរនៃ AQI។",
  },
  {
    tag: "Full-Stack AI",
    detail:
      "ការភ្ជាប់ Python/FastAPI និង Express API ជាមួយផ្ទាំង React/TypeScript និងជំនួយការ Gemini API។",
  },
  {
    tag: "Edge Deployment",
    detail:
      "ការដំណើរការ Python លើ Browser ដោយ Pyodide WebAssembly, IndexedDB និងប្រព័ន្ធ Fallback រឹងមាំលើ Vercel។",
  },
] as const;

const EQ_BARS = [
  { duration: "0.78s", delay: "0s", resting: "h-2" },
  { duration: "0.62s", delay: "0.14s", resting: "h-3" },
  { duration: "0.92s", delay: "0.28s", resting: "h-2.5" },
  { duration: "0.68s", delay: "0.08s", resting: "h-3.5" },
  { duration: "0.86s", delay: "0.22s", resting: "h-2" },
  { duration: "0.72s", delay: "0.34s", resting: "h-3" },
  { duration: "0.82s", delay: "0.18s", resting: "h-2" },
] as const;

function CollageCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { allowInteractiveMotion } = useMotionCapabilities();
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!allowInteractiveMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`group/collage relative rounded-[16px] overflow-hidden min-w-0 transition-colors duration-200 ${className}`}
    >
      {allowInteractiveMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/collage:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(217, 160, 50, 0.14), transparent 64%)",
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function AboutSection({
  isMusicPlaying,
  isMusicMuted,
  currentTrackIndex,
  onToggleMusic,
}: AboutSectionProps) {
  const clock = usePhnomPenhClock();
  const { isKhmer } = useLanguage();
  const [activeFocusIdx, setActiveFocusIdx] = useState(0);
  const track = AURA_PLAYLIST[currentTrackIndex] ?? AURA_PLAYLIST[0];
  const isAudioActive = isMusicPlaying && !isMusicMuted;
  const focusAreas = isKhmer ? FOCUS_AREAS_KM : FOCUS_AREAS_EN;
  const processSteps = isKhmer ? PROCESS_STEPS_KM : PROCESS_STEPS_EN;
  const activeFocus = focusAreas[activeFocusIdx] ?? focusAreas[0];

  return (
    <section
      id="about"
      className="editorial-grain scroll-mt-24 bg-ink text-cream py-20 sm:py-28 border-b-2 border-gold/40 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-cream/15">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="font-editorial font-extrabold text-[clamp(2.2rem,5vw,4.5rem)] tracking-[-0.035em] leading-[0.98] text-cream">
                {isKhmer ? "អំពីខ្ញុំ" : "About"}
              </h2>
              {/* Caveat handwritten accent (#3 of max 3-4 across site; gold on ink) */}
              <span
                className={`font-hand font-bold text-gold -rotate-[1.5deg] inline-block ${
                  isKhmer
                    ? "text-[17px] sm:text-[20px]"
                    : "text-[25px] sm:text-[28px]"
                }`}
              >
                {isKhmer ? "កំណត់ត្រាពីភ្នំពេញ" : "notes from Phnom Penh"}
              </span>
            </div>
            <p className="text-[16px] text-cream/75 max-w-[44ch]">
              {isKhmer
                ? "ផ្សារភ្ជាប់ភាពត្រឹមត្រូវផ្នែកស្ថិតិ ជាមួយវិស្វកម្មសូហ្វវែរស្អាតច្បាស់លាស់ពីរាជធានីភ្នំពេញ។"
                : "Bridging statistical rigor and clean software engineering from Phnom Penh."}
            </p>
          </div>
        </Reveal>

        {/* Editorial Magazine Collage Spread */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Card 1 (Main Magazine Spread): Real Bio, Student Track & Goals */}
          <Reveal className="md:col-span-7 lg:col-span-8 flex min-w-0">
            <CollageCard className="w-full p-6 sm:p-8 flex flex-col justify-between gap-8 bg-gradient-to-br from-[#201310] via-[#170e0c] to-[#2c110d] border-2 border-gold/55 shadow-[6px_6px_0_#0A0504]">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-block -rotate-1 px-3 py-1 rounded-[6px] bg-cream text-ink border-2 border-ink shadow-editorial-sm text-[11.5px] font-bold uppercase tracking-wider">
                    {isKhmer ? "ប្រវត្តិ និងទិសដៅ" : "Profile & Direction"}
                  </span>
                  <span className="font-mono text-[12px] text-gold/90">
                    {isKhmer ? "ឆ្នាំទី ៣ · RUPP" : "Year 3 · RUPP"}
                  </span>
                </div>

                <h3 className="font-editorial font-extrabold text-[clamp(1.7rem,3.3vw,2.85rem)] tracking-[-0.03em] leading-[1.12] text-cream max-w-[22ch]">
                  {isKhmer
                    ? "បំប្លែងទិន្នន័យស្មុគស្មាញ ទៅជាឧបករណ៍ដែលមនុស្សប្រើប្រាស់បានពិតប្រាកដ។"
                    : "Turning complex data into tools people actually use."}
                </h3>

                {isKhmer ? (
                  <p className="text-[16px] sm:text-[17px] leading-[1.75] text-cream/90 max-w-[60ch]">
                    ខ្ញុំជានិស្សិតឆ្នាំទី ៣ ផ្នែក{" "}
                    <span className="text-gold font-semibold">
                      វិទ្យាសាស្ត្រទិន្នន័យ (Data Science)
                    </span>{" "}
                    នៅភ្នំពេញ ដែលបង្កើតម៉ូដែល{" "}
                    <span className="text-gold font-semibold">
                      Machine Learning
                    </span>{" "}
                    និងកម្មវិធី Full-Stack ពីដំណាក់កាលដំបូង។ ម៉ូដែលមិនគួរនៅជាប់តែក្នុង Notebook ទេ — ខ្ញុំនាំយកដំណើរការចាប់ពីការរៀបចំទិន្នន័យឆៅ រហូតដល់{" "}
                    <span className="text-gold font-semibold">
                      ប្រព័ន្ធដាក់ផ្សាយប្រើប្រាស់ផ្ទាល់
                    </span>
                    ។
                  </p>
                ) : (
                  <p className="text-[16.5px] sm:text-[17.5px] leading-[1.65] text-cream/90 max-w-[60ch]">
                    I&apos;m a third-year{" "}
                    <span className="text-gold font-semibold">Data Science</span>{" "}
                    student in Phnom Penh building{" "}
                    <span className="text-gold font-semibold">
                      machine learning
                    </span>{" "}
                    models and full-stack software from scratch. Models
                    shouldn&apos;t stay trapped inside notebooks—I take raw data
                    ingestion all the way to{" "}
                    <span className="text-gold font-semibold">
                      live deployed systems
                    </span>
                    .
                  </p>
                )}
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-cream/15 text-[14.5px]">
                <div className="min-w-0">
                  <dt className="text-cream/60 text-[12.5px] uppercase tracking-wider font-semibold">
                    {isKhmer ? "កម្មវិធីសិក្សា" : "Program"}
                  </dt>
                  <dd className="text-cream font-semibold mt-1">
                    {isKhmer
                      ? "វិទ្យាសាស្ត្រទិន្នន័យ ឆ្នាំទី ៣ (វេនព្រឹក)"
                      : PROFILE.degree}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-cream/60 text-[12.5px] uppercase tracking-wider font-semibold">
                    {isKhmer ? "ភាពទំនេរសម្រាប់ការងារ" : "Availability"}
                  </dt>
                  <dd className="text-gold font-semibold mt-1">
                    {isKhmer
                      ? "បើកទទួលការងារ Entry-Level Data Analyst, ML Engineering និងវេនរសៀល/ល្ងាចនៅភ្នំពេញ"
                      : PROFILE.availability}
                  </dd>
                </div>
              </dl>
            </CollageCard>
          </Reveal>

          {/* Card 2 (Warm Cream Magazine Postcard): Phnom Penh Live Dispatch */}
          <Reveal
            delayMs={70}
            className="md:col-span-5 lg:col-span-4 flex min-w-0"
          >
            <div className="relative w-full rounded-[16px] bg-cream text-ink border-2 border-ink shadow-[6px_6px_0_#D9A032] p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden min-w-0">
              {/* Subtle Coordinate Grid Backdrop (crimson on cream — crisp editorial print) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 180"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14]"
                preserveAspectRatio="xMidYMid slice"
              >
                {[30, 60, 90, 120, 150].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="0"
                    y1={y}
                    x2="280"
                    y2={y}
                    stroke="#8E1C13"
                    strokeWidth="0.7"
                    strokeDasharray="3 4"
                  />
                ))}
                {[40, 90, 140, 190, 240].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="180"
                    stroke="#8E1C13"
                    strokeWidth="0.7"
                    strokeDasharray="3 4"
                  />
                ))}
                <circle
                  cx="202"
                  cy="74"
                  r="34"
                  fill="none"
                  stroke="#8E1C13"
                  strokeWidth="1.2"
                />
                <circle
                  cx="202"
                  cy="74"
                  r="14"
                  fill="none"
                  stroke="#8E1C13"
                  strokeWidth="1.2"
                />
                <circle cx="202" cy="74" r="3.5" fill="#8E1C13" />
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[5px] bg-ink text-gold text-[11px] font-bold uppercase tracking-wider">
                  <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isKhmer ? "ទីតាំង" : "Location"}</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-ink/70 tabular-nums">
                  11.5564° N · 104.9282° E
                </span>
              </div>

              <div className="relative z-10 space-y-2 py-2">
                <p className="font-editorial font-extrabold text-2xl sm:text-[1.75rem] leading-tight text-ink">
                  {isKhmer
                    ? "រស់នៅ និងធ្វើការនៅភ្នំពេញ, កម្ពុជា"
                    : "Based in Phnom Penh, Cambodia"}
                </p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-crimson tabular-nums tracking-tight">
                  {clock.compact}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t-2 border-ink/15 flex items-center justify-between gap-2 text-[13px] font-medium">
                <span className="text-ink/80 truncate">{clock.dayPhase}</span>
                <span className="font-mono text-[11.5px] font-bold text-crimson shrink-0">
                  ICT · UTC+7
                </span>
              </div>
            </div>
          </Reveal>

          {/* Card 3 (Sound Collage Tile): Active Sound Vibe synced with music player */}
          <Reveal
            delayMs={90}
            className="md:col-span-5 lg:col-span-4 flex min-w-0"
          >
            <CollageCard className="w-full p-6 sm:p-7 flex flex-col justify-between gap-6 bg-[#1C1210] border-2 border-cream/20 hover:border-gold/55 shadow-[5px_5px_0_#0A0504]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.14em] text-gold">
                  {isAudioActive ? (
                    <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{isKhmer ? "បរិយាកាសតន្ត្រី" : "Sound Vibe"}</span>
                </span>
                <span className="font-mono text-[11px] text-cream/65">
                  {isAudioActive
                    ? isKhmer
                      ? "កំពុងចាក់"
                      : "Playing"
                    : isKhmer
                      ? "បានផ្អាក"
                      : "Muted / Off"}
                </span>
              </div>

              {/* Equalizer Bars — dormant when muted/off, live bounce when playing */}
              <div
                aria-hidden="true"
                className="h-16 rounded-[10px] bg-black/35 border border-cream/15 px-4 flex items-end justify-center gap-2.5 pb-3"
              >
                {EQ_BARS.map((bar, idx) => (
                  <span
                    key={idx}
                    className={`w-2 rounded-full transition-all duration-300 ${
                      isAudioActive
                        ? "h-10 bg-gradient-to-t from-crimson via-gold to-amber-200 animate-eq-bar"
                        : `${bar.resting} bg-cream/25`
                    }`}
                    style={
                      isAudioActive
                        ? {
                            animationDuration: bar.duration,
                            animationDelay: bar.delay,
                          }
                        : undefined
                    }
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-cream/15">
                <div className="min-w-0">
                  <p className="text-[14.5px] font-semibold text-cream truncate">
                    {track.title}
                  </p>
                  <p className="text-[12.5px] text-cream/65 truncate">
                    {track.artist}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-label={
                    isMusicPlaying
                      ? isKhmer
                        ? "ផ្អាកភ្លេង"
                        : "Pause portfolio soundtrack"
                      : isKhmer
                        ? "ចាក់ភ្លេង"
                        : "Play portfolio soundtrack"
                  }
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-gold text-ink hover:bg-gold-hover royal-press shrink-0"
                >
                  {isMusicPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </CollageCard>
          </Reveal>

          {/* Card 4 (Horizontal Spread): Currently Exploring / Focus Area */}
          <Reveal
            delayMs={120}
            className="md:col-span-7 lg:col-span-8 flex min-w-0"
          >
            <CollageCard className="w-full p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#1C1210] border-2 border-cream/20 hover:border-gold/55 shadow-[5px_5px_0_#0A0504]">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.14em] text-gold">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isKhmer
                      ? "កំពុងសិក្សាបន្ថែម · ចំណុចផ្តោត"
                      : "Currently Exploring · Focus Area"}
                  </span>
                </span>
                <h3 className="font-editorial font-bold text-2xl sm:text-[1.75rem] tracking-[-0.025em] text-cream">
                  {isKhmer
                    ? "អ្វីដែលខ្ញុំកំពុងផ្តោតអភិវឌ្ឍនាពេលបច្ចុប្បន្ន"
                    : "Where my engineering energy goes right now"}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {focusAreas.map((area, idx) => {
                  const selected = idx === activeFocusIdx;
                  return (
                    <button
                      key={area.tag}
                      type="button"
                      onClick={() => setActiveFocusIdx(idx)}
                      onMouseEnter={() => setActiveFocusIdx(idx)}
                      className={`px-4 py-2 rounded-[8px] border-2 text-[13.5px] font-semibold transition-all duration-150 whitespace-nowrap ${
                        idx % 2 === 0 ? "-rotate-[1deg]" : "rotate-[1deg]"
                      } ${
                        selected
                          ? "bg-gold text-ink border-ink shadow-[3px_3px_0_#0A0504]"
                          : "bg-ink text-cream border-cream/25 hover:border-gold hover:text-gold"
                      }`}
                    >
                      {area.tag}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-cream/15 min-h-[56px]">
                <p className="text-[15.5px] leading-[1.65] text-cream/85 max-w-[66ch]">
                  <strong className="text-gold font-semibold">
                    {activeFocus.tag}:
                  </strong>{" "}
                  {activeFocus.detail}
                </p>
              </div>
            </CollageCard>
          </Reveal>
        </div>

        {/* 4-Step "How I Work" Royal Card Sequence */}
        <div className="pt-12 border-t border-cream/15">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-9">
              <h3 className="font-editorial font-extrabold text-2xl sm:text-3xl tracking-[-0.025em] text-cream">
                {isKhmer ? "របៀបធ្វើការរបស់ខ្ញុំ" : "How I work"}
              </h3>
              <span className="text-[14px] text-cream/70">
                {isKhmer
                  ? "ចាប់ពីទិន្នន័យឆៅ រហូតដល់កម្មវិធីដំណើរការផ្ទាល់"
                  : "From raw dataset to live deployed software"}
              </span>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 65} className="min-w-0">
                <li className="h-full rounded-[14px] bg-[#1D1210] border-2 border-gold/45 hover:border-gold p-5 sm:p-6 shadow-[4px_4px_0_#0A0504] flex flex-col justify-between gap-5 list-none transition-colors">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      {/* Numbered Royal Badge */}
                      <span
                        className={`inline-flex items-center justify-center w-11 h-11 rounded-[9px] bg-gold text-ink border-2 border-ink shadow-editorial-sm font-editorial font-extrabold text-[17px] tabular-nums ${
                          idx % 2 === 0 ? "-rotate-2" : "rotate-2"
                        }`}
                      >
                        {step.number}
                      </span>

                      <span
                        className={`px-2.5 py-0.5 rounded-[5px] border border-cream/25 bg-ink text-cream/85 text-[11px] font-semibold tracking-wide ${
                          isKhmer ? "" : "uppercase"
                        } ${
                          idx % 2 === 0 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"
                        }`}
                      >
                        {step.tag}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-editorial font-extrabold text-xl text-cream">
                        {step.title}
                      </h4>
                      <p className="text-[15px] leading-[1.65] text-cream/80">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
