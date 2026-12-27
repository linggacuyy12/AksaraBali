import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, RotateCcw, ShieldCheck } from "lucide-react";
import { PageBladeTransition } from "@/components/layout/PageBladeTransition";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { PatraDivider } from "@/components/ui/PatraDivider";
import { SimpleQuiz } from "@/components/quiz/SimpleQuiz";
import { QuizSummary } from "@/components/quiz/QuizSummary";
import {
  clearQuizDraft,
  loadQuizDraft,
  orderQuestionsByIds,
  shuffleQuestions,
} from "@/lib/quiz";
import type { DiagnosticCategoryId, QuizAnswerRecord } from "@/types/curriculum";

type ExamPhase = "intro" | "running" | "summary";

const DIAGNOSTIC_ORDER: DiagnosticCategoryId[] = [
  "wianjana",
  "suara",
  "tengenan",
];

export function FinalQuizPage() {
  const { content } = useLanguage();
  const { quizScores, setExamActive, saveQuizScore, markChapterCompleted } =
    useLearning();

  const { finalQuiz, ui } = content;
  const { examUi } = ui;
  const savedExam = quizScores[4];

  const [initialSnapshot] = useState<{
    phase: ExamPhase;
    records: QuizAnswerRecord[];
    questionIds: string[];
  }>(() => {
    const initialDraft = loadQuizDraft("exam", finalQuiz.questions);
    if (initialDraft) {
      return {
        phase: "intro",
        records: savedExam?.records ?? [],
        questionIds: initialDraft.questionIds,
      };
    }
    if (savedExam?.records && savedExam.records.length > 0) {
      return {
        phase: "summary",
        records: savedExam.records,
        questionIds: finalQuiz.questions.map((q) => q.id),
      };
    }
    return {
      phase: "intro",
      records: savedExam?.records ?? [],
      questionIds: finalQuiz.questions.map((q) => q.id),
    };
  });

  const [phase, setPhase] = useState<ExamPhase>(initialSnapshot.phase);
  const [attemptKey, setAttemptKey] = useState(0);
  const [examQuestionIds, setExamQuestionIds] = useState<string[]>(
    initialSnapshot.questionIds,
  );
  const [examRecords, setExamRecords] = useState<QuizAnswerRecord[]>(
    initialSnapshot.records,
  );

  const orderedExamQuestions = orderQuestionsByIds(
    finalQuiz.questions,
    examQuestionIds,
  );

  const activeDraft =
    phase === "intro" ? loadQuizDraft("exam", finalQuiz.questions) : null;

  useEffect(() => {
    setExamActive(phase === "running");
    return () => {
      setExamActive(false);
    };
  }, [phase, setExamActive]);

  const handleStartFreshExam = () => {
    clearQuizDraft("exam");
    setExamQuestionIds(shuffleQuestions(finalQuiz.questions).map((q) => q.id));
    setExamRecords([]);
    setAttemptKey((prev) => prev + 1);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResumeExam = () => {
    const draft = loadQuizDraft("exam", finalQuiz.questions);
    if (draft) {
      setExamQuestionIds(draft.questionIds);
    } else {
      setExamQuestionIds(shuffleQuestions(finalQuiz.questions).map((q) => q.id));
    }
    setAttemptKey((prev) => prev + 1);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewSavedSummary = () => {
    if (!savedExam?.records?.length) return;
    setExamRecords(savedExam.records);
    setPhase("summary");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteExam = (records: QuizAnswerRecord[]) => {
    clearQuizDraft("exam");
    const correctCount = records.filter((r) => r.isCorrect).length;
    saveQuizScore(4, correctCount, finalQuiz.questions.length, records);
    markChapterCompleted(4);
    setExamActive(false);
    setExamRecords(records);
    setPhase("summary");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExitExam = () => {
    setExamActive(false);
    setPhase("intro");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main
      id="main-content"
      className="flex-1 -mt-[var(--nv-nav-h)] pt-[calc(var(--nv-nav-h)+1.5rem)] sm:pt-[calc(var(--nv-nav-h)+2.5rem)] [@media(orientation:landscape)_and_(max-height:520px)]:pt-[calc(var(--nv-nav-h)+1.25rem)] pb-28 sm:pb-20 text-chalk nv-page-canvas relative"
    >
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-6xl mx-auto"
      />
      <PageBladeTransition routeKey="ujian">
        <div className="relative max-w-6xl mx-auto nv-safe-x space-y-8">
          {/* Seamless Header */}
          {phase !== "summary" && (
          <header className="pb-8 border-b border-line">
            {phase === "intro" && (
              <>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                  {ui.chapterUi.chapterIndicator} 04
                </span>
                <p className="mt-3 font-balinese text-2xl sm:text-3xl text-champagne" lang="ban">
                  ᬧᬭᬶᬓ᭄ᬱᬮᭀᬦ᭄ᬢᬃ
                </p>
                <h1 className="mt-2 font-display font-semibold text-[1.85rem] sm:text-5xl lg:text-6xl text-chalk tracking-[-0.018em] leading-[1.06]">
                  {finalQuiz.title}
                </h1>
                <p className="mt-3 text-base sm:text-lg text-graphite max-w-3xl leading-relaxed">
                  {finalQuiz.subtitle}
                </p>
              </>
            )}

            {phase === "running" && (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-start gap-2 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.14em] leading-relaxed font-semibold text-champagne">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{examUi.examInProgress}</span>
                  </div>
                  <h1 className="font-display font-semibold text-xl sm:text-3xl text-chalk">
                    {finalQuiz.title}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={handleExitExam}
                  className="nv-bracket-btn min-h-10 font-mono text-[11px] uppercase tracking-[0.12em] text-chalk/85 hover:text-chalk cursor-pointer"
                >
                  {examUi.exitExam}
                </button>
              </div>
            )}
          </header>
          )}

          {phase === "intro" && (
            <div className="border border-line bg-obsidian-surface p-5 sm:p-8 space-y-6 rounded-[12px]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-chalk leading-tight">
                    {finalQuiz.introHeading}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-graphite max-w-3xl">
                    {finalQuiz.introDescription}
                  </p>
                </div>

                {savedExam && !savedExam.records?.length && (
                  <div className="border border-line bg-obsidian px-4 py-2.5 rounded-[8px] shrink-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                      {examUi.examScoreLabel}
                    </span>
                    <span className="font-mono text-lg font-semibold text-chalk">
                      {savedExam.score}/{savedExam.total}
                    </span>
                    <span className="ml-2 font-mono text-xs text-sage-light">
                      ({savedExam.percentage}%)
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {DIAGNOSTIC_ORDER.map((cat, idx) => (
                  <div
                    key={cat}
                    className="border border-line bg-obsidian-well p-4 rounded-[8px]"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne font-semibold">
                      0{idx + 1}
                    </span>
                    <p className="mt-1 text-sm font-medium text-chalk">
                      {finalQuiz.categoryLabels[cat].title}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3 border border-line bg-obsidian-well p-4 rounded-[8px] text-sm text-graphite">
                <Lock className="w-4 h-4 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{finalQuiz.examModeNotice}</p>
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                <Link
                  to="/"
                  state={{ scrollTo: "peta-lontar" }}
                  className="inline-flex min-h-10 items-center justify-center sm:justify-start font-mono text-xs uppercase tracking-[0.12em] text-graphite hover:text-chalk transition-colors"
                >
                  ← {examUi.backToLontar}
                </Link>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {activeDraft ? (
                    <>
                      <button
                        type="button"
                        onClick={handleStartFreshExam}
                        className="inline-flex min-h-12 justify-center items-center gap-2 border border-line bg-obsidian-well px-5 py-3 text-sm font-medium text-chalk hover:border-champagne transition-colors cursor-pointer rounded-[6px]"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>{examUi.restartExam}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleResumeExam}
                        className="nv-sheen relative overflow-hidden inline-flex min-h-12 justify-center items-center gap-2.5 bg-chalk px-6 py-3 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors cursor-pointer rounded-[6px]"
                      >
                        <span className="relative">
                          {examUi.resumeExam
                            .replace("{current}", String(activeDraft.currentIndex + 1))
                            .replace("{total}", String(finalQuiz.questions.length))}
                        </span>
                        <ArrowRight className="relative w-4 h-4" aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <>
                      {savedExam?.records && savedExam.records.length > 0 && (
                        <button
                          type="button"
                          onClick={handleViewSavedSummary}
                          className="inline-flex min-h-12 justify-center items-center gap-2 border border-line bg-obsidian-well px-5 py-3 text-sm font-medium text-chalk hover:border-champagne transition-colors cursor-pointer rounded-[6px]"
                        >
                          <span>{examUi.viewLastResult}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleStartFreshExam}
                        className="nv-sheen relative overflow-hidden inline-flex min-h-12 justify-center items-center gap-2.5 bg-chalk px-6 py-3 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors cursor-pointer rounded-[6px]"
                      >
                        <span className="relative">{examUi.startExam}</span>
                        <ArrowRight className="relative w-4 h-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {phase === "running" && (
            <div className="space-y-6">
              <SimpleQuiz
                key={`exam-${attemptKey}`}
                mode="exam"
                questions={orderedExamQuestions}
                onCompleteExam={handleCompleteExam}
              />

              <PatraDivider className="pt-4" />
            </div>
          )}

          {phase === "summary" && (
            <QuizSummary
              questions={finalQuiz.questions}
              records={examRecords}
              onRetake={handleStartFreshExam}
            />
          )}
        </div>
      </PageBladeTransition>
    </main>
  );
}
