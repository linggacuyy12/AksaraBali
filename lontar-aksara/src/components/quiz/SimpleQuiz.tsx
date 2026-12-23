import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, HelpCircle, RotateCcw, X } from "lucide-react";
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

  if (!currentQuestion && !isCompleted) return null;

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
          diagnosticCategory: currentQuestion.diagnosticCategory,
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
        diagnosticCategory: currentQuestion.diagnosticCategory,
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
      <div className="border border-line bg-obsidian-surface p-5 sm:p-8 rounded-[12px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-line">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-sage-light">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              {quizUi.chapterCompletedToast}
            </span>
            <h3 className="mt-1.5 font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">
              {quizUi.chapterQuizDoneHeading}
            </h3>
          </div>
          <div className="border border-line bg-obsidian px-5 py-3 text-left sm:text-right rounded-[8px]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              {quizUi.totalScoreLabel}
            </span>
            <span className="font-mono text-2xl font-semibold text-chalk">
              {correctCount}/{questions.length}
            </span>
            <span className="ml-2 font-mono text-xs font-medium text-sage-light">
              ({percentage}%)
            </span>
          </div>
        </div>

        <div className="mt-6">
          {wrongItems.length === 0 ? (
            <p className="text-sm leading-relaxed text-sage-light border border-sage-light/35 bg-sage-light/10 p-4 rounded-[8px]">
              {quizUi.noMistakes}
            </p>
          ) : (
            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-graphite">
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
                    ? (question.options[record.selectedOptionIndex] ?? record.userAnswer)
                    : record.userAnswer;

                return (
                  <div
                    key={question.id}
                    className="border border-line bg-obsidian-well p-4 space-y-2 rounded-[8px]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-chalk">{question.prompt}</p>
                      {question.type === "reading" && (
                        <span className="font-balinese text-xl text-champagne shrink-0" lang="ban">
                          {question.balinesePrompt}
                        </span>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2 text-xs">
                      <p className="text-rust-light">
                        <span className="font-mono uppercase tracking-wider mr-1.5">
                          {quizUi.yourAnswerLabel}:
                        </span>
                        {userAnswerLabel}
                      </p>
                      <p className="text-sage-light font-medium">
                        <span className="font-mono uppercase tracking-wider mr-1.5">
                          {quizUi.correctAnswerLabel}:
                        </span>
                        {correctLabel}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed text-graphite pt-2 border-t border-line">
                      {question.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 border border-line bg-obsidian-well px-4 py-2.5 text-sm font-medium text-chalk hover:border-champagne transition-colors cursor-pointer rounded-[6px]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {quizUi.retryQuiz}
          </button>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-2.5">
            <Link
              to="/"
              state={{ scrollTo: "peta-lontar" }}
              className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 border border-line bg-obsidian-well px-4 py-2.5 text-sm font-medium text-chalk hover:border-champagne transition-colors rounded-[6px]"
            >
              {chapterUi.backToMap}
            </Link>
            {nextChapterPath && nextChapterLabel && (
              <Link
                to={nextChapterPath}
                state={{ transitionDir: 1 }}
                className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 bg-chalk px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors rounded-[6px]"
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
    <div className="border border-line bg-obsidian-surface rounded-[12px] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-line bg-obsidian-elevated">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-graphite">
          {quizUi.questionOf
            .replace("{current}", String(currentIndex + 1))
            .replace("{total}", String(questions.length))}
        </span>

        <div className="flex items-center gap-4">
          {currentQuestion.hint && (
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex min-h-9 px-2 -my-1 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite hover:text-chalk transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              {quizUi.hintLabel}
            </button>
          )}
          <span className="font-mono text-xs text-graphite">
            {quizUi.scoreLabel}:{" "}
            <strong className="text-chalk">
              {records.filter((r) => r.isCorrect).length}
            </strong>
          </span>
        </div>
      </div>

      <div className="h-[2px] w-full bg-line">
        <div
          className="h-full bg-champagne transition-all duration-300"
          style={{
            width: `${((currentIndex + (hasChecked ? 1 : 0)) / questions.length) * 100}%`,
          }}
        />
      </div>

      <div className="p-4 sm:p-8">
        <p className="font-display font-semibold text-lg sm:text-2xl md:text-3xl leading-snug text-chalk">
          {currentQuestion.prompt}
        </p>

        {currentQuestion.type === "multiple-choice" && currentQuestion.promptGlyph && (
          <div className="mt-5 inline-flex max-w-full items-center justify-center bg-obsidian rounded-[10px] px-5 sm:px-7 py-4 sm:py-5 border border-line">
            <span className="font-balinese text-3xl sm:text-5xl text-champagne leading-normal break-words max-w-full" lang="ban">
              {currentQuestion.promptGlyph}
            </span>
          </div>
        )}

        {currentQuestion.type === "reading" && (
          <div className="mt-5 bg-obsidian rounded-[10px] p-6 sm:p-8 text-center border border-line">
            <p className="font-balinese text-3xl sm:text-5xl text-champagne leading-relaxed tracking-wide break-words" lang="ban">
              {currentQuestion.balinesePrompt}
            </p>
            {currentQuestion.phoneticGuide && (
              <p className="mt-3 font-mono text-xs text-graphite">
                {currentQuestion.phoneticGuide}
              </p>
            )}
          </div>
        )}

        {showHint && currentQuestion.hint && (
          <div className="mt-4 border-l-2 border-champagne bg-obsidian-well px-4 py-2.5 text-xs text-chalk/88 rounded-r-[6px]">
            <span className="font-mono uppercase tracking-wider text-champagne mr-2 font-semibold">
              {quizUi.hintLabel}:
            </span>
            {currentQuestion.hint}
          </div>
        )}

        {currentQuestion.type === "multiple-choice" ? (
          <div role="radiogroup" aria-label={currentQuestion.prompt} className="mt-6 grid grid-cols-1 gap-2.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectChoice = idx === currentQuestion.correctIndex;

              let stateClasses =
                "border-line bg-obsidian-well hover:border-champagne/50 text-chalk";
              if (hasChecked) {
                if (isCorrectChoice) stateClasses = "border-sage-light bg-sage-light/12 text-chalk";
                else if (isSelected && !isCorrectChoice)
                  stateClasses = "border-rust-light bg-rust-light/12 text-chalk";
                else stateClasses = "border-line bg-obsidian-well text-graphite opacity-65";
              } else if (isSelected) {
                stateClasses = "border-champagne bg-obsidian-elevated text-chalk";
              }

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={hasChecked}
                  onClick={() => {
                    setSelectedOption(idx);
                    setShowEmptyWarning(false);
                  }}
                  className={cn(
                    "flex items-center justify-between gap-4 w-full min-h-12 text-left border px-3.5 sm:px-4 py-3 sm:py-3.5 transition-colors rounded-[6px]",
                    !hasChecked && "cursor-pointer",
                    stateClasses,
                  )}
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <span
                      className={cn(
                        "mt-0.5 sm:mt-0 inline-flex items-center justify-center w-6 h-6 border font-mono text-xs shrink-0 rounded-[4px]",
                        hasChecked && isCorrectChoice
                          ? "border-sage-light bg-sage-light text-obsidian"
                          : hasChecked && isSelected && !isCorrectChoice
                            ? "border-rust-light bg-rust-light text-obsidian"
                            : isSelected
                              ? "border-champagne bg-champagne text-obsidian"
                              : "border-line text-graphite",
                      )}
                    >
                      {OPTION_LETTERS[idx] ?? idx + 1}
                    </span>
                    <span className="text-sm sm:text-base leading-snug">{option}</span>
                  </div>

                  {hasChecked && isCorrectChoice && (
                    <Check className="w-4 h-4 text-sage-light shrink-0" aria-hidden="true" />
                  )}
                  {hasChecked && isSelected && !isCorrectChoice && (
                    <X className="w-4 h-4 text-rust-light shrink-0" aria-hidden="true" />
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
              className="w-full border border-line bg-obsidian px-4 py-3.5 text-base text-chalk placeholder:text-graphite/65 focus:outline-none focus:border-champagne disabled:opacity-80 rounded-[6px]"
            />
          </div>
        )}

        {showEmptyWarning && !hasChecked && (
          <p className="mt-3 font-mono text-xs text-rust-light">
            {quizUi.emptyAnswerWarning}
          </p>
        )}

        {hasChecked && (
          <div
            aria-live="polite"
            className={cn(
              "mt-6 border p-4 sm:p-5 rounded-[8px]",
              isCurrentCorrect
                ? "border-sage-light bg-sage-light/12"
                : "border-rust-light bg-rust-light/12",
            )}
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] font-semibold">
              {isCurrentCorrect ? (
                <>
                  <Check className="w-4 h-4 text-sage-light" aria-hidden="true" />
                  <span className="text-sage-light">{quizUi.correctFeedback}</span>
                </>
              ) : (
                <>
                  <X className="w-4 h-4 text-rust-light" aria-hidden="true" />
                  <span className="text-rust-light">{quizUi.incorrectFeedback}</span>
                </>
              )}
            </div>

            {currentQuestion.type === "reading" && !isCurrentCorrect && (
              <p className="mt-2 font-mono text-xs text-sage-light">
                {quizUi.correctAnswerLabel}:{" "}
                <strong className="text-sm">{currentQuestion.correctAnswer}</strong>
              </p>
            )}

            <p className="mt-2 text-sm leading-relaxed text-chalk">
              {currentQuestion.explanation}
            </p>
            {currentQuestion.type === "reading" && currentQuestion.meaning && (
              <p className="mt-1 font-mono text-xs text-graphite">
                {currentQuestion.meaning}
              </p>
            )}
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-line flex justify-end">
          {!hasChecked ? (
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 bg-chalk px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors cursor-pointer rounded-[6px]"
            >
              <span>{quizUi.checkAnswer}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 bg-chalk px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors cursor-pointer rounded-[6px]"
            >
              <span>{isLastQuestion ? quizUi.finishQuiz : quizUi.nextQuestion}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
