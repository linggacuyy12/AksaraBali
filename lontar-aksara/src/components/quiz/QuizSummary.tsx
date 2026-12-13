import { Link } from "react-router-dom";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type {
  CoreChapterId,
  QuizAnswerRecord,
  QuizQuestion,
} from "@/types/curriculum";

interface QuizSummaryProps {
  questions: QuizQuestion[];
  records: QuizAnswerRecord[];
  onRetake: () => void;
}

const CORE_CHAPTERS: CoreChapterId[] = [1, 2, 3, 4];

export function QuizSummary({
  questions,
  records,
  onRetake,
}: QuizSummaryProps) {
  const { content } = useLanguage();
  const { quizUi, examUi } = content.ui;
  const { chapterLabels } = content.finalQuiz;

  const totalCorrect = records.filter((r) => r.isCorrect).length;
  const totalQuestions = questions.length;
  const totalPercent =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const wrongItems = records
    .map((record) => ({
      record,
      question: questions.find((q) => q.id === record.questionId),
    }))
    .filter((item) => !item.record.isCorrect && item.question);

  return (
    <div className="space-y-10">
      {/* Total Score Overview */}
      <section className="border border-[#D4CBB8] bg-[#EAE3D5]/55 p-6 sm:p-10 rounded-[2px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9A462A]">
              <span className="font-mono">05</span> — {content.finalQuiz.title}
            </span>
            <h2 className="mt-2 font-display font-semibold text-3xl sm:text-4xl text-[#1E1C1A] tracking-[-0.025em]">
              {examUi.diagnosticHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#59534B] max-w-2xl leading-relaxed">
              {examUi.diagnosticSubheading}
            </p>
          </div>

          <div className="border border-[#D4CBB8] bg-[#F5F2EB] px-6 py-4 shrink-0 rounded-[4px]">
            <span className="block text-xs font-medium text-[#59534B]">
              {quizUi.totalScoreLabel}
            </span>
            <div className="mt-1 flex items-baseline gap-2.5">
              <span className="font-display font-bold text-3xl sm:text-4xl text-[#1E1C1A]">
                {totalCorrect}/{totalQuestions}
              </span>
              <span
                className={cn(
                  "font-mono text-sm font-medium",
                  totalPercent >= 70 ? "text-[#3D4F42]" : "text-[#9A462A]",
                )}
              >
                {totalPercent}%
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Per-Chapter Diagnostic Breakdown (Chapters 1-4) */}
      <section aria-labelledby="diagnostic-breakdown-heading">
        <h3
          id="diagnostic-breakdown-heading"
          className="font-mono text-xs uppercase tracking-[0.18em] text-[#59534B] mb-4"
        >
          {examUi.diagnosticHeading} (01–04)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORE_CHAPTERS.map((cid) => {
            const chapterRecords = records.filter((r) => r.chapterId === cid);
            const chapterQuestionsCount = questions.filter(
              (q) => q.chapterId === cid,
            ).length;
            const correctCount = chapterRecords.filter((r) => r.isCorrect).length;
            const denom = chapterRecords.length || chapterQuestionsCount || 1;
            const pct = Math.round((correctCount / denom) * 100);
            const isMastered = pct >= 70;

            return (
              <div
                key={cid}
                className="border border-[#D4CBB8] bg-[#F5F2EB] p-5 flex flex-col justify-between gap-4 rounded-[2px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#59534B]">
                        0{cid}
                      </span>
                      <h4 className="mt-0.5 font-display font-semibold text-xl text-[#1E1C1A] tracking-[-0.015em]">
                        {chapterLabels[cid]}
                      </h4>
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] shrink-0",
                        isMastered
                          ? "border-[#3D4F42] text-[#3D4F42] bg-[#3D4F42]/8"
                          : "border-[#9A462A] text-[#9A462A] bg-[#9A462A]/8",
                      )}
                    >
                      {isMastered && (
                        <Check className="w-3 h-3" aria-hidden="true" />
                      )}
                      {isMastered
                        ? examUi.masteryBadge
                        : examUi.needsReviewBadge}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between font-mono text-xs text-[#59534B] mb-1.5">
                      <span>
                        {correctCount}/{denom}
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#EAE3D5] border border-[#D4CBB8]">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isMastered ? "#3D4F42" : "#B85A3A",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D4CBB8]/70 flex justify-end">
                  <Link
                    to={`/chapter/${cid}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1C1A] hover:text-[#9A462A] transition-colors"
                  >
                    <span>{examUi.reviewChapterAction}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Review Incorrect Answers */}
      <section aria-labelledby="wrong-answers-heading">
        <h3
          id="wrong-answers-heading"
          className="font-mono text-xs uppercase tracking-[0.18em] text-[#59534B] mb-4"
        >
          {quizUi.wrongReviewHeading}
        </h3>

        {wrongItems.length === 0 ? (
          <div className="border border-[#3D4F42]/40 bg-[#3D4F42]/8 p-6 text-sm text-[#3D4F42] rounded-[2px]">
            {quizUi.noMistakes}
          </div>
        ) : (
          <div className="space-y-3">
            {wrongItems.map(({ record, question }) => {
              if (!question) return null;
              const correctLabel =
                question.type === "multiple-choice"
                  ? question.options[question.correctIndex]
                  : question.correctAnswer;
              const userAnswerLabel =
                question.type === "multiple-choice" &&
                record.selectedOptionIndex !== undefined
                  ? (question.options[record.selectedOptionIndex] ??
                    record.userAnswer)
                  : record.userAnswer;

              return (
                <div
                  key={question.id}
                  className="border border-[#D4CBB8] bg-[#F5F2EB] p-5 space-y-2.5 rounded-[2px]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#59534B]">
                        0{question.chapterId} — {chapterLabels[question.chapterId]}
                      </span>
                      <p className="mt-1 text-base font-medium text-[#1E1C1A]">
                        {question.prompt}
                      </p>
                    </div>
                    {question.type === "reading" && (
                      <span className="font-balinese text-2xl text-[#1E1C1A] border border-[#D4CBB8] bg-[#EAE3D5]/55 px-3 py-1">
                        {question.balinesePrompt}
                      </span>
                    )}
                    {question.type === "multiple-choice" &&
                      question.promptGlyph && (
                        <span className="font-balinese text-2xl text-[#1E1C1A] border border-[#D4CBB8] bg-[#EAE3D5]/55 px-3 py-1">
                          {question.promptGlyph}
                        </span>
                      )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2 text-xs pt-1">
                    <p className="text-[#9A462A]">
                      <span className="font-mono uppercase tracking-wider mr-1.5">
                        {quizUi.yourAnswerLabel}:
                      </span>
                      {userAnswerLabel}
                    </p>
                    <p className="text-[#3D4F42] font-medium">
                      <span className="font-mono uppercase tracking-wider mr-1.5">
                        {quizUi.correctAnswerLabel}:
                      </span>
                      {correctLabel}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#59534B] pt-2 border-t border-[#D4CBB8]/70">
                    {question.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom Actions */}
      <div className="pt-6 border-t border-[#D4CBB8] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onRetake}
          className="inline-flex items-center gap-2 border border-[#D4CBB8] bg-[#F5F2EB] px-5 py-2.5 text-sm font-medium text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors cursor-pointer rounded-[4px]"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{examUi.retakeExam}</span>
        </button>

        <Link
          to="/"
          state={{ scrollTo: "peta-lontar" }}
          className="inline-flex items-center gap-2 border border-[#1E1C1A] bg-[#1E1C1A] px-6 py-2.5 text-sm font-medium text-[#F5F2EB] hover:bg-[#9A462A] hover:border-[#9A462A] transition-colors rounded-[4px]"
        >
          <span>{examUi.backToLontar}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
