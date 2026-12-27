import type { MouseEvent } from "react";
import { ArrowUp, Lock } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { useTheme } from "@/context/ThemeContext";
import { assetUrl } from "@/lib/assets";
import { scrollToSectionById } from "@/lib/utils";

export function Footer() {
  const { language, content } = useLanguage();
  const { isExamActive } = useLearning();
  const { theme } = useTheme();
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionClick =
    (sectionId: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (location.pathname === "/") {
        event.preventDefault();
        scrollToSectionById(sectionId);
      }
    };

  return (
    <footer className="nv-flow-footer border-t border-line text-chalk">
      <div className="max-w-7xl mx-auto nv-safe-x pt-12 pb-24 md:py-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src={assetUrl(
                theme === "dark"
                  ? "/images/logo-mark.webp"
                  : "/images/logo-mark-light.webp",
              )}
              alt=""
              width={28}
              height={28}
              loading="lazy"
              decoding="async"
              className="w-7 h-7 object-contain shrink-0"
            />
            <span className="font-display font-bold text-[1.35rem] tracking-[-0.03em] text-chalk leading-none">
              {content.ui.brand.name}
            </span>
            <span className="font-balinese text-base text-champagne" lang="ban">
              ᬦᬯᬓ᭄ᬱᬭ
            </span>
          </div>
          <p className="text-xs text-graphite leading-relaxed max-w-xs">
            {content.ui.footer.credit}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] font-medium tracking-[-0.005em] text-graphite">
            <Link
              to="/"
              replace={location.pathname === "/"}
              state={{ scrollTo: "sejarah" }}
              onClick={handleSectionClick("sejarah")}
              className="py-1 hover:text-chalk transition-colors"
            >
              {content.ui.nav.history}
            </Link>
            <Link
              to="/"
              replace={location.pathname === "/"}
              state={{ scrollTo: "kartu-aksara" }}
              onClick={handleSectionClick("kartu-aksara")}
              className="py-1 hover:text-chalk transition-colors"
            >
              {language === "en" ? "Name Card" : "Kartu Aksara Bali"}
            </Link>
            <Link
              to="/"
              replace={location.pathname === "/"}
              state={{ scrollTo: "peta-lontar" }}
              onClick={handleSectionClick("peta-lontar")}
              className="py-1 hover:text-chalk transition-colors"
            >
              {content.ui.nav.lontarMap}
            </Link>
            {isExamActive ? (
              <span
                aria-disabled="true"
                title={content.ui.nav.lockedDuringExam}
                className="py-1 inline-flex items-center gap-1.5 text-graphite/70 cursor-not-allowed select-none"
              >
                <Lock className="w-3 h-3 text-champagne" aria-hidden="true" />
                <span>{content.ui.nav.lab}</span>
              </span>
            ) : (
              <Link
                to="/lab"
                className="py-1 hover:text-chalk transition-colors"
              >
                {content.ui.nav.lab}
              </Link>
            )}
            <Link
              to="/ujian"
              className="py-1 hover:text-chalk transition-colors"
            >
              {content.ui.nav.finalExam}
            </Link>
          </div>
          <p className="text-xs text-graphite leading-relaxed">
            {content.ui.footer.storageNote}
          </p>
        </div>

        <div className="space-y-3 md:text-right flex flex-col md:items-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] font-medium text-champagne">
            {content.ui.brand.competitionContext}
          </p>
          <div className="flex items-center gap-3">
            <p className="font-mono text-[11px] text-graphite">
              Unicode Balinese · U+1B00–U+1B7F
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label={language === "id" ? "Kembali ke atas" : "Back to top"}
              title={language === "id" ? "Kembali ke atas" : "Back to top"}
              className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 border border-line rounded-[8px] bg-obsidian-surface text-chalk hover:border-champagne hover:text-champagne transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
