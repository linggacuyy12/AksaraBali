import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  HelpCircle,
  RotateCcw,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { isReadingCorrect } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import type {
  CoreChapterId,
  QuizAnswerRecord,
  QuizQuestion,
} from "@/types/curriculum";

interface SimpleQuizProps {
  mode: "chapter" | "exam";
  questions: QuizQuestion[];
  chapterId?: CoreChapterId;
  onCompleteExam?: (records: QuizAnswerRecord[]) => void;
  nextChapterPath?: string;
  nextChapterLabel?: string;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

export function SimpleQuiz({
  mode,
  questions,
  chapterId,
  onCompleteExam,
  nextChapterPath,
  nextChapterLabel,
}: SimpleQuizProps) {
  const { content } = useLanguage();
  const { saveQuizScore, markChapterCompleted } = useLearning();
  const { quizUi, chapterUi } = content.ui;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [readingInput, setReadingInput] = useState("");
  const [hasChecked, setHasChecked] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [showEmptyWarning, setShowEmptyWarning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [records, setRecords] = useState<QuizAnswerRecord[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  if (!currentQuestion && !isCompleted) {
    return null;
  }

  const handleCheck = () => {
    if (!currentQuestion || hasChecked) return;

    if (currentQuestion.type === "multiple-choice") {
      if (selectedOption === null) {
        setShowEmptyWarning(true);
        return;
      }
      const correct = selectedOption === currentQuestion.correctIndex;
      const userAnswer = currentQuestion.options[selectedOption] ?? "";
      setIsCurrentCorrect(correct);
      setShowEmptyWarning(false);
      setHasChecked(true);
      setRecords((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          chapterId: currentQuestion.chapterId,
          isCorrect: correct,
          userAnswer,
          selectedOptionIndex: selectedOption,
        },
      ]);
      return;
    }

    const trimmed = readingInput.trim();
    if (!trimmed) {
      setShowEmptyWarning(true);
      return;
    }

    const correct = isReadingCorrect(currentQuestion, trimmed);
    setIsCurrentCorrect(correct);
    setShowEmptyWarning(false);
    setHasChecked(true);
    setRecords((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        chapterId: currentQuestion.chapterId,
        isCorrect: correct,
        userAnswer: trimmed,
      },
    ]);
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setReadingInput("");
      setHasChecked(false);
      setIsCurrentCorrect(false);
      setShowEmptyWarning(false);
      setShowHint(false);
      return;
    }

    if (mode === "exam") {
      onCompleteExam?.(records);
      return;
    }

    if (chapterId) {
      const correctCount = records.filter((r) => r.isCorrect).length;
      saveQuizScore(chapterId, correctCount, questions.length);
      markChapterCompleted(chapterId);
    }
    setIsCompleted(true);
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setReadingInput("");
    setHasChecked(false);
    setIsCurrentCorrect(false);
    setShowEmptyWarning(false);
    setShowHint(false);
    setRecords([]);
    setIsCompleted(false);
  };

