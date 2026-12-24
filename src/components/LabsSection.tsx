import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { allCaseStudyProjects, secondaryLabs } from "../data/projects";
import { SECONDARY_LABS_KM } from "../data/i18n/projectsKm";
import { useLanguage } from "../hooks/useLanguage";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";
import ProjectVisual from "./ProjectVisuals";
import Reveal from "./Reveal";

interface LabsSectionProps {
  onOpenProject?: (projectId: string) => void;
}

export default function LabsSection({ onOpenProject }: LabsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { motionPaused } = useMotionCapabilities();
  const { isKhmer } = useLanguage();
  const caseStudyIds = new Set(allCaseStudyProjects.map((p) => p.id));

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="labs"
      className="bg-cream text-ink py-20 sm:py-24 border-b-2 border-ink"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div className="space-y-1.5">
              <span className="inline-block -rotate-1 px-2.5 py-0.5 rounded-[5px] bg-ink text-gold text-[11.5px] font-bold uppercase tracking-wider">
                {isKhmer ? "បណ្ណសារ និងគំរូសាកល្បង" : "Archive & Prototypes"}
              </span>
              <h2 className="font-editorial font-extrabold text-[clamp(1.95rem,4.2vw,3.35rem)] tracking-[-0.03em] leading-[1.02] text-ink">
                {isKhmer ? "គម្រោងពិសោធន៍បន្ថែម" : "Labs & experiments"}
              </h2>
            </div>
            <p className="text-[15.5px] text-ink/75 max-w-[46ch]">
              {isKhmer
                ? `គម្រោងផ្តោតសំខាន់ចំនួន ${secondaryLabs.length} ផ្នែកប្រវត្តិសាស្ត្រអន្តរកម្ម ការវិភាគទិន្នន័យ ក្បួនដោះស្រាយក្រាហ្វ និងកម្មវិធីទូរស័ព្ទ។ ចុចលើជួរនីមួយៗដើម្បីមើលលម្អិត។`
                : `${secondaryLabs.length} focused builds in interactive storytelling, EDA, graph algorithms, and mobile rosters. Select any row to expand.`}
            </p>
          </div>
        </Reveal>

        <ul className="border-y-2 border-ink divide-y-2 divide-ink">
          {secondaryLabs.map((lab, idx) => {
            const isOpen = expandedId === lab.id;
            const panelId = `lab-panel-${lab.id}`;
            const km = isKhmer ? SECONDARY_LABS_KM[lab.id] : undefined;
            const category = km?.category ?? lab.category;
            const subtitle = km?.subtitle ?? lab.subtitle;
            const summary = km?.summary ?? lab.summary;
            const problem = km?.problem ?? lab.problem;
            const architecture = km?.architecture ?? lab.architecture;
            const highlights = km?.highlights ?? lab.highlights;
            const metrics = km?.metrics ?? lab.metrics;

            return (
              <li
                key={lab.id}
                className={`transition-colors ${
                  isOpen ? "bg-white/75" : "hover:bg-white/45"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(lab.id)}
                  className="w-full py-5 sm:py-6 grid grid-cols-12 gap-3 sm:gap-4 items-center text-left group px-2 sm:px-3"
                >
                  {/* Gold Numbering (01-04) inside Deep Ink stamp for crisp contrast */}
                  <span className="col-span-2 sm:col-span-1 flex items-center">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-[7px] bg-ink text-gold border-2 border-ink font-editorial font-extrabold text-[14px] tabular-nums shadow-[2px_2px_0_#8E1C13]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </span>

                  <span className="col-span-8 sm:col-span-6 font-editorial font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-ink group-hover:text-crimson transition-colors min-w-0 truncate">
                    {lab.name}
                  </span>

                  <span className="hidden sm:block sm:col-span-3 text-[14.5px] font-medium text-ink/75 truncate">
                    {category}
                  </span>

                  <span className="hidden sm:block sm:col-span-1 text-[14px] font-semibold text-crimson tabular-nums text-right">
                    {lab.year}
                  </span>

                  <span className="col-span-2 sm:col-span-1 flex justify-end">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-[7px] border-2 border-ink transition-colors ${
                        isOpen
                          ? "bg-crimson text-cream"
                          : "bg-white text-ink group-hover:bg-gold"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </span>
                </button>

                {/* Smooth Grid-Row Expand/Collapse Panel */}
                <div
                  id={panelId}
                  role="region"
                  aria-label={
                    isKhmer ? `ព័ត៌មានលម្អិត ${lab.name}` : `${lab.name} details`
                  }
                  className={`grid ${
                    motionPaused
                      ? ""
                      : "transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  } ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pt-2 px-2 sm:px-3 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                      <div className="lg:col-span-5">
                        <div className="aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-ink border-2 border-ink shadow-editorial">
                          <ProjectVisual
                            id={lab.visual}
                            imageSrc={lab.imageSrc}
                            alt={`${lab.name} — ${subtitle}`}
                            title={lab.name}
                            subtitle={subtitle}
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-5 min-w-0">
                        <p className="text-[16.5px] leading-[1.65] text-ink max-w-[66ch]">
                          {summary}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-ink/20">
                          <div>
                            <h3 className="font-editorial font-bold text-[15px] text-crimson mb-1">
                              {isKhmer ? "បញ្ហា" : "Problem"}
                            </h3>
                            <p className="text-[14.5px] leading-[1.65] text-ink/80">
                              {problem}
                            </p>
                          </div>
                          <div>
                            <h3 className="font-editorial font-bold text-[15px] text-crimson mb-1">
                              {isKhmer ? "ស្ថាបត្យកម្មប្រព័ន្ធ" : "Architecture"}
                            </h3>
                            <p className="text-[14.5px] leading-[1.65] text-ink/80">
                              {architecture}
                            </p>
                          </div>
                        </div>

                        <ul className="space-y-1.5 text-[14.5px] text-ink/85 list-disc pl-5 max-w-[66ch]">
                          {highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>

                        {/* Verified Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {lab.techStack.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-0.5 rounded-[5px] border border-ink/30 bg-cream text-ink text-[12px] font-semibold"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        {/* Metrics + Action Links */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-ink/20">
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-ink/80 tabular-nums">
                            {metrics.map((m) => (
                              <span key={m.label}>
                                <strong className="font-semibold text-ink">
                                  {m.label}:
                                </strong>{" "}
                                {m.value}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            {caseStudyIds.has(lab.id) && onOpenProject && (
                              <a
                                href={`#/work/${lab.id}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onOpenProject(lab.id);
                                }}
                                tabIndex={isOpen ? 0 : -1}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-white text-ink hover:bg-cream royal-press text-[13.5px] font-semibold whitespace-nowrap"
                              >
                                <span>{isKhmer ? "មើលលម្អិត" : "Case study"}</span>
                                <ArrowUpRight
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                            {lab.liveUrl && (
                              <a
                                href={lab.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={isOpen ? 0 : -1}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-gold text-ink hover:bg-gold-hover royal-press text-[13.5px] font-semibold whitespace-nowrap"
                              >
                                <span>{isKhmer ? "មើលផ្ទាល់" : "Live demo"}</span>
                                <ArrowUpRight
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                            <a
                              href={lab.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isOpen ? 0 : -1}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-ink text-cream hover:bg-crimson royal-press text-[13.5px] font-semibold whitespace-nowrap"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight
                                className="w-4 h-4"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
