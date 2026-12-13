import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { ChapterTopBar } from "@/components/layout/ChapterTopBar";
import { PatraDivider } from "@/components/ui/PatraDivider";
import { SimpleQuiz } from "@/components/quiz/SimpleQuiz";
import { QuizSummary } from "@/components/quiz/QuizSummary";
import type { QuizAnswerRecord } from "@/types/curriculum";

type ExamPhase = "intro" | "running" | "summary";

export function FinalQuizPage() {
  const { content } = useLanguage();
  const { setExamMode, saveQuizScore, markChapterCompleted } = useLearning();

  const [phase, setPhase] = useState<ExamPhase>("intro");
  const [attemptKey, setAttemptKey] = useState(0);
  const [examRecords, setExamRecords] = useState<QuizAnswerRecord[]>([]);

  const { finalQuiz, ui } = content;
  const { examUi } = ui;

  useEffect(() => {
    setExamMode(phase === "running");
    return () => {
      setExamMode(false);
    };
  }, [phase, setExamMode]);

  const handleStartExam = () => {
    setExamRecords([]);
    setAttemptKey((prev) => prev + 1);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteExam = (records: QuizAnswerRecord[]) => {
    const correctCount = records.filter((r) => r.isCorrect).length;
    saveQuizScore(5, correctCount, finalQuiz.questions.length);
    markChapterCompleted(5);
    setExamRecords(records);
    setPhase("summary");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExitExam = () => {
    setPhase("intro");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetake = () => {
    handleStartExam();
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB]">
      <ChapterTopBar chapterId={5} title={finalQuiz.title} />

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {phase === "intro" && (
          <div className="space-y-8">
            <header className="pb-8 border-b border-[#D4CBB8]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9A462A]">
                {ui.chapterUi.chapterIndicator} <span className="font-mono">05</span>
              </span>
              <p className="mt-3 font-balinese text-2xl sm:text-3xl text-[#59534B]">
                ᬧᬭᬶᬓ᭄ᬱᬮᭀᬦ᭄ᬢᬃ
              </p>
              <h1 className="mt-2 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A] tracking-[-0.03em] leading-[1.1]">
                {finalQuiz.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#59534B] max-w-3xl leading-relaxed">
                {finalQuiz.subtitle}
              </p>
            </header>

            <div className="border border-[#D4CBB8] bg-[#EAE3D5]/55 p-6 sm:p-8 space-y-6 rounded-[4px]">
              <div>
                <h2 className="font-display font-semibold text-2xl text-[#1E1C1A] tracking-[-0.02em]">
                  {finalQuiz.introHeading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#1E1C1A]/90 max-w-3xl">
                  {finalQuiz.introDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {([1, 2, 3, 4] as const).map((cid) => (
                  <div
                    key={cid}
                    className="border border-[#D4CBB8] bg-[#F5F2EB] p-4"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A462A]">
                      0{cid}
                    </span>
                    <p className="mt-1 text-sm font-medium text-[#1E1C1A]">
                      {finalQuiz.chapterLabels[cid]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3 border border-[#D4CBB8] bg-[#F5F2EB] p-4 text-sm text-[#59534B]">
                <Lock
                  className="w-4 h-4 text-[#9A462A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">{finalQuiz.examModeNotice}</p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/"
                  state={{ scrollTo: "peta-lontar" }}
                  className="text-sm font-medium text-[#59534B] hover:text-[#1E1C1A] transition-colors"
                >
                  ← {examUi.backToLontar}
                </Link>

                <button
                  type="button"
                  onClick={handleStartExam}
                  className="inline-flex items-center gap-2.5 border border-[#1E1C1A] bg-[#1E1C1A] px-6 py-3 text-sm font-medium text-[#F5F2EB] hover:bg-[#9A462A] hover:border-[#9A462A] transition-colors cursor-pointer rounded-[4px]"
                >
                  <span>{examUi.startExam}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {phase === "running" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-[#D4CBB8] bg-[#EAE3D5]/70 px-4 sm:px-6 py-3.5 rounded-[4px]">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#9A462A]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{examUi.examInProgress}</span>
              </div>
              <button
                type="button"
                onClick={handleExitExam}
                className="text-xs font-medium text-[#59534B] hover:text-[#1E1C1A] transition-colors cursor-pointer"
              >
                {examUi.exitExam}
              </button>
            </div>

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
            onRetake={handleRetake}
          />
        )}
      </div>
    </div>
  );
}
