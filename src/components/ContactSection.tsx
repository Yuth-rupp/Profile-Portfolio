import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { PROFILE } from "../data/projects";
import { useLanguage } from "../hooks/useLanguage";
import Reveal from "./Reveal";

const FACEBOOK_URL = "https://www.facebook.com/sonic.007/";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { isKhmer } = useLanguage();

  const socialLinks = [
    { label: "LinkedIn", href: PROFILE.linkedinUrl, external: true },
    { label: "GitHub", href: PROFILE.githubUrl, external: true },
    {
      label: isKhmer ? "អ៊ីមែល" : "Email",
      href: `mailto:${PROFILE.email}`,
      external: false,
    },
    { label: "Facebook", href: FACEBOOK_URL, external: true },
  ] as const;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      className="editorial-grain overflow-hidden scroll-mt-24 bg-crimson text-cream pt-20 pb-12 sm:pt-28 sm:pb-14"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b-2 border-ink/40 items-end">
          {/* Left: Oversized Bricolage Headline + Copy Email + Verified Socials */}
          <div className="lg:col-span-7 space-y-7 min-w-0">
            <div className="space-y-3">
              <span className="inline-block -rotate-1 px-3 py-1 rounded-[6px] bg-cream text-ink border-2 border-ink shadow-editorial-sm text-[12px] font-bold uppercase tracking-wider">
                {isKhmer ? "ទាក់ទងមកខ្ញុំ" : "Get in touch"}
              </span>

              <h2 className="font-editorial font-extrabold tracking-[-0.035em] leading-[1.06] text-cream text-[clamp(2.2rem,5.6vw,5rem)] max-w-[16ch]">
                {isKhmer
                  ? "តោះរួមគ្នាបង្កើតស្នាដៃជាក់ស្តែង។"
                  : "Let's build something measurable."}
              </h2>

              {/* Final Caveat handwritten accent (#4 of max 3-4 across site; gold on deep red) */}
              <p
                className={`font-hand font-bold text-gold -rotate-[1deg] inline-block pt-1 ${
                  isKhmer
                    ? "text-[17px] sm:text-[20px]"
                    : "text-[24px] sm:text-[27px]"
                }`}
              >
                {isKhmer
                  ? "រីករាយជានិច្ចសម្រាប់បញ្ហា Data & ML ពិតប្រាកដ"
                  : "always down for real Data & ML problems"}
              </p>
            </div>

            <p className="text-[17.5px] leading-[1.65] text-cream/90 max-w-[54ch]">
              {isKhmer
                ? "បើកទទួលឱកាសការងារ Entry-Level ផ្នែក Data Analyst, ML Engineering និងការងារវេនរសៀល/ល្ងាចនៅរាជធានីភ្នំពេញ។"
                : `${PROFILE.availability}.`}
            </p>

            {/* One-Click Copy Email Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 font-editorial font-bold text-xl sm:text-2xl text-gold hover:text-cream underline underline-offset-8 decoration-gold/75 hover:decoration-cream transition-colors break-all"
              >
                <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] royal-press text-[14px] font-semibold whitespace-nowrap ${
                  copied
                    ? "bg-cream text-ink"
                    : "bg-gold text-ink hover:bg-gold-hover"
                }`}
              >
                {copied ? (
                  <>
                    <Check
                      className="w-4 h-4 text-crimson shrink-0"
                      aria-hidden="true"
                    />
                    <span>{isKhmer ? "បានចម្លង!" : "Copied!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isKhmer ? "ចម្លងអ៊ីមែល" : "Copy email"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Verified Social Links */}
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-5 border-t border-cream/25">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1.5 font-editorial font-bold text-xl text-cream hover:text-gold transition-colors whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="w-5 h-5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Genuinely Scannable SVG QR Passcards (qrcode.react) */}
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block text-center rounded-[14px] bg-cream text-ink border-2 border-ink shadow-editorial hover:shadow-editorial-lg p-3.5 -rotate-[1.5deg] hover:rotate-0 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
            >
              <div className="p-2.5 bg-white rounded-[8px] border border-ink/15 inline-block">
                <QRCodeSVG
                  value={PROFILE.linkedinUrl}
                  size={132}
                  fgColor="#140D0B"
                  bgColor="#FFFFFF"
                  level="M"
                  title="Scannable QR code for You Phatyuth LinkedIn profile"
                />
              </div>
              <span className="block mt-2.5 font-editorial font-extrabold text-[14px] text-ink group-hover:text-crimson transition-colors">
                {isKhmer ? "ស្កេនមើល LinkedIn" : "Scan for LinkedIn"}
              </span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block text-center rounded-[14px] bg-cream text-ink border-2 border-ink shadow-editorial hover:shadow-editorial-lg p-3.5 rotate-[1.5deg] hover:rotate-0 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
            >
              <div className="p-2.5 bg-white rounded-[8px] border border-ink/15 inline-block">
                <QRCodeSVG
                  value={PROFILE.githubUrl}
                  size={132}
                  fgColor="#140D0B"
                  bgColor="#FFFFFF"
                  level="M"
                  title="Scannable QR code for You Phatyuth GitHub profile"
                />
              </div>
              <span className="block mt-2.5 font-editorial font-extrabold text-[14px] text-ink group-hover:text-crimson transition-colors">
                {isKhmer ? "ស្កេនមើល GitHub" : "Scan for GitHub"}
              </span>
            </a>
          </div>
        </Reveal>

        {/* Quiet Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-cream/85">
          <span>
            {isKhmer
              ? "© 2026 យូ ផាត់យុទ្ធ (You Phatyuth) · រាជធានីភ្នំពេញ, កម្ពុជា"
              : `© 2026 ${PROFILE.fullName} · ${PROFILE.location}`}
          </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-semibold text-cream hover:text-gold transition-colors"
          >
            {isKhmer ? "ឡើងទៅលើវិញ" : "Back to top"}
          </a>
        </div>
      </div>
    </footer>
  );
}
