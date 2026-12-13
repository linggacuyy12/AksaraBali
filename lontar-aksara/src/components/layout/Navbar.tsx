import { Link } from "react-router-dom";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";

export function Navbar() {
  const { content } = useLanguage();
  const { completedChapters } = useLearning();

  return (
    <header className="sticky top-0 z-40 w-full bg-parchment/95 backdrop-blur-sm border-b border-lontar-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-ink hover:text-terracotta-dark transition-colors"
          >
            <span className="font-display font-semibold text-xl sm:text-[22px] tracking-[-0.03em] leading-none">
              {content.ui.brand.name}
            </span>
            <span className="h-4 w-[1px] bg-lontar-border" aria-hidden="true" />
            <span
              className="font-balinese text-base sm:text-lg text-ink-muted leading-none"
              lang="ban"
            >
              ᬦᬯᬓ᭄ᬱᬭ
            </span>
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="flex items-center gap-4 sm:gap-6"
        >
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
            <Link
              to="/"
              state={{ scrollTo: "peta-lontar" }}
              className="text-ink-muted hover:text-ink transition-colors"
            >
              {content.ui.nav.lontarMap}
            </Link>
            <Link
              to="/final-quiz"
              className="text-ink-muted hover:text-terracotta-dark transition-colors"
            >
              {content.ui.nav.finalExam}
            </Link>
          </div>

          <div
            className="flex items-center gap-2 border border-lontar-border rounded-[4px] px-2.5 py-1.5 bg-parchment-warm/60"
            title={content.ui.nav.progressLabel}
          >
            <span className="hidden md:inline text-xs font-medium text-ink-muted">
              {content.ui.nav.progressLabel}
            </span>
            <span className="font-mono text-xs font-semibold text-ink">
              {completedChapters.length}/5
            </span>
          </div>

          <LanguageToggle />
        </nav>
      </div>
    </header>
  );
}
