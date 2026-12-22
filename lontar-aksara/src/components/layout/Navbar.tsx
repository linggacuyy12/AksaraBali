import { useEffect, useState } from "react";
import { Lock, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { language, content } = useLanguage();
  const { completedChapters, isExamActive } = useLearning();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const isLabActive = location.pathname === "/lab";
  const isExamRoute = location.pathname === "/ujian";

  useEffect(() => {
    const updateScroll = () => setScrollY(window.scrollY);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [location.pathname]);

  const isTransparent = scrollY < 16 && !mobileMenuOpen;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b text-chalk transition-colors duration-300",
        isTransparent
          ? "bg-transparent border-transparent"
          : "bg-[#09090B]/84 backdrop-blur-md border-white/[0.1]",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-chalk focus:text-obsidian focus:px-3 focus:py-2 focus:rounded-[4px] focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-chalk hover:text-champagne transition-colors min-w-0"
        >
          <img
            src="/images/logo-mark.png"
            alt=""
            width={32}
            height={32}
            className="w-8 h-8 object-contain shrink-0"
          />
          <span
            data-nav-wordmark
            className="font-display text-2xl sm:text-[26px] tracking-tight leading-none"
          >
            {content.ui.brand.name}
          </span>
          <span
            className="hidden sm:inline-block h-4 w-px bg-white/[0.14]"
            aria-hidden="true"
          />
          <span
            className="hidden sm:inline font-balinese text-base leading-none text-champagne"
            lang="ban"
          >
            ᬦᬯᬓ᭄ᬱᬭ
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-5">
          <div className="hidden lg:flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em]">
            <Link
              to="/"
              state={{ scrollTo: "sejarah" }}
              className="text-graphite hover:text-chalk transition-colors"
            >
              {content.ui.nav.history}
            </Link>
            <Link
              to="/"
              state={{ scrollTo: "kertu-aksara" }}
              className="text-graphite hover:text-chalk transition-colors"
            >
              {language === "en" ? "Name Card" : "Kertu Aksara"}
            </Link>
            <Link
              to="/"
              state={{ scrollTo: "peta-lontar" }}
              className="text-graphite hover:text-chalk transition-colors"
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
            className="hidden lg:inline-block h-4 w-px bg-white/[0.14]"
            aria-hidden="true"
          />

          <div
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-chalk"
            title={content.ui.nav.progressLabel}
          >
            <span
              aria-hidden="true"
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                completedChapters.length > 0 ? "bg-sage-light" : "bg-tridatu",
              )}
            />
            <span className="hidden sm:inline text-graphite">
              {content.ui.nav.progressLabel}
            </span>
            <span className="font-semibold">{completedChapters.length}/4</span>
          </div>

          <LanguageToggle variant="dark" />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-white/[0.14] rounded-[4px] text-chalk hover:bg-obsidian-elevated transition-colors cursor-pointer"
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
          className="lg:hidden border-t border-white/[0.1] bg-[#09090B]/96 text-chalk px-4 sm:px-6 py-2 flex flex-col font-mono text-xs uppercase tracking-[0.14em]"
        >
          <Link
            to="/"
            state={{ scrollTo: "sejarah" }}
            onClick={() => setMobileMenuOpen(false)}
            className="py-3 text-chalk hover:text-champagne border-b border-white/[0.08] transition-colors"
          >
            {content.ui.nav.history}
          </Link>
          <Link
            to="/"
            state={{ scrollTo: "kertu-aksara" }}
            onClick={() => setMobileMenuOpen(false)}
            className="py-3 text-chalk hover:text-champagne border-b border-white/[0.08] transition-colors"
          >
            {language === "en" ? "Name Card" : "Kertu Aksara"}
          </Link>
          <Link
            to="/"
            state={{ scrollTo: "peta-lontar" }}
            onClick={() => setMobileMenuOpen(false)}
            className="py-3 text-chalk hover:text-champagne border-b border-white/[0.08] transition-colors"
          >
            {content.ui.nav.lontarMap}
          </Link>
          {isExamActive ? (
            <span className="py-3 inline-flex items-center gap-2 text-graphite border-b border-white/[0.08]">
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
              className="py-3 text-chalk hover:text-champagne border-b border-white/[0.08] transition-colors"
            >
              {content.ui.nav.lab}
            </Link>
          )}
          <Link
            to="/ujian"
            onClick={() => setMobileMenuOpen(false)}
            className="py-3 text-chalk hover:text-champagne transition-colors"
          >
            {content.ui.nav.finalExam}
          </Link>
        </div>
      )}
    </header>
  );
}
