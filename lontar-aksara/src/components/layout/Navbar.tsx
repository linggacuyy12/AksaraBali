import { useEffect, useState } from "react";
import { Lock, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { useTheme } from "@/context/ThemeContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { language, content } = useLanguage();
  const { completedChapters, isExamActive } = useLearning();
  const { theme } = useTheme();
  const location = useLocation();
  const isDesktopNav = useMediaQuery("(min-width: 1024px)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevNavKey, setPrevNavKey] = useState(`${location.pathname}:${isDesktopNav}`);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const navKey = `${location.pathname}:${isDesktopNav}`;
  if (navKey !== prevNavKey) {
    setPrevNavKey(navKey);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }

  const isLabActive = location.pathname === "/lab";
  const isExamRoute = location.pathname === "/ujian";

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      if (location.pathname !== "/" || y < 260) {
        setActiveSection(null);
      }
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/") {
      return;
    }

    const sectionIds = ["sejarah", "kartu-aksara", "mulai-belajar", "peta-lontar"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) {
          setActiveSection(null);
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === "mulai-belajar" ? "peta-lontar" : id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isTransparent = scrollY < 16 && !mobileMenuOpen;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b text-chalk transition-colors duration-300",
        isTransparent
          ? "bg-transparent border-transparent"
          : "bg-obsidian/84 backdrop-blur-md border-line",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-chalk focus:text-obsidian focus:px-3 focus:py-2 focus:rounded-[4px] focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to content
      </a>

      <div className="max-w-7xl mx-auto nv-safe-x h-[var(--nv-nav-h)] flex items-center justify-between gap-2 sm:gap-4">
        <Link
          to="/"
          onClick={() => {
            setMobileMenuOpen(false);
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-2 sm:gap-2.5 text-chalk hover:text-champagne transition-colors shrink-0"
        >
          <img
            src={
              theme === "dark"
                ? "/images/logo-mark.png"
                : "/images/logo-mark-light.png"
            }
            alt=""
            width={32}
            height={32}
            className="w-6 h-6 min-[360px]:w-7 min-[360px]:h-7 sm:w-8 sm:h-8 object-contain shrink-0"
          />
          <span
            data-nav-wordmark
            className="font-display text-[1.15rem] min-[360px]:text-[1.35rem] sm:text-[26px] tracking-tight leading-none whitespace-nowrap"
          >
            {content.ui.brand.name}
          </span>
          <span
            className="hidden xl:inline-block h-4 w-px bg-line"
            aria-hidden="true"
          />
          <span
            className="hidden xl:inline font-balinese text-base leading-none text-champagne whitespace-nowrap"
            lang="ban"
          >
            ᬦᬯᬓ᭄ᬱᬭ
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1.5 min-[360px]:gap-2 sm:gap-3 lg:gap-4 xl:gap-5 shrink-0">
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 font-mono text-[11px] uppercase tracking-[0.12em] xl:tracking-[0.14em] whitespace-nowrap">
            <Link
              to="/"
              state={{ scrollTo: "sejarah" }}
              className={cn(
                "transition-colors",
                location.pathname === "/" && activeSection === "sejarah"
                  ? "text-champagne font-semibold border-b border-champagne/70 pb-0.5"
                  : "text-graphite hover:text-chalk",
              )}
            >
              {content.ui.nav.history}
            </Link>
            <Link
              to="/"
              state={{ scrollTo: "kartu-aksara" }}
              className={cn(
                "transition-colors",
                location.pathname === "/" && activeSection === "kartu-aksara"
                  ? "text-champagne font-semibold border-b border-champagne/70 pb-0.5"
                  : "text-graphite hover:text-chalk",
              )}
            >
              {language === "en" ? "Name Card" : "Kartu Aksara"}
            </Link>
            <Link
              to="/"
              state={{ scrollTo: "peta-lontar" }}
              className={cn(
                "transition-colors",
                location.pathname === "/" && activeSection === "peta-lontar"
                  ? "text-champagne font-semibold border-b border-champagne/70 pb-0.5"
                  : "text-graphite hover:text-chalk",
              )}
            >
              {content.ui.nav.lontarMap}
            </Link>

            {isExamActive ? (
              <span
                aria-disabled="true"
                title={content.ui.nav.lockedDuringExam}
                className="inline-flex items-center gap-1.5 text-graphite/70 cursor-not-allowed select-none"
              >
                <Lock className="w-3 h-3 text-champagne" aria-hidden="true" />
                <span>{content.ui.nav.lab}</span>
                <span className="text-[10px] tracking-[0.06em] normal-case text-champagne">
                  ({content.ui.nav.lockedDuringExam})
                </span>
              </span>
            ) : (
              <Link
                to="/lab"
                className={cn(
                  "transition-colors",
                  isLabActive
                    ? "text-champagne font-semibold border-b border-champagne/70 pb-0.5"
                    : "text-graphite hover:text-chalk",
                )}
              >
                {content.ui.nav.lab}
              </Link>
            )}

            <Link
              to="/ujian"
              className={cn(
                "transition-colors",
                isExamRoute
                  ? "text-champagne font-semibold border-b border-champagne/70 pb-0.5"
                  : "text-graphite hover:text-champagne",
              )}
            >
              {content.ui.nav.finalExam}
            </Link>
          </div>

          <span
            className="hidden lg:inline-block h-4 w-px bg-line"
            aria-hidden="true"
          />

          <div
            className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-chalk"
            title={content.ui.nav.progressLabel}
          >
            <span
              aria-hidden="true"
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                completedChapters.length > 0 ? "bg-sage-light" : "bg-tridatu",
              )}
            />
            <span className="hidden xl:inline text-graphite">
              {content.ui.nav.progressLabel}
            </span>
            <span className="font-semibold">{completedChapters.length}/4</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <LanguageToggle />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 min-[360px]:w-10 min-[360px]:h-10 sm:w-9 sm:h-9 border border-line rounded-[4px] text-chalk hover:bg-obsidian-elevated transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-line bg-obsidian/96 backdrop-blur-md text-chalk nv-safe-x py-2 flex flex-col font-mono text-xs uppercase tracking-[0.14em] max-h-[calc(100dvh-var(--nv-nav-h))] overflow-y-auto overscroll-contain"
        >
          <div className="sm:hidden flex items-center justify-between gap-3 min-h-11 py-3 border-b border-line normal-case">
            <span className="inline-flex items-center gap-2 text-graphite uppercase">
              <span
                aria-hidden="true"
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  completedChapters.length > 0 ? "bg-sage-light" : "bg-tridatu",
                )}
              />
              {content.ui.nav.progressLabel}
            </span>
            <span className="font-semibold text-chalk">{completedChapters.length}/4</span>
          </div>
          <Link
            to="/"
            state={{ scrollTo: "sejarah" }}
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-11 flex items-center py-3 text-chalk hover:text-champagne border-b border-line transition-colors"
          >
            {content.ui.nav.history}
          </Link>
          <Link
            to="/"
            state={{ scrollTo: "kartu-aksara" }}
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-11 flex items-center py-3 text-chalk hover:text-champagne border-b border-line transition-colors"
          >
            {language === "en" ? "Name Card" : "Kartu Aksara"}
          </Link>
          <Link
            to="/"
            state={{ scrollTo: "peta-lontar" }}
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-11 flex items-center py-3 text-chalk hover:text-champagne border-b border-line transition-colors"
          >
            {content.ui.nav.lontarMap}
          </Link>
          {isExamActive ? (
            <span className="min-h-11 py-3 inline-flex items-center gap-2 text-graphite border-b border-line">
              <Lock className="w-3.5 h-3.5 text-champagne" aria-hidden="true" />
              <span>{content.ui.nav.lab}</span>
              <span className="normal-case text-[11px] text-champagne">
                · {content.ui.nav.lockedDuringExam}
              </span>
            </span>
          ) : (
            <Link
              to="/lab"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 flex items-center py-3 text-chalk hover:text-champagne border-b border-line transition-colors"
            >
              {content.ui.nav.lab}
            </Link>
          )}
          <Link
            to="/ujian"
            onClick={() => setMobileMenuOpen(false)}
            className="min-h-11 flex items-center py-3 text-chalk hover:text-champagne transition-colors"
          >
            {content.ui.nav.finalExam}
          </Link>
        </div>
      )}
    </header>
  );
}
