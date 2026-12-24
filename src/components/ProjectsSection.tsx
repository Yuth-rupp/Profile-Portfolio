import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, type Project } from "../data/projects";
import { PROJECTS_KM } from "../data/i18n/projectsKm";
import { useLanguage } from "../hooks/useLanguage";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

type WorkFilter = "All" | "Data Science & ML" | "Full-Stack & AI";

const FILTERS: readonly WorkFilter[] = [
  "All",
  "Data Science & ML",
  "Full-Stack & AI",
];

const SHORT_COVER_TITLES: Record<string, string> = {
  pypath: "PyPath",
  "cambodia-economic-trade": "Trade Analytics",
  "floodpulse-ai": "FloodPulse AI",
  "redsky-86": "Red Sky 86 F1",
  "online-exam": "Exam Platform",
  "silver-shield": "SilverShield AI",
  "traffic-intel": "PP Traffic Intelligence",
  "beijing-air-quality": "Beijing Air Quality",
  "course-of-angkor": "Course of Angkor",
};

interface ProjectsSectionProps {
  onOpenProject: (projectId: string) => void;
}

function ProjectBentoCard({
  project,
  featured = false,
  isKhmer,
  onOpenProject,
}: {
  project: Project;
  featured?: boolean;
  isKhmer: boolean;
  onOpenProject: (projectId: string) => void;
}) {
  const isMobile = project.cover.device === "mobile";
  const platformLabel = isKhmer
    ? isMobile
      ? "ទូរស័ព្ទ"
      : "គេហទំព័រ"
    : isMobile
      ? "Mobile"
      : "Web";
  const displayTitle = SHORT_COVER_TITLES[project.id] ?? project.name;
  const problemCopy =
    (isKhmer ? PROJECTS_KM[project.id]?.problem : undefined) ?? project.problem;
  const visibleStack = project.techStack.slice(0, featured ? 4 : 3);

  return (
    <article
      className={`group h-full flex flex-col rounded-[18px] bg-white border-2 border-ink shadow-editorial hover:shadow-editorial-lg transition-all duration-200 min-w-0 ${
        featured ? "p-4 sm:p-5" : "p-3.5 sm:p-4"
      }`}
    >
      {/* Clickable 16:10 Coded Cover wrapped in desktop TiltCard */}
      <a
        href={`#/work/${project.id}`}
        onClick={(e) => {
          e.preventDefault();
          onOpenProject(project.id);
        }}
        aria-label={
          isKhmer
            ? `បើកករណីសិក្សា ${displayTitle}`
            : `Open ${displayTitle} case study`
        }
        className="block rounded-[16px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson focus-visible:outline-offset-4"
      >
        <TiltCard>
          <ProjectCover id={project.id} />
        </TiltCard>
      </a>

      {/* Editorial Card Body */}
      <div className="pt-4 flex-1 flex flex-col justify-between gap-3.5 min-w-0">
        <div className="space-y-2.5 min-w-0">
          {/* Title + Web/Mobile Badge */}
          <div className="flex items-start justify-between gap-3 min-w-0">
            <a
              href={`#/work/${project.id}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenProject(project.id);
              }}
              className="min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson focus-visible:outline-offset-2 rounded-[4px]"
            >
              <h3
                className={`font-editorial font-extrabold tracking-[-0.025em] text-ink group-hover:text-crimson transition-colors leading-tight ${
                  featured
                    ? "text-[21px] sm:text-[23px]"
                    : "text-[18px] sm:text-[19px]"
                }`}
              >
                {displayTitle}
              </h3>
            </a>

            <span
              className={`shrink-0 px-2.5 py-0.5 rounded-[5px] border-[1.5px] border-ink text-[11px] font-bold tracking-wide ${
                isKhmer ? "" : "uppercase"
              } ${
                isMobile
                  ? "bg-crimson text-cream rotate-[1deg]"
                  : "bg-cream text-ink -rotate-[1deg]"
              }`}
            >
              {platformLabel}
            </span>
          </div>

          {/* Concise Problem Statement from verified project data */}
          <p className="text-[14px] leading-[1.6] text-ink/80 line-clamp-2">
            {problemCopy}
          </p>

          {/* Compact Verified Stack Tags (strict Ink on Cream contrast) */}
          <ul className="flex flex-wrap gap-1.5 pt-0.5 min-w-0">
            {visibleStack.map((tech) => (
              <li
                key={tech}
                className="px-2 py-0.5 rounded-[5px] border border-ink/25 bg-cream/80 text-ink text-[11.5px] font-medium whitespace-nowrap"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Clear Case Study & Live Link Indicator */}
        <div className="pt-3 border-t border-ink/15 flex items-center justify-between gap-3 text-[13px] font-semibold">
          <a
            href={`#/work/${project.id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenProject(project.id);
            }}
            className="inline-flex items-center gap-1 text-crimson hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>{isKhmer ? "មើលលម្អិត" : "Case study"}</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] border border-ink/25 bg-cream/70 text-ink hover:border-ink hover:bg-gold hover:text-ink transition-colors text-[12px] whitespace-nowrap"
            >
              <span>{isKhmer ? "មើលផ្ទាល់" : "Live"}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-[12px] font-medium text-ink/55 tabular-nums whitespace-nowrap">
              {project.year}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection({
  onOpenProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const { isKhmer } = useLanguage();

  const filterLabel = (item: WorkFilter) => {
    if (!isKhmer) return item;
    if (item === "All") return "ទាំងអស់";
    if (item === "Data Science & ML") return "ទិន្នន័យ & ML";
    return "Full-Stack & AI";
  };

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.track === filter);
  }, [filter]);

  const showBentoSplit = filter === "All" && filtered.length > 2;
  const featuredProjects = showBentoSplit ? filtered.slice(0, 2) : [];
  const remainingProjects = showBentoSplit ? filtered.slice(2) : filtered;

  return (
    <section
      id="work"
      className="scroll-mt-24 bg-cream text-ink py-20 sm:py-28 border-b-2 border-ink"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Controls */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b-2 border-ink">
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 className="font-editorial font-extrabold text-[clamp(2.2rem,5vw,4.5rem)] tracking-[-0.035em] leading-[0.98] text-ink">
                  {isKhmer ? "ស្នាដៃជ្រើសរើស" : "Selected work"}
                </h2>
                {/* Caveat margin accent (#2 of max 3-4 across site; deep red on cream) */}
                <span
                  className={`font-hand font-bold text-crimson -rotate-[1.5deg] inline-block ${
                    isKhmer
                      ? "text-[17px] sm:text-[20px]"
                      : "text-[24px] sm:text-[27px]"
                  }`}
                >
                  {isKhmer ? "ស្នាដៃដាក់ផ្សាយ ៨ គម្រោង" : "8 shipped builds"}
                </span>
              </div>
              <p className="text-[16px] text-ink/75 max-w-[50ch]">
                {isKhmer
                  ? "ប្រព័ន្ធ Machine Learning ផ្ទាំងវិភាគទិន្នន័យ និងកម្មវិធី Full-Stack AI។ ចុចលើកាតនីមួយៗដើម្បីមើលស្ថាបត្យកម្ម លទ្ធផល និងតំណភ្ជាប់ផ្ទាល់។"
                  : "Validated ML pipelines, analytics platforms, and full-stack AI software. Open any card for architecture, trade-offs, and live links."}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={
                isKhmer ? "ច្រោះគម្រោងតាមផ្នែក" : "Filter projects by track"
              }
              className="flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`px-4 py-2 rounded-[7px] border-2 border-ink text-[13.5px] font-semibold whitespace-nowrap transition-all ${
                      active
                        ? "bg-ink text-gold shadow-editorial-sm"
                        : "bg-white text-ink hover:bg-gold hover:text-ink"
                    }`}
                  >
                    {filterLabel(item)}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Editorial Bento Grid: 2 Large Featured Cards on Top Row + Clean 2-col / 3-col Grid Below */}
        {showBentoSplit ? (
          <div className="space-y-8 pt-10">
            {/* Top Featured 2-Up Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, idx) => (
                <Reveal
                  key={project.id}
                  delayMs={idx * 75}
                  className="min-w-0 h-full"
                >
                  <ProjectBentoCard
                    project={project}
                    featured
                    isKhmer={isKhmer}
                    onOpenProject={onOpenProject}
                  />
                </Reveal>
              ))}
            </div>

            {/* Remaining 6 Projects in Clean 2-col / 3-col Responsive Rhythm */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
              {remainingProjects.map((project, idx) => (
                <Reveal
                  key={project.id}
                  delayMs={(idx % 3) * 65}
                  className="min-w-0 h-full"
                >
                  <ProjectBentoCard
                    project={project}
                    isKhmer={isKhmer}
                    onOpenProject={onOpenProject}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
            {remainingProjects.map((project, idx) => (
              <Reveal
                key={project.id}
                delayMs={(idx % 2) * 70}
                className="min-w-0 h-full"
              >
                <ProjectBentoCard
                  project={project}
                  featured
                  isKhmer={isKhmer}
                  onOpenProject={onOpenProject}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
