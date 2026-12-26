import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { AksaraLabBuilder } from "@/components/aksara/AksaraLabBuilder";
import { PageBladeTransition } from "@/components/layout/PageBladeTransition";
import {
  SuaraBlocks,
  TengenanBlocks,
  WianjanaBlocks,
} from "@/components/chapter/ChapterContentBlocks";
import { PublicImplementationCard } from "@/components/chapter/PublicImplementationCard";
import { SimpleQuiz } from "@/components/quiz/SimpleQuiz";
import { PatraDivider } from "@/components/ui/PatraDivider";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import type { SyllableInput } from "@/lib/balineseEngine";
import type { ChapterSlug } from "@/types/curriculum";

function parseChapterSlug(raw: string | undefined): ChapterSlug | null {
  if (raw === "wianjana" || raw === "pengangge-suara" || raw === "pengangge-tengenan") {
    return raw;
  }
  return null;
}

const INITIAL_LAB_BY_SLUG: Record<ChapterSlug, SyllableInput[]> = {
  wianjana: [
    { wianjanaId: "ma", suaraId: "a", tengenanId: "none" },
    { wianjanaId: "ta", suaraId: "a", tengenanId: "none" },
  ],
  "pengangge-suara": [
    { wianjanaId: "ka", suaraId: "o", tengenanId: "none" },
    { wianjanaId: "pa", suaraId: "i", tengenanId: "none" },
  ],
  "pengangge-tengenan": [
    { wianjanaId: "pa", suaraId: "a", tengenanId: "none" },
    { wianjanaId: "sa", suaraId: "a", tengenanId: "r" },
  ],
};

