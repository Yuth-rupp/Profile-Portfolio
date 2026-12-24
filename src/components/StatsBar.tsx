import { ACHIEVEMENTS, projects, secondaryLabs } from "../data/projects";
import { CERTIFICATES } from "../data/certificates";
import { useLanguage } from "../hooks/useLanguage";

export default function StatsBar() {
  const { isKhmer } = useLanguage();

  const stats = [
    {
      value: projects.length,
      label: isKhmer ? "គម្រោងសំខាន់ៗ" : "Flagship projects",
    },
    {
      value: secondaryLabs.length,
      label: isKhmer ? "គម្រោងស្រាវជ្រាវ និងពិសោធន៍" : "Research & course labs",
    },
    {
      value: CERTIFICATES.length,
      label: isKhmer ? "វិញ្ញាបនបត្របញ្ជាក់" : "Verified certificates",
    },
    {
      value: ACHIEVEMENTS.length,
      label: isKhmer ? "ការប្រកួត និងសមិទ្ធផល" : "Competitions & milestones",
    },
  ];

  return (
    <section
      aria-label={isKhmer ? "ស្ថិតិស្នាដៃ" : "Portfolio counts"}
      className="bg-ink text-cream border-b-2 border-ink"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-cream/15">
          {stats.map((item, idx) => (
            <div
              key={item.label}
              className={`py-8 sm:py-10 ${idx % 2 === 1 ? "pl-6 lg:pl-10" : "pr-6 lg:pr-10"} ${idx >= 2 ? "lg:pl-10" : ""}`}
            >
              <dd className="font-editorial font-extrabold text-5xl sm:text-6xl tracking-[-0.04em] text-gold tabular-nums leading-none">
                {String(item.value).padStart(2, "0")}
              </dd>
              <dt className="mt-2.5 text-[14.5px] text-cream/85">
                {item.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
