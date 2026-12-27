import { Link } from "react-router-dom";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type {
  DiagnosticCategoryId,
  QuizAnswerRecord,
  QuizQuestion,
} from "@/types/curriculum";

interface QuizSummaryProps {
  questions: QuizQuestion[];
  records: QuizAnswerRecord[];
  onRetake: () => void;
}

const DIAGNOSTIC_CATEGORIES: DiagnosticCategoryId[] = [
  "wianjana",
  "suara",
  "tengenan",
];
const BALINESE_SCRIPT_RE = /[\u1B00-\u1B7F]/;

export function QuizSummary({ questions, records, onRetake }: QuizSummaryProps) {
  const { language, content } = useLanguage();
  const { quizUi, examUi } = content.ui;
  const { categoryLabels } = content.finalQuiz;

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
      <section className="border border-line bg-obsidian-surface p-5 sm:p-10 rounded-[12px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-champagne">
              04 · {content.finalQuiz.title}
            </span>
            <h1 className="mt-2 font-display font-semibold text-2xl sm:text-4xl text-chalk leading-[1.12]">
              {examUi.diagnosticHeading}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-graphite max-w-2xl leading-relaxed">
              {examUi.diagnosticSubheading}
            </p>
            <p className="mt-2 font-mono text-xs text-sage-light">
              {examUi.examCompletedNote.replace("{total}", String(totalQuestions))}
            </p>
          </div>

          <div className="border border-line bg-obsidian text-chalk px-6 py-4 shrink-0 rounded-[10px]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              {examUi.examScoreLabel}
            </span>
            <div className="mt-1 flex items-baseline gap-2.5">
              <span className="font-mono text-3xl sm:text-4xl font-semibold text-chalk">
                {totalCorrect}/{totalQuestions}
              </span>
              <span
                className={cn(
                  "font-mono text-sm font-medium",
                  totalPercent >= 70 ? "text-sage-light" : "text-champagne",
                )}
              >
                {totalPercent}%
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Diagnostic Category Cards */}
      <section aria-labelledby="diagnostic-breakdown-heading">
        <h3
          id="diagnostic-breakdown-heading"
          className="font-mono text-xs uppercase tracking-[0.16em] text-graphite mb-4"
        >
          {language === "en" ? "Breakdown by Topic (01-03)" : "Rincian per Topik (01-03)"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DIAGNOSTIC_CATEGORIES.map((cat, idx) => {
            const catRecords = records.filter((r) => r.diagnosticCategory === cat);
            const catTotal = questions.filter((q) => q.diagnosticCategory === cat).length;
            const correctCount = catRecords.filter((r) => r.isCorrect).length;
            const denom = catRecords.length || catTotal || 1;
            const pct = Math.round((correctCount / denom) * 100);
            const isMastered = pct >= 70;
            const meta = categoryLabels[cat];

            return (
              <div
                key={cat}
                className="border border-line bg-obsidian-surface p-4 sm:p-5 flex flex-col justify-between gap-4 rounded-[10px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-semibold text-graphite">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-0.5 font-display font-semibold text-xl sm:text-2xl text-chalk leading-snug">
                        {meta.title}
                      </h4>
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] shrink-0 rounded-[4px]",
                        isMastered
                          ? "border-sage-light text-sage-light bg-sage-light/12"
                          : "border-rust-light text-rust-light bg-rust-light/12",
                      )}
                    >
                      {isMastered && <Check className="w-3 h-3" aria-hidden="true" />}
                      {isMastered ? examUi.masteryBadge : examUi.needsReviewBadge}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between font-mono text-xs text-graphite mb-1.5">
                      <span>{correctCount}/{denom}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-2 w-full bg-obsidian border border-line rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full transition-[width] duration-500",
                          isMastered ? "bg-sage-light" : "bg-rust-light",
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-line flex justify-end">
                  <Link
                    to={meta.href}
                    className="inline-flex min-h-10 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-chalk hover:text-champagne transition-colors"
                  >
                    <span>{examUi.reviewSectionAction}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Review Missed Questions */}
      <section aria-labelledby="wrong-answers-heading">
        <h3
          id="wrong-answers-heading"
          className="font-mono text-xs uppercase tracking-[0.16em] text-graphite mb-4"
        >
          {examUi.wrongReviewHeading}
        </h3>

        {wrongItems.length === 0 ? (
          <div className="border border-sage-light/35 bg-sage-light/10 p-6 text-sm text-sage-light rounded-[10px]">
            {examUi.allCorrectNote}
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
                  ? (question.options[record.selectedOptionIndex] ?? record.userAnswer)
                  : record.userAnswer;

              return (
                <div
                  key={question.id}
                  className="border border-line bg-obsidian-surface p-4 sm:p-5 space-y-2.5 rounded-[10px]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                          {categoryLabels[question.diagnosticCategory].title}
                        </span>
                        {record.attempts > 1 && (
                          <span className="inline-flex font-mono text-[10px] uppercase tracking-[0.12em] text-champagne border border-champagne/40 bg-champagne/10 px-2 py-0.5 rounded-[4px]">
                            {quizUi.attemptsSummary.replace(
                              "{count}",
                              String(record.attempts),
                            )}
                          </span>
                        )}
                      </div>
                      <p
                        className={cn(
                          "mt-1 text-base font-medium text-chalk",
                          BALINESE_SCRIPT_RE.test(question.prompt) &&
                            "leading-[1.5]",
                        )}
                      >
                        {question.prompt}
                      </p>
                    </div>
                    {question.type === "reading" && (
                      <span
                        className="font-balinese text-2xl text-champagne bg-obsidian border border-line px-3 py-1 rounded-[6px]"
                        lang="ban"
                      >
                        {question.balinesePrompt}
                      </span>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2 text-xs pt-1">
                    <p
                      className={cn(
                        "text-rust-light",
                        BALINESE_SCRIPT_RE.test(userAnswerLabel) &&
                          "text-sm leading-[1.7]",
                      )}
                    >
                      <span className="font-mono uppercase tracking-wider mr-1.5 text-xs">
                        {examUi.yourAnswerLabel}:
                      </span>
                      {userAnswerLabel}
                    </p>
                    <p
                      className={cn(
                        "text-sage-light font-medium",
                        BALINESE_SCRIPT_RE.test(correctLabel) &&
                          "text-sm leading-[1.7]",
                      )}
                    >
                      <span className="font-mono uppercase tracking-wider mr-1.5 text-xs">
                        {quizUi.correctAnswerLabel}:
                      </span>
                      {correctLabel}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-graphite pt-2 border-t border-line">
                    {question.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="pt-6 border-t border-line flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
        <button
          type="button"
          onClick={onRetake}
          className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 border border-line bg-obsidian-surface px-5 py-2.5 text-sm font-medium text-chalk hover:border-champagne transition-colors cursor-pointer rounded-[6px]"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{examUi.retakeExam}</span>
        </button>

        <Link
          to="/"
          state={{ scrollTo: "peta-lontar" }}
          className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 bg-chalk px-6 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors rounded-[6px]"
        >
          <span>{examUi.backToLontar}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
