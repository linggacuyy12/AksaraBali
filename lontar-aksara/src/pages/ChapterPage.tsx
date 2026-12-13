import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { ChapterTopBar } from "@/components/layout/ChapterTopBar";
import { PatraDivider } from "@/components/ui/PatraDivider";
import { HistoryTimeline } from "@/components/chapter/HistoryTimeline";
import { WianjanaShowcase } from "@/components/chapter/WianjanaShowcase";
import { PenganggeSuaraShowcase } from "@/components/chapter/PenganggeSuaraShowcase";
import { PenganggeTengenanShowcase } from "@/components/chapter/PenganggeTengenanShowcase";
import { PublicImplementationCard } from "@/components/chapter/PublicImplementationCard";
import { SimpleQuiz } from "@/components/quiz/SimpleQuiz";
import type { CoreChapterId } from "@/types/curriculum";

function parseCoreChapterId(rawId: string | undefined): CoreChapterId | null {
  if (rawId === "1") return 1;
  if (rawId === "2") return 2;
  if (rawId === "3") return 3;
  if (rawId === "4") return 4;
  return null;
}

export function ChapterPage() {
  const { id } = useParams<{ id: string }>();
  const { language, content } = useLanguage();
  const { isChapterCompleted } = useLearning();

  if (id === "5") {
    return <Navigate to="/final-quiz" replace />;
  }

  const chapterId = parseCoreChapterId(id);
  if (!chapterId) {
    return <Navigate to="/" replace />;
  }

  const { chapterUi } = content.ui;
  const blade = content.blades.find((b) => b.id === chapterId);
  const completed = isChapterCompleted(chapterId);

  const chapterMap = {
    1: content.chapter1,
    2: content.chapter2,
    3: content.chapter3,
    4: content.chapter4,
  } as const;

  const currentChapter = chapterMap[chapterId];

  // Curated public sign examples shown per chapter (all 5 in Ch 1, 2 relevant specimens in Ch 2-4)
  const publicExamplesForChapter =
    chapterId === 1
      ? content.chapter1.publicExamples
      : chapterId === 2
        ? content.chapter1.publicExamples.slice(0, 2)
        : chapterId === 3
          ? content.chapter1.publicExamples.slice(2, 4)
          : content.chapter1.publicExamples.slice(3, 5);

  const prevChapterPath = chapterId > 1 ? `/chapter/${chapterId - 1}` : null;
  const nextChapterPath =
    chapterId < 4 ? `/chapter/${chapterId + 1}` : "/final-quiz";
  const nextChapterLabel =
    chapterId < 4 ? chapterUi.nextChapter : chapterUi.goToFinalQuiz;

  return (
    <div className="min-h-screen bg-[#F5F2EB]">
      <ChapterTopBar chapterId={chapterId} title={currentChapter.title} />

      <article className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {/* Chapter Header */}
        <header className="pb-10 border-b border-[#D4CBB8]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9A462A]">
                {chapterUi.chapterIndicator} <span className="font-mono">0{chapterId}</span>
              </span>
              {blade && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#59534B]">
                  <span aria-hidden="true">·</span>
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{blade.estimatedMinutes} min</span>
                </span>
              )}
            </div>

            {completed && (
              <span className="inline-flex items-center gap-1.5 border border-[#3D4F42] bg-[#3D4F42]/10 px-3 py-1 text-xs font-semibold text-[#3D4F42] rounded-[4px]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {chapterUi.completedBadge}
              </span>
            )}
          </div>

          {blade && (
            <p className="mt-4 font-balinese text-2xl sm:text-3xl text-[#59534B]">
              {blade.subtitle}
            </p>
          )}

          <h1 className="mt-2 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A] tracking-[-0.03em] leading-[1.1]">
            {currentChapter.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#59534B] max-w-3xl leading-relaxed">
            {currentChapter.subtitle}
          </p>
        </header>

        {/* Core Material Section */}
        <section className="py-10 sm:py-12 space-y-10">
          {chapterId === 1 && (
            <>
              <div className="space-y-4">
                <h2 className="font-display font-semibold text-2xl text-[#1E1C1A] tracking-[-0.02em]">
                  {content.chapter1.introHeading}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-[#1E1C1A]/90 max-w-3xl">
                  {content.chapter1.introParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[#D4CBB8] bg-[#EAE3D5]/50 p-6 rounded-[4px]">
                  <span className="font-mono text-[11px] font-semibold text-[#9A462A]">
                    01 / A
                  </span>
                  <h3 className="mt-1.5 font-display font-semibold text-xl text-[#1E1C1A] tracking-[-0.015em]">
                    {content.chapter1.dualRoles.secularTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59534B]">
                    {content.chapter1.dualRoles.secularDescription}
                  </p>
                </div>
                <div className="border border-[#D4CBB8] bg-[#EAE3D5]/50 p-6 rounded-[4px]">
                  <span className="font-mono text-[11px] font-semibold text-[#3D4F42]">
                    01 / B
                  </span>
                  <h3 className="mt-1.5 font-display font-semibold text-xl text-[#1E1C1A] tracking-[-0.015em]">
                    {content.chapter1.dualRoles.sacredTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59534B]">
                    {content.chapter1.dualRoles.sacredDescription}
                  </p>
                </div>
              </div>

              <div className="pt-4 space-y-6">
                <div>
                  <h2 className="font-display font-semibold text-2xl text-[#1E1C1A] tracking-[-0.02em]">
                    {content.chapter1.historyHeading}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#59534B] max-w-3xl leading-relaxed">
                    {content.chapter1.historyIntro}
                  </p>
                </div>
                <HistoryTimeline eras={content.chapter1.eras} />
              </div>
            </>
          )}

          {chapterId === 2 && (
            <WianjanaShowcase content={content.chapter2} language={language} />
          )}

          {chapterId === 3 && (
            <PenganggeSuaraShowcase
              content={content.chapter3}
              language={language}
            />
          )}

          {chapterId === 4 && (
            <PenganggeTengenanShowcase
              content={content.chapter4}
              language={language}
            />
          )}
        </section>

        {/* Public Implementation Specimens */}
        <section
          aria-labelledby="public-implementation-heading"
          className="py-10 border-t border-[#D4CBB8]"
        >
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9A462A]">
              {chapterUi.implementationHeading}
            </span>
            <h2
              id="public-implementation-heading"
              className="mt-1.5 font-display font-semibold text-2xl text-[#1E1C1A] tracking-[-0.02em]"
            >
              {content.chapter1.publicSignsHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#59534B] max-w-3xl leading-relaxed">
              {content.chapter1.publicSignsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {publicExamplesForChapter.map((example) => (
              <PublicImplementationCard key={example.id} example={example} />
            ))}
          </div>
        </section>

        {/* Patra 1px Hairline Separator */}
        <PatraDivider className="my-4" />

        {/* Chapter Quiz */}
        <section aria-labelledby="chapter-quiz-heading" className="py-8">
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3D4F42]">
              {chapterUi.chapterIndicator} <span className="font-mono">0{chapterId}</span>
            </span>
            <h2
              id="chapter-quiz-heading"
              className="mt-1.5 font-display font-semibold text-2xl text-[#1E1C1A] tracking-[-0.02em]"
            >
              {currentChapter.quizHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#59534B] max-w-3xl leading-relaxed">
              {currentChapter.quizIntro}
            </p>
          </div>

          <SimpleQuiz
            key={chapterId}
            mode="chapter"
            chapterId={chapterId}
            questions={currentChapter.quiz}
            nextChapterPath={nextChapterPath}
            nextChapterLabel={nextChapterLabel}
          />
        </section>

        {/* Bottom Prev / Next Chapter Bar */}
        <nav
          aria-label="Chapter pagination"
          className="mt-8 pt-6 border-t border-[#D4CBB8] flex flex-wrap items-center justify-between gap-4"
        >
          {prevChapterPath ? (
            <Link
              to={prevChapterPath}
              className="inline-flex items-center gap-2 border border-[#D4CBB8] bg-[#F5F2EB] px-4 py-2.5 text-sm font-medium text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors rounded-[4px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{chapterUi.prevChapter}</span>
            </Link>
          ) : (
            <Link
              to="/"
              state={{ scrollTo: "peta-lontar" }}
              className="inline-flex items-center gap-2 border border-[#D4CBB8] bg-[#F5F2EB] px-4 py-2.5 text-sm font-medium text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors rounded-[4px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{chapterUi.backToMap}</span>
            </Link>
          )}

          <Link
            to={nextChapterPath}
            className="inline-flex items-center gap-2 border border-[#1E1C1A] bg-[#1E1C1A] px-5 py-2.5 text-sm font-medium text-[#F5F2EB] hover:bg-[#9A462A] hover:border-[#9A462A] transition-colors rounded-[4px]"
          >
            <span>{nextChapterLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </div>
  );
}