export function ChapterPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, content } = useLanguage();
  const { isChapterCompleted, quizScores } = useLearning();

  const parsedSlug = parseChapterSlug(slug);
  const [labStateBySlug, setLabStateBySlug] = useState<Record<ChapterSlug, SyllableInput[]>>(
    () => ({
      wianjana: INITIAL_LAB_BY_SLUG.wianjana.map((s) => ({ ...s })),
      "pengangge-suara": INITIAL_LAB_BY_SLUG["pengangge-suara"].map((s) => ({ ...s })),
      "pengangge-tengenan": INITIAL_LAB_BY_SLUG["pengangge-tengenan"].map((s) => ({ ...s })),
    }),
  );

  if (!parsedSlug) {
    return <Navigate to="/" replace />;
  }

  const chapter = content.chapters[parsedSlug];
  const chapterId = chapter.id;
  const blade = content.blades.find((b) => b.id === chapterId);
  const completed = isChapterCompleted(chapterId);
  const savedScore = quizScores[chapterId];
  const { chapterUi } = content.ui;

  const labMode =
    parsedSlug === "wianjana"
      ? "chapter1"
      : parsedSlug === "pengangge-suara"
        ? "chapter2"
        : "chapter3";

  const publicExamplesForChapter =
    chapterId === 1
      ? content.history.publicExamples.slice(0, 2)
      : chapterId === 2
        ? content.history.publicExamples.slice(1, 3)
        : content.history.publicExamples.slice(2, 4);

  const prevPath =
    parsedSlug === "pengangge-suara"
      ? "/bab/wianjana"
      : parsedSlug === "pengangge-tengenan"
        ? "/bab/pengangge-suara"
        : null;

  const nextPath =
    parsedSlug === "wianjana"
      ? "/bab/pengangge-suara"
      : parsedSlug === "pengangge-suara"
        ? "/bab/pengangge-tengenan"
        : "/ujian";

  const nextLabel =
    parsedSlug === "pengangge-tengenan" ? chapterUi.goToFinalQuiz : chapterUi.nextChapter;

  return (
    <main
      id="main-content"
      className="flex-1 -mt-[var(--nv-nav-h)] pt-[calc(var(--nv-nav-h)+1.5rem)] sm:pt-[calc(var(--nv-nav-h)+2.5rem)] [@media(orientation:landscape)_and_(max-height:520px)]:pt-[calc(var(--nv-nav-h)+1.25rem)] pb-28 sm:pb-20 text-chalk nv-page-canvas relative"
    >
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-6xl mx-auto"
      />
      <PageBladeTransition routeKey={parsedSlug}>
      <article className="relative max-w-6xl mx-auto nv-safe-x space-y-10 sm:space-y-14">
        {/* Chapter Header */}
        <header className="pb-8 sm:pb-10 border-b border-line">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <Link
                to="/"
                state={{ scrollTo: "peta-lontar" }}
                className="inline-flex items-center gap-1.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-graphite hover:text-chalk transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{chapterUi.backToMap}</span>
              </Link>
              <span aria-hidden="true" className="text-line">·</span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne">
                {chapterUi.chapterIndicator} 0{chapterId}
              </span>
              {blade && (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-graphite">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{blade.estimatedMinutes} {content.ui.lontarMap.minutesUnit}</span>
                </span>
              )}
            </div>

            {completed && (
              <a
                href="#kuis-bab"
                className="inline-flex items-center gap-1.5 bg-sage-light/18 border border-sage-light/40 text-sage-light hover:border-sage-light px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] font-semibold rounded-[4px] transition-colors focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
              >
                <Check className="w-3 h-3" aria-hidden="true" />
                <span>
                  {chapterUi.completedBadge}
                  {savedScore
                    ? ` · ${savedScore.score}/${savedScore.total} (${savedScore.percentage}%)`
                    : ""}
                </span>
              </a>
            )}
          </div>

          {blade && (
            <p className="mt-5 font-balinese text-2xl sm:text-3xl text-champagne" lang="ban">
              {blade.accentGlyphs}
            </p>
          )}
          <h1 className="mt-1 font-display font-semibold text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl text-chalk tracking-[-0.018em] leading-[1.08] sm:leading-[1.03]">
            {chapter.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-graphite max-w-3xl leading-relaxed">
            {chapter.subtitle}
          </p>
        </header>

        {/* 1. Pematerian Inti */}
        <section>
          {parsedSlug === "wianjana" && (
            <WianjanaBlocks chapter={content.chapters.wianjana} language={language} />
          )}
          {parsedSlug === "pengangge-suara" && (
            <SuaraBlocks chapter={content.chapters["pengangge-suara"]} />
          )}
          {parsedSlug === "pengangge-tengenan" && (
            <TengenanBlocks chapter={content.chapters["pengangge-tengenan"]} />
          )}
        </section>

        {/* 2. Lab Mini Interaktif */}
        <section className="space-y-4 pt-10 border-t border-line">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-medium">
                {chapterUi.labMiniBadge}
              </span>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">
                {chapter.labHeading}
              </h2>
              <p className="text-sm text-graphite max-w-2xl leading-relaxed">
                {chapter.labIntro}
              </p>
            </div>
            <Link
              to="/lab"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne hover:text-chalk border-b border-champagne/40 hover:border-chalk pb-0.5 transition-colors"
            >
              {content.ui.labUi.openFullLab} →
            </Link>
          </div>

          <AksaraLabBuilder
            key={parsedSlug}
            mode={labMode}
            syllables={labStateBySlug[parsedSlug]}
            onChange={(next) =>
              setLabStateBySlug((prev) => ({ ...prev, [parsedSlug]: next }))
            }
          />
        </section>

        {/* 3. Contoh Kata & Papan Nama Publik */}
        <section className="space-y-6 pt-10 border-t border-line">
          <div className="space-y-3">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">
              {chapter.examplesHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
              {chapter.examples.map((ex) => (
                <div
                  key={ex.latin}
                  className="border-r border-b border-line bg-obsidian-surface p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-sm font-semibold text-chalk">{ex.latin}</p>
                    {ex.breakdown && (
                      <p className="font-mono text-[11px] text-graphite">{ex.breakdown}</p>
                    )}
                    {ex.meaning && (
                      <p className="text-xs text-graphite mt-0.5">{ex.meaning}</p>
                    )}
                  </div>
                  <span className="font-balinese text-3xl text-champagne" lang="ban">
                    {ex.glyph}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne">
                {chapterUi.implementationHeading}
              </span>
              <h3 className="font-display font-semibold text-xl sm:text-2xl text-chalk mt-1">
                {chapter.publicSignsHeading}
              </h3>
              <p className="text-sm text-graphite mt-1">{chapter.publicSignsIntro}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {publicExamplesForChapter.map((example) => (
                <PublicImplementationCard key={example.id} example={example} />
              ))}
            </div>
          </div>
        </section>

        <PatraDivider />

        {/* 4. Kuis Sederhana */}
        <section
          id="kuis-bab"
          className="space-y-5 scroll-mt-[calc(var(--nv-nav-h)+1rem)]"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sage-light font-semibold">
              {chapterUi.chapterIndicator} 0{chapterId}
            </span>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk mt-1">
              {chapter.quizHeading}
            </h2>
            <p className="text-sm text-graphite mt-1">{chapter.quizIntro}</p>
          </div>

          <SimpleQuiz
            key={parsedSlug}
            mode="chapter"
            chapterId={chapterId}
            questions={chapter.quiz}
            nextChapterPath={nextPath}
            nextChapterLabel={nextLabel}
          />
        </section>

        {/* Bottom Prev / Next Bar */}
        <nav
          aria-label="Chapter pagination"
          className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          {prevPath ? (
            <Link
              to={prevPath}
              state={{ transitionDir: -1 }}
              className="inline-flex min-h-11 justify-center items-center gap-2 border border-line bg-obsidian-surface px-4 py-2.5 text-sm font-medium text-chalk hover:border-champagne transition-colors rounded-[6px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{chapterUi.prevChapter}</span>
            </Link>
          ) : (
            <Link
              to="/"
              state={{ scrollTo: "peta-lontar" }}
              className="inline-flex min-h-11 justify-center items-center gap-2 border border-line bg-obsidian-surface px-4 py-2.5 text-sm font-medium text-chalk hover:border-champagne transition-colors rounded-[6px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{chapterUi.backToMap}</span>
            </Link>
          )}

          <Link
            to={nextPath}
            state={{ transitionDir: 1 }}
            className="nv-sheen relative overflow-hidden inline-flex min-h-11 justify-center items-center gap-2 bg-chalk px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors rounded-[6px]"
          >
            <span className="relative">{nextLabel}</span>
            <ArrowRight className="relative w-4 h-4" aria-hidden="true" />
          </Link>
        </nav>
      </article>
      </PageBladeTransition>
    </main>
  );
}
