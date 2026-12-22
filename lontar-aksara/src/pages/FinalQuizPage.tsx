import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { PatraDivider } from "@/components/ui/PatraDivider";
import { SimpleQuiz } from "@/components/quiz/SimpleQuiz";
import { QuizSummary } from "@/components/quiz/QuizSummary";
import type { DiagnosticCategoryId, QuizAnswerRecord } from "@/types/curriculum";

type ExamPhase = "intro" | "running" | "summary";

const DIAGNOSTIC_ORDER: DiagnosticCategoryId[] = [
  "history",
  "wianjana",
  "suara",
  "tengenan",
];

export function FinalQuizPage() {
  const { content } = useLanguage();
  const { setExamActive, saveQuizScore, markChapterCompleted } = useLearning();

  const [phase, setPhase] = useState<ExamPhase>("intro");
  const [attemptKey, setAttemptKey] = useState(0);
  const [examRecords, setExamRecords] = useState<QuizAnswerRecord[]>([]);

  const { finalQuiz, ui } = content;
  const { examUi } = ui;

  useEffect(() => {
    setExamActive(phase === "running");
    return () => {
      setExamActive(false);
    };
  }, [phase, setExamActive]);

  const handleStartExam = () => {
    setExamRecords([]);
    setAttemptKey((prev) => prev + 1);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteExam = (records: QuizAnswerRecord[]) => {
    const correctCount = records.filter((r) => r.isCorrect).length;
    saveQuizScore(4, correctCount, finalQuiz.questions.length);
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
      className="flex-1 -mt-16 pt-24 sm:pt-28 pb-20 text-chalk nv-page-canvas relative"
    >
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-5xl mx-auto"
      />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-8 space-y-8">
        {/* Seamless Header */}
        <header className="pb-8 border-b border-white/[0.09]">
          {phase === "intro" && (
            <>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                {ui.chapterUi.chapterIndicator} 04
              </span>
              <p className="mt-3 font-balinese text-2xl sm:text-3xl text-champagne" lang="ban">
                ᬧᬭᬶᬓ᭄ᬱᬮᭀᬦ᭄ᬢᬃ
              </p>
              <h1 className="mt-2 font-display font-semibold text-4xl sm:text-5xl lg:text-6xl text-chalk tracking-[-0.032em] leading-[1.02]">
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
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-champagne">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{examUi.examInProgress}</span>
                </div>
                <h1 className="font-display font-semibold text-2xl sm:text-3xl text-chalk">
                  {finalQuiz.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={handleExitExam}
                className="nv-bracket-btn font-mono text-[11px] uppercase tracking-[0.12em] text-chalk/85 hover:text-chalk cursor-pointer"
              >
                {examUi.exitExam}
              </button>
            </div>
          )}

          {phase === "summary" && (
            <>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                04 · {finalQuiz.title}
              </span>
              <h1 className="mt-2 font-display font-semibold text-4xl sm:text-5xl text-chalk tracking-[-0.032em] leading-[1.04]">
                {examUi.diagnosticHeading}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-graphite max-w-2xl leading-relaxed">
                {examUi.diagnosticSubheading}
              </p>
            </>
          )}
        </header>

        {phase === "intro" && (
          <div className="border border-white/[0.12] bg-[#111113] p-6 sm:p-8 space-y-6 rounded-[12px]">
            <div>
              <h2 className="font-display font-semibold text-3xl text-chalk leading-tight">
                {finalQuiz.introHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-graphite max-w-3xl">
                {finalQuiz.introDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {DIAGNOSTIC_ORDER.map((cat, idx) => (
                <div
                  key={cat}
                  className="border border-white/[0.1] bg-[#0C0C0E] p-4 rounded-[8px]"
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

            <div className="flex items-start gap-3 border border-white/[0.1] bg-[#0C0C0E] p-4 rounded-[8px] text-sm text-graphite">
              <Lock className="w-4 h-4 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">{finalQuiz.examModeNotice}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/"
                state={{ scrollTo: "peta-lontar" }}
                className="font-mono text-xs uppercase tracking-[0.12em] text-graphite hover:text-chalk transition-colors"
              >
                ← {examUi.backToLontar}
              </Link>

              <button
                type="button"
                onClick={handleStartExam}
                className="nv-sheen relative overflow-hidden inline-flex items-center gap-2.5 bg-chalk px-6 py-3 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors cursor-pointer rounded-[6px]"
              >
                <span className="relative">{examUi.startExam}</span>
                <ArrowRight className="relative w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {phase === "running" && (
          <div className="space-y-6">
            <SimpleQuiz
              key={`exam-${attemptKey}`}
              mode="exam"
              questions={finalQuiz.questions}
              onCompleteExam={handleCompleteExam}
            />

            <PatraDivider className="pt-4" />
          </div>
        )}

        {phase === "summary" && (
          <QuizSummary
            questions={finalQuiz.questions}
            records={examRecords}
            onRetake={handleStartExam}
          />
        )}
      </div>
    </main>
  );
}
