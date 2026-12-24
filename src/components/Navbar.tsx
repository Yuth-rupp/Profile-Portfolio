import { useEffect, useState } from "react";
import { Globe, Menu, Pause, Play, X } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";

interface NavbarProps {
  isSubPage?: boolean;
  onNavigateSection: (sectionId: string) => void;
  onGoHome: () => void;
}

export default function Navbar({
  isSubPage = false,
  onNavigateSection,
  onGoHome,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { motionPaused, toggleMotion } = useMotionCapabilities();
  const { lang, isKhmer, setLang } = useLanguage();

  const navLinks = [
    { label: isKhmer ? "ស្នាដៃ" : "Work", id: "work" },
    { label: isKhmer ? "អំពីខ្ញុំ" : "About", id: "about" },
    { label: isKhmer ? "ជំនាញ" : "Stack", id: "stack" },
    { label: isKhmer ? "វិញ្ញាបនបត្រ" : "Certificates", id: "certificates" },
    { label: isKhmer ? "ទំនាក់ទំនង" : "Contact", id: "contact" },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const useDarkBg = isSubPage || scrolled || menuOpen;

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigateSection(id);
  };

  const motionLabel = motionPaused
    ? isKhmer
      ? "បើកចលនា"
      : "Resume motion"
    : isKhmer
      ? "ផ្អាកចលនា"
      : "Pause motion";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          useDarkBg
            ? "bg-ink border-b-2 border-gold/35"
            : "bg-crimson border-b border-cream/15"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-3 lg:gap-5">
          {/* Zone 1: Single-element display wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onGoHome();
            }}
            className="font-editorial font-extrabold text-[17.5px] sm:text-[19px] tracking-[-0.025em] text-cream hover:text-gold transition-colors whitespace-nowrap shrink-0"
          >
            {isKhmer ? "យូ ផាត់យុទ្ធ" : "You Phatyuth"}
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label={isKhmer ? "ម៉ឺនុយចម្បង" : "Primary navigation"}
            className="hidden md:flex items-center gap-3.5 lg:gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.id);
                }}
                className="text-[13.5px] lg:text-[15px] font-medium text-cream/90 hover:text-gold transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-gold decoration-2"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Toggle + Global Pause Motion + Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Compact EN / ខ្មែរ Language Switcher (Always visible on desktop & mobile) */}
            <div
              role="group"
              aria-label={isKhmer ? "ជ្រើសរើសភាសា" : "Language selector"}
              className="inline-flex items-center rounded-[6px] border border-cream/30 bg-ink/40 p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                aria-label="Switch to English"
                className={`px-2 py-1 rounded-[4px] text-[12px] font-semibold leading-none transition-colors whitespace-nowrap ${
                  lang === "en"
                    ? "bg-gold text-ink"
                    : "text-cream/85 hover:text-gold"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("km")}
                aria-pressed={lang === "km"}
                aria-label="ប្តូរទៅភាសាខ្មែរ"
                className={`px-2 py-1 rounded-[4px] text-[12px] font-semibold leading-none transition-colors whitespace-nowrap font-khmer ${
                  lang === "km"
                    ? "bg-gold text-ink"
                    : "text-cream/85 hover:text-gold"
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            {/* Desktop Pause Motion Toggle (icon-only on md/lg to guarantee zero crowding, full label on xl+) */}
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionPaused}
              aria-label={motionLabel}
              title={motionLabel}
              className={`hidden md:inline-flex items-center justify-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-[6px] border text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                motionPaused
                  ? "bg-gold/15 border-gold text-gold"
                  : "bg-ink/35 border-cream/30 text-cream/90 hover:border-gold hover:text-gold"
              }`}
            >
              {motionPaused ? (
                <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden xl:inline">{motionLabel}</span>
            </button>

            {/* Primary CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLink("contact");
              }}
              className="hidden md:inline-flex items-center justify-center px-3.5 lg:px-5 py-2 rounded-[6px] bg-gold text-ink hover:bg-gold-hover royal-press text-[13.5px] lg:text-[14px] font-semibold whitespace-nowrap shrink-0"
            >
              {isKhmer ? "ទាក់ទងខ្ញុំ" : "Get in touch"}
            </a>

            {/* Mobile Quick Motion Toggle */}
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionPaused}
              aria-label={motionLabel}
              title={motionLabel}
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-[6px] border transition-colors ${
                motionPaused
                  ? "bg-gold/15 border-gold text-gold"
                  : "bg-ink/35 border-cream/30 text-cream hover:border-gold hover:text-gold"
              }`}
            >
              {motionPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                menuOpen
                  ? isKhmer
                    ? "បិទម៉ឺនុយ"
                    : "Close menu"
                  : isKhmer
                    ? "បើកម៉ឺនុយ"
                    : "Open menu"
              }
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-cream/30 bg-ink/35 text-cream hover:border-gold hover:text-gold transition-colors"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label={isKhmer ? "ម៉ឺនុយទូរស័ព្ទ" : "Mobile navigation"}
          className="fixed inset-0 z-30 bg-ink pt-[68px] flex flex-col justify-between px-6 py-8 md:hidden overflow-y-auto"
        >
          <nav
            aria-label={
              isKhmer ? "ម៉ឺនុយចម្បងទូរស័ព្ទ" : "Mobile primary navigation"
            }
            className="flex flex-col divide-y divide-cream/15 border-y border-cream/15"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.id);
                }}
                className="py-4 font-editorial font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-cream hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-6">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`flex items-center justify-center gap-1.5 py-3 rounded-[8px] border text-[14px] font-semibold transition-colors ${
                  lang === "en"
                    ? "bg-gold text-ink border-gold"
                    : "border-cream/25 text-cream hover:border-gold hover:text-gold"
                }`}
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>English</span>
              </button>
              <button
                type="button"
                onClick={() => setLang("km")}
                className={`flex items-center justify-center gap-1.5 py-3 rounded-[8px] border text-[14px] font-semibold font-khmer transition-colors ${
                  lang === "km"
                    ? "bg-gold text-ink border-gold"
                    : "border-cream/25 text-cream hover:border-gold hover:text-gold"
                }`}
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>ភាសាខ្មែរ</span>
              </button>
            </div>

            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionPaused}
              className={`flex items-center justify-center gap-2 w-full py-3 rounded-[8px] border text-[15px] font-semibold transition-colors ${
                motionPaused
                  ? "bg-gold/15 border-gold text-gold"
                  : "border-cream/25 text-cream hover:border-gold hover:text-gold"
              }`}
            >
              {motionPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{motionLabel}</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLink("contact");
              }}
              className="flex items-center justify-center w-full py-3.5 rounded-[8px] bg-gold text-ink royal-press font-semibold text-base hover:bg-gold-hover"
            >
              {isKhmer ? "ទាក់ទងខ្ញុំ" : "Get in touch"}
            </a>
            <p className="text-sm text-cream/70 pt-1">
              {isKhmer ? "រាជធានីភ្នំពេញ, កម្ពុជា" : "Phnom Penh, Cambodia"}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
