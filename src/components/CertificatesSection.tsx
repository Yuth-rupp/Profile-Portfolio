import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  ShieldCheck,
  X,
} from "lucide-react";
import { CERTIFICATES, type CertificateCategory } from "../data/certificates";
import { CERTIFICATES_KM } from "../data/i18n/projectsKm";
import { useLanguage } from "../hooks/useLanguage";
import Reveal from "./Reveal";

const CATEGORIES: readonly CertificateCategory[] = [
  "All",
  "Data & SQL",
  "BI & Analytics",
  "AI & ML",
];

function WaxSealCrest() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 44"
      className="w-10 h-10 shrink-0 drop-shadow-[2px_2px_0_#140D0B]"
      fill="none"
    >
      <circle
        cx="22"
        cy="22"
        r="19"
        fill="#8E1C13"
        stroke="#140D0B"
        strokeWidth="2.5"
      />
      <circle
        cx="22"
        cy="22"
        r="13.5"
        stroke="#D9A032"
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M22 12 L24.5 19.5 L32 22 L24.5 24.5 L22 32 L19.5 24.5 L12 22 L19.5 19.5 Z"
        fill="#D9A032"
      />
    </svg>
  );
}

export default function CertificatesSection() {
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { isKhmer } = useLanguage();

  const categoryLabel = (cat: CertificateCategory) => {
    if (!isKhmer) return cat;
    if (cat === "All") return "ទាំងអស់";
    if (cat === "Data & SQL") return "ទិន្នន័យ & SQL";
    if (cat === "BI & Analytics") return "BI & វិភាគទិន្នន័យ";
    return "AI & ML";
  };

  const filtered = useMemo(() => {
    if (activeCategory === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const activeCert =
    selectedIndex !== null ? (filtered[selectedIndex] ?? null) : null;
  const activeCertKm =
    activeCert && isKhmer ? CERTIFICATES_KM[activeCert.id] : undefined;

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length,
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, filtered.length]);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length,
    );
  };

  return (
    <section
      id="certificates"
      className="scroll-mt-24 bg-cream text-ink py-20 sm:py-28 border-b-2 border-ink"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading & Category Filter */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b-2 border-ink">
            <div className="space-y-3">
              <span className="inline-block -rotate-1 px-3 py-0.5 rounded-[5px] bg-ink text-gold text-[11.5px] font-bold uppercase tracking-wider">
                {isKhmer ? "វិញ្ញាបនបត្របញ្ជាក់" : "Verified Credentials"}
              </span>
              <h2 className="font-editorial font-extrabold text-[clamp(2.2rem,5vw,4.5rem)] tracking-[-0.035em] leading-[0.98] text-ink">
                {isKhmer ? "វិញ្ញាបនបត្រ" : "Certificates"}
              </h2>
              <p className="text-[16.5px] leading-[1.65] text-ink/75 max-w-[54ch]">
                {isKhmer
                  ? "កម្មវិធីបណ្តុះបណ្តាលដែលបានបញ្ចប់លើផ្នែក SQL, Power BI និង Artificial Intelligence។ ចុចលើវិញ្ញាបនបត្រនីមួយៗដើម្បីមើលរូបភាពពេញ ឯកសារ PDF ឬតំណផ្ទៀងផ្ទាត់។"
                  : "Completed training in SQL, Power BI, and Artificial Intelligence. Select any certificate to inspect the full scan, PDF, or verification link."}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={
                isKhmer
                  ? "ច្រោះវិញ្ញាបនបត្រតាមប្រភេទ"
                  : "Filter certificates by category"
              }
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveCategory(cat);
                      setSelectedIndex(null);
                    }}
                    className={`px-4 py-2 rounded-[7px] border-2 border-ink text-[13.5px] font-semibold whitespace-nowrap transition-all ${
                      active
                        ? "bg-ink text-gold shadow-editorial-sm"
                        : "bg-white text-ink hover:bg-gold hover:text-ink"
                    }`}
                  >
                    {categoryLabel(cat)}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 2-Column Royal Medal & Wax-Seal Editorial Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 pt-10">
          {filtered.map((cert, idx) => {
            const km = isKhmer ? CERTIFICATES_KM[cert.id] : undefined;
            const title = km?.title ?? cert.title;
            const issuer = km?.issuer ?? cert.issuer;
            const category = km?.category ?? cert.category;
            const summary = km?.summary ?? cert.summary;

            return (
              <Reveal
                key={cert.id}
                delayMs={(idx % 2) * 70}
                className="min-w-0 h-full"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative w-full h-full text-left flex flex-col rounded-[16px] bg-white border-2 border-ink shadow-editorial hover:shadow-editorial-lg p-4 sm:p-5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson focus-visible:outline-offset-4"
                >
                  {/* Wax-Seal Crest mounted cleanly in top-right of thumbnail frame */}
                  <div className="relative w-full aspect-[16/11] bg-cream/80 rounded-[10px] overflow-hidden border-2 border-ink/20 p-3 sm:p-4">
                    <img
                      src={cert.imageSrc}
                      alt={`${title} — ${issuer}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute top-2.5 right-2.5">
                      <WaxSealCrest />
                    </div>
                  </div>

                  {/* Issuer & Date Stamps (Ink & Deep Red on White/Cream — strict contrast) */}
                  <div className="pt-5 flex-1 flex flex-col justify-between gap-3 w-full">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-[5px] border border-crimson/40 bg-crimson/10 text-crimson text-[12px] font-bold">
                          {issuer}
                        </span>
                        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-ink/75 tabular-nums">
                          <span>{category}</span>
                          <span aria-hidden="true" className="text-ink/35">
                            ·
                          </span>
                          <span className="px-2 py-0.5 rounded-[5px] bg-cream border border-ink/25 text-ink">
                            {cert.date}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-editorial font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-ink group-hover:text-crimson transition-colors leading-snug">
                        {title}
                      </h3>

                      <p className="text-[15px] leading-[1.6] text-ink/75 max-w-[60ch]">
                        {summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-ink/15 flex items-center justify-between text-[13px] font-semibold text-crimson">
                      <span>
                        {isKhmer ? "មើលរូបភាពពេញ & PDF" : "Inspect scan & PDF"}
                      </span>
                      <ExternalLink
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Large Certificate Preview Lightbox */}
      {activeCert && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCertKm?.title ?? activeCert.title}
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[94vh] flex flex-col bg-ink border-2 border-gold/60 rounded-[14px] overflow-hidden text-cream shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-cream/15">
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold text-gold tabular-nums">
                  {selectedIndex + 1} / {filtered.length}
                  <span aria-hidden="true" className="mx-2 text-cream/40">
                    ·
                  </span>
                  {activeCertKm?.issuer ?? activeCert.issuer}
                </p>
                <h3 className="font-editorial font-bold text-lg sm:text-xl text-cream truncate">
                  {activeCertKm?.title ?? activeCert.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-cream/35 text-[13.5px] font-semibold text-cream hover:border-gold hover:text-gold transition-colors whitespace-nowrap"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{isKhmer ? "ផ្ទៀងផ្ទាត់" : "Verify"}</span>
                  </a>
                )}

                <a
                  href={activeCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-cream/35 text-[13.5px] font-semibold text-cream hover:border-gold hover:text-gold transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>{isKhmer ? "បើក PDF" : "Open PDF"}</span>
                </a>

                <a
                  href={activeCert.pdfUrl}
                  download={`${activeCert.id}.pdf`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-gold text-ink hover:bg-gold-hover royal-press text-[13.5px] font-semibold whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{isKhmer ? "ទាញយក PDF" : "Download PDF"}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={
                    isKhmer ? "បិទការមើលវិញ្ញាបនបត្រ" : "Close certificate preview"
                  }
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-cream/25 text-cream hover:border-gold hover:text-gold transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex-1 bg-ink flex items-center justify-center p-4 sm:p-8 overflow-auto">
              {filtered.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={isKhmer ? "វិញ្ញាបនបត្រមុន" : "Previous certificate"}
                  className="absolute left-3 sm:left-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-[8px] bg-ink border-2 border-cream/35 text-cream hover:border-gold hover:text-gold transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              )}

              <img
                src={activeCert.imageSrc}
                alt={`${activeCertKm?.title ?? activeCert.title}`}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-[6px] bg-white border-2 border-gold/40"
              />

              {filtered.length > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={isKhmer ? "វិញ្ញាបនបត្របន្ទាប់" : "Next certificate"}
                  className="absolute right-3 sm:right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-[8px] bg-ink border-2 border-cream/35 text-cream hover:border-gold hover:text-gold transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 border-t border-cream/15 flex flex-wrap items-center justify-between gap-2 text-[14px] text-cream/80 tabular-nums">
              <span>
                {isKhmer ? `ចេញនៅថ្ងៃ ${activeCert.date}` : `Issued ${activeCert.date}`}
              </span>
              {activeCert.credentialId && (
                <span>
                  {isKhmer
                    ? `លេខកូដវិញ្ញាបនបត្រ: ${activeCert.credentialId}`
                    : `Credential ID: ${activeCert.credentialId}`}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