  if (isCompleted && mode === "chapter") {
    const correctCount = records.filter((r) => r.isCorrect).length;
    const percentage = Math.round((correctCount / questions.length) * 100);
    const wrongItems = records
      .map((rec) => ({
        record: rec,
        question: questions.find((q) => q.id === rec.questionId),
      }))
      .filter((item) => !item.record.isCorrect && item.question);

    return (
      <div className="border border-[#D4CBB8] bg-[#EAE3D5]/55 p-6 sm:p-8 rounded-[2px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#D4CBB8]">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#3D4F42]">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              {quizUi.chapterCompletedToast}
            </span>
            <h3 className="mt-1.5 font-display font-semibold text-2xl text-[#1E1C1A] tracking-[-0.02em]">
              {quizUi.chapterQuizDoneHeading}
            </h3>
          </div>
          <div className="border border-[#D4CBB8] bg-[#F5F2EB] px-5 py-3 text-left sm:text-right rounded-[4px]">
            <span className="block text-[11px] font-medium text-[#59534B]">
              {quizUi.totalScoreLabel}
            </span>
            <span className="font-display font-bold text-2xl text-[#1E1C1A]">
              {correctCount}/{questions.length}
            </span>
            <span className="ml-2 font-mono text-xs font-medium text-[#3D4F42]">
              ({percentage}%)
            </span>
          </div>
        </div>

        <div className="mt-6">
          {wrongItems.length === 0 ? (
            <p className="text-sm leading-relaxed text-[#3D4F42] border border-[#3D4F42]/30 bg-[#3D4F42]/5 p-4">
              {quizUi.noMistakes}
            </p>
          ) : (
            <div className="space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#59534B]">
                {quizUi.wrongReviewHeading}
              </h4>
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
                    className="border border-[#D4CBB8] bg-[#F5F2EB] p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-[#1E1C1A]">
                        {question.prompt}
                      </p>
                      {question.type === "reading" && (
                        <span className="font-balinese text-xl text-[#1E1C1A] shrink-0">
                          {question.balinesePrompt}
                        </span>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2 text-xs">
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
                    <p className="text-xs leading-relaxed text-[#59534B] pt-1 border-t border-[#D4CBB8]/70">
                      {question.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-[#D4CBB8] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 border border-[#D4CBB8] bg-[#F5F2EB] px-4 py-2.5 text-sm font-medium text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors cursor-pointer rounded-[4px]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {quizUi.retryQuiz}
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              state={{ scrollTo: "peta-lontar" }}
              className="inline-flex items-center gap-2 border border-[#D4CBB8] bg-[#F5F2EB] px-4 py-2.5 text-sm font-medium text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors rounded-[4px]"
            >
              {chapterUi.backToMap}
            </Link>
            {nextChapterPath && nextChapterLabel && (
              <Link
                to={nextChapterPath}
                className="inline-flex items-center gap-2 border border-[#1E1C1A] bg-[#1E1C1A] px-5 py-2.5 text-sm font-medium text-[#F5F2EB] hover:bg-[#9A462A] hover:border-[#9A462A] transition-colors rounded-[4px]"
              >
                <span>{nextChapterLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-[#D4CBB8] bg-[#F5F2EB] rounded-[2px]">
      {/* Header Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#D4CBB8] bg-[#EAE3D5]/45">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#59534B]">
            {quizUi.questionOf
              .replace("{current}", String(currentIndex + 1))
              .replace("{total}", String(questions.length))}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {currentQuestion.hint && (
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#59534B] hover:text-[#1E1C1A] transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              {quizUi.hintLabel}
            </button>
          )}
          <span className="font-mono text-xs text-[#59534B]">
            {quizUi.scoreLabel}:{" "}
            <strong className="text-[#1E1C1A]">
              {records.filter((r) => r.isCorrect).length}
            </strong>
          </span>
        </div>
      </div>

      {/* Thin progress line */}
      <div className="h-[2px] w-full bg-[#D4CBB8]/50">
        <div
          className="h-full bg-[#3D4F42] transition-all duration-300"
          style={{
            width: `${((currentIndex + (hasChecked ? 1 : 0)) / questions.length) * 100}%`,
          }}
        />
      </div>

      {/* Question Body */}
      <div className="p-5 sm:p-8">
        <p className="font-display font-semibold text-xl sm:text-2xl leading-snug text-[#1E1C1A] tracking-[-0.02em]">
          {currentQuestion.prompt}
        </p>

        {currentQuestion.type === "multiple-choice" &&
          currentQuestion.promptGlyph && (
            <div className="mt-5 inline-flex items-center justify-center border border-[#D4CBB8] bg-[#EAE3D5]/60 px-6 py-4">
              <span className="font-balinese text-4xl sm:text-5xl text-[#1E1C1A] leading-normal">
                {currentQuestion.promptGlyph}
              </span>
            </div>
          )}

        {currentQuestion.type === "reading" && (
          <div className="mt-5 border border-[#D4CBB8] bg-[#EAE3D5]/60 p-6 sm:p-8 text-center">
            <p className="font-balinese text-4xl sm:text-5xl text-[#1E1C1A] leading-relaxed tracking-wide">
              {currentQuestion.balinesePrompt}
            </p>
            {currentQuestion.phoneticGuide && (
              <p className="mt-3 font-mono text-xs text-[#59534B]">
                {currentQuestion.phoneticGuide}
              </p>
            )}
          </div>
        )}

        {showHint && currentQuestion.hint && (
          <div className="mt-4 border-l-2 border-[#B85A3A] bg-[#EAE3D5]/55 px-4 py-2.5 text-xs text-[#59534B]">
            <span className="font-mono uppercase tracking-wider text-[#9A462A] mr-2">
              {quizUi.hintLabel}:
            </span>
            {currentQuestion.hint}
          </div>
        )}

        {/* Answer Area */}
        {currentQuestion.type === "multiple-choice" ? (
          <div
            role="radiogroup"
            aria-label={currentQuestion.prompt}
            className="mt-6 grid grid-cols-1 gap-2.5"
          >
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectChoice = idx === currentQuestion.correctIndex;

              let stateClasses =
                "border-[#D4CBB8] bg-[#F5F2EB] hover:border-[#1E1C1A]/60 text-[#1E1C1A]";
              if (hasChecked) {
                if (isCorrectChoice) {
                  stateClasses =
                    "border-[#3D4F42] bg-[#3D4F42]/10 text-[#1E1C1A]";
                } else if (isSelected && !isCorrectChoice) {
                  stateClasses =
                    "border-[#9A462A] bg-[#9A462A]/10 text-[#1E1C1A]";
                } else {
                  stateClasses =
                    "border-[#D4CBB8] bg-[#F5F2EB] text-[#59534B] opacity-70";
                }
              } else if (isSelected) {
                stateClasses =
                  "border-[#1E1C1A] bg-[#EAE3D5] text-[#1E1C1A]";
              }

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  disabled={hasChecked}
                  onClick={() => {
                    setSelectedOption(idx);
                    setShowEmptyWarning(false);
                  }}
                  className={cn(
                    "flex items-center justify-between gap-4 w-full text-left border px-4 py-3.5 transition-colors rounded-[2px]",
                    !hasChecked && "cursor-pointer",
                    stateClasses,
                  )}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center w-6 h-6 border font-mono text-xs shrink-0",
                        hasChecked && isCorrectChoice
                          ? "border-[#3D4F42] bg-[#3D4F42] text-[#F5F2EB]"
                          : hasChecked && isSelected && !isCorrectChoice
                            ? "border-[#9A462A] bg-[#9A462A] text-[#F5F2EB]"
                            : isSelected
                              ? "border-[#1E1C1A] bg-[#1E1C1A] text-[#F5F2EB]"
                              : "border-[#D4CBB8] text-[#59534B]",
                      )}
                    >
                      {OPTION_LETTERS[idx] ?? idx + 1}
                    </span>
                    <span className="text-sm sm:text-base leading-snug">
                      {option}
                    </span>
                  </div>

                  {hasChecked && isCorrectChoice && (
                    <Check
                      className="w-4 h-4 text-[#3D4F42] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {hasChecked && isSelected && !isCorrectChoice && (
                    <X
                      className="w-4 h-4 text-[#9A462A] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-6">
            <input
              type="text"
              value={readingInput}
              disabled={hasChecked}
              onChange={(e) => {
                setReadingInput(e.target.value);
                setShowEmptyWarning(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !hasChecked) {
                  e.preventDefault();
                  handleCheck();
                }
              }}
              placeholder={quizUi.inputPlaceholder}
              aria-label={quizUi.inputPlaceholder}
              className="w-full border border-[#D4CBB8] bg-[#EAE3D5]/35 px-4 py-3.5 text-base text-[#1E1C1A] placeholder:text-[#59534B]/70 focus:outline-none focus:border-[#1E1C1A] disabled:opacity-80 rounded-[2px]"
            />
          </div>
        )}

        {showEmptyWarning && !hasChecked && (
          <p className="mt-3 font-mono text-xs text-[#9A462A]">
            {quizUi.emptyAnswerWarning}
          </p>
        )}

        {/* Instant Feedback Panel */}
        {hasChecked && (
          <div
            className={cn(
              "mt-6 border p-4 sm:p-5 rounded-[2px]",
              isCurrentCorrect
                ? "border-[#3D4F42] bg-[#3D4F42]/8"
                : "border-[#9A462A] bg-[#9A462A]/8",
            )}
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] font-medium">
              {isCurrentCorrect ? (
                <>
                  <Check className="w-4 h-4 text-[#3D4F42]" aria-hidden="true" />
                  <span className="text-[#3D4F42]">
                    {quizUi.correctFeedback}
                  </span>
                </>
              ) : (
                <>
                  <X className="w-4 h-4 text-[#9A462A]" aria-hidden="true" />
                  <span className="text-[#9A462A]">
                    {quizUi.incorrectFeedback}
                  </span>
                </>
              )}
            </div>

            {currentQuestion.type === "reading" && !isCurrentCorrect && (
              <p className="mt-2 text-xs font-mono text-[#3D4F42]">
                {quizUi.correctAnswerLabel}:{" "}
                <strong className="text-sm">{currentQuestion.correctAnswer}</strong>
              </p>
            )}

            <p className="mt-2.5 text-sm leading-relaxed text-[#1E1C1A]">
              {currentQuestion.explanation}
            </p>
            {currentQuestion.type === "reading" && currentQuestion.meaning && (
              <p className="mt-1.5 font-mono text-xs text-[#59534B]">
                {currentQuestion.meaning}
              </p>
            )}
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-6 pt-5 border-t border-[#D4CBB8] flex justify-end">
          {!hasChecked ? (
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex items-center gap-2 border border-[#1E1C1A] bg-[#1E1C1A] px-5 py-2.5 text-sm font-medium text-[#F5F2EB] hover:bg-[#9A462A] hover:border-[#9A462A] transition-colors cursor-pointer rounded-[4px]"
            >
              <span>{quizUi.checkAnswer}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 border border-[#1E1C1A] bg-[#1E1C1A] px-5 py-2.5 text-sm font-medium text-[#F5F2EB] hover:bg-[#3D4F42] hover:border-[#3D4F42] transition-colors cursor-pointer rounded-[4px]"
            >
              <span>
                {isLastQuestion ? quizUi.finishQuiz : quizUi.nextQuestion}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
