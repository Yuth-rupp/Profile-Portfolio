import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X, ZoomIn } from "lucide-react";
import { projects, type Project } from "../data/projects";
import { getLocalizedProject } from "../data/i18n/projectsKm";
import { useLanguage } from "../hooks/useLanguage";
import ProjectVisual from "./ProjectVisuals";
import { StudioStage } from "./visuals/VisualChrome";

interface CaseStudyPageProps {
  project: Project;
  onBack: () => void;
  onOpenProject: (projectId: string) => void;
}

function dedupeEyebrowParts(parts: string[]): string[] {
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase().replace(/\s+/g, "");
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(trimmed);
    }
  }
  return unique;
}

export default function CaseStudyPage({
  project: rawProject,
  onBack,
  onOpenProject,
}: CaseStudyPageProps) {
  const { isKhmer } = useLanguage();
  const project = getLocalizedProject(rawProject, isKhmer);
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const realScreenshots = project.realScreenshots ?? [];
  const hasRealScreenshots = realScreenshots.length > 0;
  const activeLightboxShot =
    lightboxIdx !== null ? realScreenshots[lightboxIdx] ?? null : null;

  useEffect(() => {
    setActiveViewIdx(0);
    setLightboxIdx(null);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [project.id]);

  useEffect(() => {
    if (lightboxIdx === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIdx(null);
      } else if (event.key === "ArrowRight" && realScreenshots.length > 1) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % realScreenshots.length,
        );
      } else if (event.key === "ArrowLeft" && realScreenshots.length > 1) {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + realScreenshots.length) % realScreenshots.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIdx, realScreenshots.length]);

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const activeView = project.views[activeViewIdx] ?? project.views[0];
  const eyebrowParts = dedupeEyebrowParts([
    project.year,
    project.track,
    project.category,
  ]);

  return (
    <article className="min-h-screen pt-[68px]">
      {/* Crimson Header Band */}
      <header className="bg-crimson text-white py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-white hover:text-gold transition-colors underline-offset-4 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isKhmer ? "ត្រឡប់ទៅស្នាដៃ" : "Back to work"}</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-[15px] text-white/85 tabular-nums">
                {eyebrowParts.map((part, idx) => (
                  <span key={`${part}-${idx}`}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="mx-2 text-white/50">
                        ·
                      </span>
                    )}
                    {part}
                  </span>
                ))}
              </p>

              <h1 className="font-editorial font-extrabold tracking-[-0.035em] leading-[1.02] text-white text-[clamp(2.3rem,6.4vw,5.4rem)]">
                {project.name}
              </h1>

              <p className="text-[18px] sm:text-[20px] leading-[1.55] text-white/90 max-w-[58ch]">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-gold text-ink hover:bg-gold-hover font-semibold text-[15px] whitespace-nowrap transition-colors"
                >
                  <span>{isKhmer ? "មើលផ្ទាល់" : "Live demo"}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] border border-white/60 text-white hover:border-gold hover:text-gold font-semibold text-[15px] whitespace-nowrap transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Ink Metrics Strip */}
      <section
        aria-label={isKhmer ? "ស្ថិតិគម្រោង" : "Project metrics"}
        className="bg-ink text-white"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {project.metrics.map((m, idx) => (
              <div
                key={m.label}
                className={`py-7 sm:py-8 ${idx % 2 === 1 ? "pl-5 lg:pl-8" : "pr-5 lg:pr-8"} ${idx >= 2 ? "lg:pl-8" : ""}`}
              >
                <dt className="text-[14px] text-white/75">{m.label}</dt>
                <dd className="mt-1.5 font-editorial font-bold text-xl sm:text-2xl text-gold tabular-nums">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* White Case-Study Body & Studio Visual Stage */}
      <section className="bg-paper text-ink py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {/* Interactive Gallery with Segmented Bar Above Stage */}
          <div className="max-w-[1060px] mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label={isKhmer ? "ផ្ទាំងមើលគម្រោង" : "Gallery views"}
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-ink/[0.06] border border-ink/10 self-start"
              >
                {project.views.map((view, idx) => {
                  const selected = idx === activeViewIdx;
                  return (
                    <button
                      key={`${view.id}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveViewIdx(idx)}
                      className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all whitespace-nowrap ${
                        selected
                          ? "bg-ink text-white shadow-sm"
                          : "text-ink/75 hover:text-ink hover:bg-white/70"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-[13px] font-semibold text-[#9a6b12] whitespace-nowrap">
                {isKhmer ? "មើលសាកល្បងផ្ទាល់ · Demo" : "Interactive Preview · Demo"}
              </span>
            </div>

            <StudioStage projectId={project.id}>
              <ProjectVisual
                id={activeView.id}
                imageSrc={activeView.imageSrc}
                alt={`${project.name} — ${activeView.label}: ${activeView.caption}`}
                title={project.name}
                subtitle={activeView.caption}
              />
            </StudioStage>

            <p className="text-[15.5px] leading-[1.6] text-ink/80 max-w-[70ch] pt-0.5">
              <strong className="font-semibold text-ink">
                {activeView.label}:
              </strong>{" "}
              {activeView.caption}
            </p>
          </div>

          {/* Summary / Problem / Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-ink/15">
            <div className="lg:col-span-4">
              <h2 className="font-editorial font-extrabold text-3xl tracking-[-0.025em] text-ink">
                {isKhmer ? "ទិដ្ឋភាពទូទៅ" : "Overview"}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-10 max-w-[70ch]">
              <div>
                <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                  {isKhmer ? "សេចក្តីសង្ខេប" : "Summary"}
                </h3>
                <p className="text-[17px] leading-[1.7] text-ink/85">
                  {project.summary}
                </p>
              </div>
              <div className="pt-6 border-t border-ink/15">
                <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                  {isKhmer ? "បញ្ហា" : "Problem"}
                </h3>
                <p className="text-[17px] leading-[1.7] text-ink/85">
                  {project.problem}
                </p>
              </div>
              {project.role && (
                <div className="pt-6 border-t border-ink/15">
                  <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                    {isKhmer ? "តួនាទីរបស់ខ្ញុំ" : "My Role"}
                  </h3>
                  <p className="text-[17px] leading-[1.7] text-ink/85">
                    {project.role}
                  </p>
                </div>
              )}
              {project.solution && (
                <div className="pt-6 border-t border-ink/15">
                  <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                    {isKhmer ? "ដំណោះស្រាយ" : "Solution"}
                  </h3>
                  <p className="text-[17px] leading-[1.7] text-ink/85">
                    {project.solution}
                  </p>
                </div>
              )}
              <div className="pt-6 border-t border-ink/15">
                <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                  {isKhmer ? "ស្ថាបត្យកម្មប្រព័ន្ធ" : "Architecture"}
                </h3>
                <p className="text-[17px] leading-[1.7] text-ink/85">
                  {project.architecture}
                </p>
              </div>
              {project.results && (
                <div className="pt-6 border-t border-ink/15">
                  <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                    {isKhmer ? "លទ្ធផល" : "Results"}
                  </h3>
                  <p className="text-[17px] leading-[1.7] text-ink/85">
                    {project.results}
                  </p>
                </div>
              )}
              {project.limitations && (
                <div className="pt-6 border-t border-ink/15">
                  <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                    {isKhmer ? "ដែនកំណត់" : "Limitations"}
                  </h3>
                  <p className="text-[17px] leading-[1.7] text-ink/85">
                    {project.limitations}
                  </p>
                </div>
              )}
              {project.whatILearned && (
                <div className="pt-6 border-t border-ink/15">
                  <h3 className="font-editorial font-bold text-xl text-ink mb-2">
                    {isKhmer ? "អ្វីដែលបានរៀន" : "What I Learned"}
                  </h3>
                  <p className="text-[17px] leading-[1.7] text-ink/85">
                    {project.whatILearned}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Highlights & Tech Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-ink/15">
            <div className="lg:col-span-4">
              <h2 className="font-editorial font-extrabold text-3xl tracking-[-0.025em] text-ink">
                {isKhmer ? "ចំណុចលេចធ្លោ" : "Key highlights"}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-8 max-w-[70ch]">
              <ul className="space-y-4 divide-y divide-ink/15">
                {project.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className={`flex gap-4 text-[17px] leading-[1.65] text-ink/85 ${idx > 0 ? "pt-4" : ""}`}
                  >
                    <span className="font-editorial font-bold text-crimson tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-ink/15">
                <h3 className="font-editorial font-bold text-xl text-ink mb-3">
                  {isKhmer ? "បច្ចេកវិទ្យាដែលប្រើ" : "Tech stack"}
                </h3>
                <p className="text-[17px] leading-[1.7] text-ink/85">
                  {project.techStack.join(" · ")}
                </p>
              </div>
            </div>
          </div>

          {/* Optional Real Screenshots Gallery (hidden until project.realScreenshots has entries) */}
          {hasRealScreenshots && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-ink/15">
              <div className="lg:col-span-4 space-y-2">
                <h2 className="font-editorial font-extrabold text-3xl tracking-[-0.025em] text-ink">
                  {isKhmer ? "រូបភាពជាក់ស្តែង" : "Screenshots"}
                </h2>
                <p className="text-[15px] leading-[1.6] text-ink/65 max-w-[30ch]">
                  {isKhmer
                    ? "ចុចលើរូបភាពណាមួយដើម្បីមើលទំហំពេញ។"
                    : "Select any capture to inspect full resolution."}
                </p>
              </div>
              <div className="lg:col-span-8">
                <div
                  className={`grid grid-cols-1 ${realScreenshots.length > 1 ? "sm:grid-cols-2" : ""} gap-6`}
                >
                  {realScreenshots.map((shot, idx) => (
                    <figure key={`${shot.src}-${idx}`} className="space-y-2.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        aria-label={
                          isKhmer
                            ? `ពង្រីករូបភាព: ${shot.alt}`
                            : `Zoom screenshot: ${shot.alt}`
                        }
                        className="group relative block w-full overflow-hidden rounded-xl border border-ink/15 bg-ink/[0.04] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-ink/80 text-white border border-white/15 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                        >
                          <ZoomIn className="w-4 h-4" />
                        </span>
                      </button>
                      {shot.caption && (
                        <figcaption className="text-[14.5px] leading-[1.5] text-ink/75">
                          {shot.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal for Real Screenshots */}
      {activeLightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxShot.alt}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={isKhmer ? "បិទការមើលរូបភាព" : "Close screenshot preview"}
              className="self-end inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[13px] font-medium border border-white/15 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{isKhmer ? "បិទ" : "Close"}</span>
            </button>

            <img
              src={activeLightboxShot.src}
              alt={activeLightboxShot.alt}
              className="max-w-full max-h-[78vh] w-auto h-auto rounded-xl border border-white/15 shadow-2xl object-contain"
            />

            {activeLightboxShot.caption && (
              <p className="text-[14.5px] leading-[1.5] text-white/85 text-center max-w-[70ch]">
                {activeLightboxShot.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Next Project Band (Ink) */}
      <section className="bg-ink text-white py-16 sm:py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-[15px] text-white/75">
                {isKhmer ? "គម្រោងបន្ទាប់" : "Next project"}
              </p>
              <a
                href={`#/work/${nextProject.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(nextProject.id);
                }}
                className="group inline-flex items-center gap-4 font-editorial font-extrabold text-[clamp(2rem,5vw,4rem)] tracking-[-0.03em] leading-[1.02] text-white hover:text-gold transition-colors"
              >
                <span>{nextProject.name}</span>
                <ArrowRight
                  className="w-8 h-8 text-gold transition-transform group-hover:translate-x-1 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>

            <button
              type="button"
              onClick={onBack}
              className="self-start sm:self-end inline-flex items-center gap-2 px-5 py-3 rounded-[4px] border border-white/30 text-white hover:border-gold hover:text-gold text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isKhmer ? "គម្រោងទាំងអស់" : "All projects"}</span>
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
