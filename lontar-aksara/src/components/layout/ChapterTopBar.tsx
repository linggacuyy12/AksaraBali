import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import type { ChapterId } from "@/types/curriculum";

interface ChapterTopBarProps {
  chapterId: ChapterId;
  title: string;
}

export function ChapterTopBar({ chapterId, title }: ChapterTopBarProps) {
  const { content } = useLanguage();
  const { completedChapters, isExamMode } = useLearning();
  const bladeNumber = `0${chapterId}`;

  return (
    <header className="sticky top-0 z-40 w-full bg-parchment/95 backdrop-blur-sm border-b border-lontar-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {isExamMode ? (
          <span className="text-sm font-semibold text-ink">
            {content.ui.brand.name}{" "}
            <span className="font-mono text-xs text-ink-muted">· {bladeNumber}</span>
          </span>
        ) : (
          <Link
            to="/"
            state={{ scrollTo: "peta-lontar" }}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-terracotta-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{content.ui.chapterUi.backToMap}</span>
            <span className="sm:hidden">{content.ui.nav.lontarMap}</span>
          </Link>
        )}

        <div className="hidden md:flex items-center gap-2 text-xs text-ink-muted truncate max-w-md">
          <span className="font-mono text-terracotta-dark font-semibold">
            {bladeNumber}/05
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate text-ink font-medium">{title}</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="border border-lontar-border rounded-[4px] px-2.5 py-1.5 bg-parchment-warm/60 font-mono text-xs font-medium text-ink">
            {completedChapters.length}/5
          </div>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
