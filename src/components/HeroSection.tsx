import { ArrowDownRight, Download, Github, Mail } from "lucide-react";
import { PROFILE } from "../data/projects";
import { useLanguage } from "../hooks/useLanguage";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";
import MagneticControl from "./MagneticControl";
import PortraitCanvas from "./PortraitCanvas";

interface HeroSectionProps {
  onViewWork: () => void;
  onContact: () => void;
}

function StaggeredWord({
  text,
  startIndex = 0,
  reducedMotion,
  preserveClusters = false,
}: {
  text: string;
  startIndex?: number;
  reducedMotion: boolean;
  preserveClusters?: boolean;
}) {
  if (reducedMotion || preserveClusters) {
    return <span className="block">{text}</span>;
  }

  return (
    <span className="block" aria-label={text}>
      {Array.from(text).map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          aria-hidden="true"
          className="animate-letter-reveal"
          style={{ animationDelay: `${(startIndex + idx) * 34}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export default function HeroSection({
  onViewWork,
  onContact,
}: HeroSectionProps) {
  const { reducedMotion } = useMotionCapabilities();
  const { isKhmer } = useLanguage();

  return (
    <section
      id="top"
      className="editorial-grain relative bg-crimson text-cream pt-[82px] pb-12 sm:pt-[102px] sm:pb-20 lg:pt-[104px] lg:pb-16 border-b-2 border-ink overflow-hidden"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-center">
        {/* Left: Royal Gen-Z Editorial Masthead, Display Name, Handwritten Note & Tactile CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-6 lg:space-y-7 z-10 min-w-0">
          {/* Slightly tilted editorial issue tag (ink on cream for crisp contrast) */}
          <div className="pt-0.5 sm:pt-1">
            <span className="inline-block -rotate-[1.5deg] px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-[6px] bg-cream text-ink border-2 border-ink shadow-editorial-sm text-[11.5px] sm:text-[12px] font-semibold tracking-wide">
              {isKhmer
                ? "វិទ្យាសាស្ត្រទិន្នន័យ & ML · ភ្នំពេញ"
                : "Data Science & ML · Phnom Penh"}
            </span>
          </div>

          <h1
            className={
              isKhmer
                ? "font-editorial font-extrabold leading-[1.14] text-cream text-[clamp(2.35rem,8.4vw,6.2rem)]"
                : "font-editorial font-extrabold uppercase tracking-[-0.04em] leading-[0.87] text-cream text-[clamp(2.55rem,9.2vw,7.5rem)]"
            }
          >
            <StaggeredWord
              text={isKhmer ? "យូ ផាត់យុទ្ធ" : PROFILE.firstName}
              startIndex={0}
              reducedMotion={reducedMotion}
              preserveClusters={isKhmer}
            />
            {isKhmer ? (
              <span className="block mt-1 font-editorial font-bold tracking-[0.04em] text-[clamp(0.95rem,2.2vw,1.35rem)] text-gold/95">
                YOU PHATYUTH
              </span>
            ) : (
              <StaggeredWord
                text={PROFILE.lastName}
                startIndex={PROFILE.firstName.length + 1}
                reducedMotion={reducedMotion}
              />
            )}
          </h1>

          <div className="space-y-1.5 sm:space-y-2.5 max-w-[48ch]">
            <p className="text-[15.5px] sm:text-[18.5px] leading-[1.52] sm:leading-[1.6] text-cream/95">
              {isKhmer
                ? "និស្សិតឆ្នាំទី ៣ ផ្នែកវិទ្យាសាស្ត្រទិន្នន័យនៅភ្នំពេញ បង្កើតម៉ូដែល ML និងកម្មវិធីប្រើប្រាស់បានជាក់ស្តែង។"
                : "Year 3 Data Science student in Phnom Penh building ML models and apps that ship."}
            </p>

            {/* Handwritten Caveat margin note (1 of max 3-4 across site; gold on deep red) */}
            <p
              className={`font-hand font-bold leading-snug text-gold -rotate-[1.5deg] inline-flex items-center gap-2 pt-0.5 ${
                isKhmer
                  ? "text-[16px] sm:text-[19px]"
                  : "text-[21px] sm:text-[26px]"
              }`}
            >
              <span>
                {isKhmer
                  ? "ម៉ូដែល និងកម្មវិធីពិត — បង្កើតដើម្បីប្រើជាក់ស្តែង"
                  : "real models & apps — built to ship"}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 36 18"
                className="w-7 h-3.5 sm:w-8 sm:h-4 text-gold shrink-0"
                fill="none"
              >
                <path
                  d="M2 12C11 13 21 10 31 4M31 4L24 3.5M31 4L28.5 10.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </p>
          </div>

          {/* Primary tactile magazine buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-0.5 sm:pt-1">
            <MagneticControl>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onViewWork();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-[8px] bg-gold text-ink hover:bg-gold-hover royal-press font-semibold text-[14.5px] sm:text-[15px] whitespace-nowrap"
              >
                <span>{isKhmer ? "មើលស្នាដៃ" : "View work"}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </MagneticControl>

            <MagneticControl>
              <a
                href={PROFILE.cvUrl}
                download="You_Phatyuth_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-[8px] bg-cream text-ink hover:bg-white royal-press font-semibold text-[14.5px] sm:text-[15px] whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isKhmer ? "ទាញយក CV" : "Download CV"}</span>
              </a>
            </MagneticControl>
          </div>

          {/* Subtle secondary links (GitHub + Contact) */}
          <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 pt-0.5 sm:pt-1 text-[14px] sm:text-[14.5px] font-medium text-cream/90">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-gold underline-offset-4 hover:underline decoration-gold transition-colors whitespace-nowrap"
            >
              <Github className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <span aria-hidden="true" className="text-gold/60 select-none">
              ·
            </span>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onContact();
              }}
              className="inline-flex items-center gap-1.5 hover:text-gold underline-offset-4 hover:underline decoration-gold transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>{isKhmer ? "ទំនាក់ទំនង" : "Contact"}</span>
            </a>
          </div>
        </div>

        {/* Right: Double-Lined Royal Gold Poster Portrait + Rotating Seal + Floating Status Cards */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end min-w-0">
          <PortraitCanvas />
        </div>
      </div>
    </section>
  );
}
