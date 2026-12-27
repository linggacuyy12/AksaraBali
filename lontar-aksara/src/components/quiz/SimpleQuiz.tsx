import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, HelpCircle, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import {
  clearQuizDraft,
  createInitialAttemptState,
  evaluateAttempt,
  loadQuizDraft,
  normalizeAnswer,
  saveQuizDraft,
  type QuestionAttemptState,
} from "@/lib/quiz";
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
const BALINESE_SCRIPT_RE = /[\u1B00-\u1B7F]/;

type WarningKind = "none" | "empty" | "duplicate-wrong";

export function SimpleQuiz({
  mode,
  questions,
  chapterId,
  onCompleteExam,
  nextChapterPath,
  nextChapterLabel,
}: SimpleQuizProps) {
  const { content } = useLanguage();
  const { quizScores, saveQuizScore, markChapterCompleted } = useLearning();
  const { quizUi, examUi, chapterUi } = content.ui;

  const draftKey =
    mode === "exam" ? "exam" : chapterId ? `chapter-${chapterId}` : null;
  const savedScore =
    mode === "chapter" && chapterId ? quizScores[chapterId] : undefined;

  const [initialState] = useState(() => {
    const draft = draftKey ? loadQuizDraft(draftKey, questions) : null;
    if (draft) {
      return {
        currentIndex: draft.currentIndex,
        selectedOption: draft.selectedOption,
        readingInput: draft.readingInput,
        attemptState: draft.attemptState,
        records: draft.records,
        isCompleted: false,
      };
    }
    if (mode === "chapter" && savedScore) {
      return {
        currentIndex: 0,
        selectedOption: null as number | null,
        readingInput: "",
        attemptState: createInitialAttemptState(),
        records: savedScore.records ?? [],
        isCompleted: true,
      };
    }
    return {
      currentIndex: 0,
      selectedOption: null as number | null,
      readingInput: "",
      attemptState: createInitialAttemptState(),
      records: [] as QuizAnswerRecord[],
      isCompleted: false,
    };
  });

  const [currentIndex, setCurrentIndex] = useState(initialState.currentIndex);
  const [selectedOption, setSelectedOption] = useState<number | null>(
    initialState.selectedOption,
  );
  const [readingInput, setReadingInput] = useState(initialState.readingInput);
  const [attemptState, setAttemptState] = useState<QuestionAttemptState>(
    initialState.attemptState,
  );
  const [warningKind, setWarningKind] = useState<WarningKind>("none");
  const [showHint, setShowHint] = useState(false);
  const [records, setRecords] = useState<QuizAnswerRecord[]>(
    initialState.records,
  );
  const [isCompleted, setIsCompleted] = useState(initialState.isCompleted);

  const quizCardRef = useRef<HTMLDivElement | null>(null);
  const readingInputRef = useRef<HTMLInputElement | null>(null);
  const optionButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!draftKey) return;
    if (isCompleted) {
      clearQuizDraft(draftKey);
      return;
    }
    const hasProgress =
      currentIndex > 0 ||
      records.length > 0 ||
      attemptState.attempts > 0 ||
      selectedOption !== null ||
      readingInput.trim().length > 0;
    if (hasProgress) {
      saveQuizDraft(draftKey, {
        questionIds: questions.map((q) => q.id),
        currentIndex,
        selectedOption,
        readingInput,
        attemptState,
        records,
      });
    }
  }, [
    draftKey,
    isCompleted,
    currentIndex,
    records,
    attemptState,
    selectedOption,
    readingInput,
    questions,
  ]);

  const scrollQuizCardIfNeeded = () => {
    requestAnimationFrame(() => {
      const el = quizCardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < 88 || rect.top > window.innerHeight - 120) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const focusReadingInputAtEnd = () => {
    requestAnimationFrame(() => {
      const input = readingInputRef.current;
      if (!input || input.disabled) return;
      input.focus({ preventScroll: true });
      const end = input.value.length;
      input.setSelectionRange(end, end);
    });
  };

  const focusFirstAvailableOption = (
    wrongIndices: number[],
    optionCount: number,
  ) => {
    requestAnimationFrame(() => {
      for (let i = 0; i < optionCount; i++) {
        if (wrongIndices.includes(i)) continue;
        const btn = optionButtonRefs.current[i];
        if (btn && !btn.disabled) {
          btn.focus({ preventScroll: true });
          return;
        }
      }
    });
  };

  const moveFocusBetweenOptions = (
    fromIndex: number,
    step: 1 | -1,
    wrongIndices: number[],
    optionCount: number,
  ) => {
    for (let offset = 1; offset <= optionCount; offset++) {
      const targetIndex = (fromIndex + step * offset + optionCount) % optionCount;
      if (wrongIndices.includes(targetIndex)) continue;
      const btn = optionButtonRefs.current[targetIndex];
      if (btn && !btn.disabled) {
        if (!attemptState.isSolved) {
          setSelectedOption(targetIndex);
          setWarningKind("none");
        }
        btn.focus();
        return;
      }
    }
  };

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  if (!currentQuestion && !isCompleted) return null;

  const handleCheck = () => {
    if (!currentQuestion || attemptState.isSolved) return;

    const result = evaluateAttempt(
      currentQuestion,
      attemptState,
      {
        selectedOption,
        readingInput,
      },
      mode,
    );

    if (result.outcome === "empty") {
      setWarningKind("empty");
      scrollQuizCardIfNeeded();
      if (currentQuestion.type === "reading") {
        focusReadingInputAtEnd();
      } else {
        focusFirstAvailableOption(
          attemptState.wrongOptionIndices,
          currentQuestion.options.length,
        );
      }
      return;
    }

    if (result.outcome === "duplicate-wrong") {
      setWarningKind("duplicate-wrong");
      scrollQuizCardIfNeeded();
      if (currentQuestion.type === "reading") {
        focusReadingInputAtEnd();
      } else {
        focusFirstAvailableOption(
          attemptState.wrongOptionIndices,
          currentQuestion.options.length,
        );
      }
      return;
    }

    if (result.outcome === "wrong") {
      setAttemptState(result.nextState);
      setWarningKind("none");
      scrollQuizCardIfNeeded();
      if (currentQuestion.type === "multiple-choice") {
        setSelectedOption(null);
        focusFirstAvailableOption(
          result.nextState.wrongOptionIndices,
          currentQuestion.options.length,
        );
      } else {
        focusReadingInputAtEnd();
      }
      return;
    }

    if (result.outcome === "solved" && result.record) {
      setAttemptState(result.nextState);
      setWarningKind("none");
      setRecords((prev) => [...prev, result.record!]);
      requestAnimationFrame(() => {
        nextButtonRef.current?.focus({ preventScroll: true });
      });
    }
  };

  const handleOptionKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number,
    optionCount: number,
  ) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      moveFocusBetweenOptions(
        idx,
        1,
        attemptState.wrongOptionIndices,
        optionCount,
      );
      return;
    }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      moveFocusBetweenOptions(
        idx,
        -1,
        attemptState.wrongOptionIndices,
        optionCount,
      );
      return;
    }
    if (e.key === "Enter" && !attemptState.isSolved && selectedOption === idx) {
      e.preventDefault();
      handleCheck();
    }
  };

  const handleNext = () => {
    if (!attemptState.isSolved) return;

    if (!isLastQuestion) {
      const nextQuestion = questions[currentIndex + 1];
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setReadingInput("");
      setAttemptState(createInitialAttemptState());
      setWarningKind("none");
      setShowHint(false);
      scrollQuizCardIfNeeded();
      if (nextQuestion?.type === "reading") {
        focusReadingInputAtEnd();
      }
      return;
    }

    if (draftKey) {
      clearQuizDraft(draftKey);
    }

    if (mode === "exam") {
      onCompleteExam?.(records);
      return;
    }

    if (chapterId) {
      const correctCount = records.filter((r) => r.isCorrect).length;
      saveQuizScore(chapterId, correctCount, questions.length, records);
      markChapterCompleted(chapterId);
    }
    setIsCompleted(true);
  };

  const handleRetry = () => {
    if (draftKey) {
      clearQuizDraft(draftKey);
    }
    setCurrentIndex(0);
    setSelectedOption(null);
    setReadingInput("");
    setAttemptState(createInitialAttemptState());
    setWarningKind("none");
    setShowHint(false);
    setRecords([]);
    setIsCompleted(false);
    scrollQuizCardIfNeeded();
    if (questions[0]?.type === "reading") {
      focusReadingInputAtEnd();
    }
  };

  const handleCancelRetake = () => {
    if (!savedScore) return;
    if (draftKey) {
      clearQuizDraft(draftKey);
    }
    setCurrentIndex(0);
    setSelectedOption(null);
    setReadingInput("");
    setAttemptState(createInitialAttemptState());
    setWarningKind("none");
    setShowHint(false);
    setRecords(savedScore.records ?? []);
    setIsCompleted(true);
    scrollQuizCardIfNeeded();
  };

  if (isCompleted && mode === "chapter") {
    const hasDetailedRecords = records.length > 0;
    const correctCount = hasDetailedRecords
      ? records.filter((r) => r.isCorrect).length
      : (savedScore?.score ?? 0);
    const totalCount = hasDetailedRecords
      ? questions.length
      : (savedScore?.total ?? questions.length);
    const percentage = hasDetailedRecords
      ? Math.round((correctCount / Math.max(1, totalCount)) * 100)
      : (savedScore?.percentage ?? 0);
    const wrongItems = hasDetailedRecords
      ? records
          .map((rec) => ({
            record: rec,
            question: questions.find((q) => q.id === rec.questionId),
          }))
          .filter((item) => !item.record.isCorrect && item.question)
      : [];

    return (
      <div
        ref={quizCardRef}
        className="border border-line bg-obsidian-surface p-5 sm:p-8 rounded-[12px] scroll-mt-[calc(var(--nv-nav-h)+1rem)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-line">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-sage-light">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              {quizUi.chapterCompletedToast}
            </span>
            <h3 className="mt-1.5 font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">
              {quizUi.chapterQuizDoneHeading}
            </h3>
            <p className="mt-1.5 font-mono text-xs text-sage-light">
              {quizUi.allSolvedNote.replace("{total}", String(totalCount))}
            </p>
          </div>
          <div className="border border-line bg-obsidian px-5 py-3 text-left sm:text-right rounded-[8px]">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              {quizUi.totalScoreLabel}
            </span>
            <span className="font-mono text-2xl font-semibold text-chalk">
              {correctCount}/{totalCount}
            </span>
            <span className="ml-2 font-mono text-xs font-medium text-sage-light">
              ({percentage}%)
            </span>
          </div>
        </div>

        <div className="mt-6">
          {!hasDetailedRecords ? (
            <p className="text-sm leading-relaxed text-graphite border border-line bg-obsidian-well p-4 rounded-[8px]">
              {quizUi.legacyScoreNote}
            </p>
          ) : wrongItems.length === 0 ? (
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
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0 flex-1">
                        <span className="inline-flex font-mono text-[10px] uppercase tracking-[0.12em] text-champagne border border-champagne/40 bg-champagne/10 px-2 py-0.5 rounded-[4px]">
                          {quizUi.attemptsSummary.replace(
                            "{count}",
                            String(record.attempts),
                          )}
                        </span>
                        <p className="text-sm font-medium text-chalk">
                          {question.prompt}
                        </p>
                      </div>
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

  const currentRecord = attemptState.isSolved
    ? records.find((r) => r.questionId === currentQuestion.id)
    : undefined;
  const isExamLockedWrong =
    mode === "exam" &&
    attemptState.isSolved &&
    currentRecord?.isCorrect === false;

  const isReadingMatchingLastWrong =
    !attemptState.isSolved &&
    attemptState.lastWrongNormalized !== null &&
    normalizeAnswer(readingInput) === attemptState.lastWrongNormalized;

  const firstAvailableOptionIndex =
    currentQuestion.type === "multiple-choice"
      ? currentQuestion.options.findIndex(
          (_, i) =>
            !attemptState.isSolved &&
            !attemptState.wrongOptionIndices.includes(i),
        )
      : -1;

  return (
    <div
      ref={quizCardRef}
      className="border border-line bg-obsidian-surface rounded-[12px] overflow-hidden scroll-mt-[calc(var(--nv-nav-h)+1rem)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-line bg-obsidian-elevated">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-graphite">
          {quizUi.questionOf
            .replace("{current}", String(currentIndex + 1))
            .replace("{total}", String(questions.length))}
        </span>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {mode === "chapter" && savedScore && !isCompleted && (
            <button
              type="button"
              onClick={handleCancelRetake}
              className="inline-flex min-h-9 px-2 -my-1 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-champagne hover:text-chalk transition-colors cursor-pointer"
            >
              {quizUi.cancelRetake}
            </button>
          )}
          {mode !== "exam" && currentQuestion.hint && (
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
            {mode === "exam" ? (
              <>
                {examUi.answeredLabel}:{" "}
                <strong className="text-chalk tabular-nums">
                  {records.length}/{questions.length}
                </strong>
              </>
            ) : (
              <>
                {quizUi.scoreLabel}:{" "}
                <strong className="text-chalk tabular-nums">
                  {records.filter((r) => r.isCorrect).length}
                </strong>
              </>
            )}
          </span>
        </div>
      </div>

      <div className="h-[2px] w-full bg-line">
        <div
          className="h-full bg-champagne transition-all duration-300"
          style={{
            width: `${((currentIndex + (attemptState.isSolved ? 1 : 0)) / questions.length) * 100}%`,
          }}
        />
      </div>

      <div className="p-4 sm:p-8">
        <p
          className={cn(
            "font-display font-semibold text-lg sm:text-2xl md:text-3xl text-chalk",
            BALINESE_SCRIPT_RE.test(currentQuestion.prompt)
              ? "leading-[1.45]"
              : "leading-snug",
          )}
        >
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

        {mode !== "exam" && showHint && currentQuestion.hint && (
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
              const isTriedWrong = attemptState.wrongOptionIndices.includes(idx);
              const isDisabled = attemptState.isSolved || isTriedWrong;

              let stateClasses =
                "border-line bg-obsidian-well hover:border-champagne/50 text-chalk cursor-pointer";
              let badgeClasses = "border-line text-graphite";
              let showCorrectIcon = false;
              let showWrongIcon = false;

              if (attemptState.isSolved) {
                if (isExamLockedWrong) {
                  const isUserWrongChoice =
                    idx === currentRecord?.selectedOptionIndex || isTriedWrong;
                  if (isUserWrongChoice) {
                    stateClasses = "border-rust-light bg-rust-light/12 text-chalk";
                    badgeClasses = "border-rust-light bg-rust-light text-obsidian";
                    showWrongIcon = true;
                  } else {
                    stateClasses =
                      "border-line bg-obsidian-well text-graphite opacity-65";
                  }
                } else {
                  const isCorrectChoice = idx === currentQuestion.correctIndex;
                  if (isCorrectChoice) {
                    stateClasses = "border-sage-light bg-sage-light/12 text-chalk";
                    badgeClasses = "border-sage-light bg-sage-light text-obsidian";
                    showCorrectIcon = true;
                  } else if (isTriedWrong) {
                    stateClasses = "border-rust-light/50 bg-rust-light/10 text-graphite";
                    badgeClasses = "border-rust-light/70 bg-rust-light/20 text-rust-light";
                    showWrongIcon = true;
                  } else {
                    stateClasses =
                      "border-line bg-obsidian-well text-graphite opacity-65";
                  }
                }
              } else if (isTriedWrong) {
                stateClasses =
                  "border-rust-light/45 bg-rust-light/8 text-graphite opacity-75 cursor-not-allowed";
                badgeClasses = "border-rust-light/60 bg-rust-light/15 text-rust-light";
                showWrongIcon = true;
              } else if (isSelected) {
                stateClasses =
                  "border-champagne bg-obsidian-elevated text-chalk cursor-pointer";
                badgeClasses = "border-champagne bg-champagne text-obsidian";
              }

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  ref={(el) => {
                    optionButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={
                    !isDisabled &&
                    (selectedOption === idx ||
                      (selectedOption === null &&
                        idx === firstAvailableOptionIndex))
                      ? 0
                      : -1
                  }
                  disabled={isDisabled}
                  onClick={() => {
                    setSelectedOption(idx);
                    setWarningKind("none");
                  }}
                  onKeyDown={(e) =>
                    handleOptionKeyDown(e, idx, currentQuestion.options.length)
                  }
                  className={cn(
                    "flex items-center justify-between gap-4 w-full min-h-12 text-left border px-3.5 sm:px-4 py-3 sm:py-3.5 transition-colors rounded-[6px] focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2",
                    stateClasses,
                  )}
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <span
                      className={cn(
                        "mt-0.5 sm:mt-0 inline-flex items-center justify-center w-6 h-6 border font-mono text-xs shrink-0 rounded-[4px]",
                        badgeClasses,
                      )}
                    >
                      {OPTION_LETTERS[idx] ?? idx + 1}
                    </span>
                    <span
                      className={cn(
                        BALINESE_SCRIPT_RE.test(option)
                          ? "text-base sm:text-lg leading-[1.8]"
                          : "text-sm sm:text-base leading-snug",
                      )}
                    >
                      {option}
                    </span>
                  </div>

                  {showCorrectIcon && (
                    <Check className="w-4 h-4 text-sage-light shrink-0" aria-hidden="true" />
                  )}
                  {showWrongIcon && (
                    <X
                      className={cn(
                        "w-4 h-4 shrink-0",
                        attemptState.isSolved ? "text-rust-light" : "text-rust-light/80",
                      )}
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
              ref={readingInputRef}
              type="text"
              value={readingInput}
              disabled={attemptState.isSolved}
              onChange={(e) => {
                setReadingInput(e.target.value);
                setWarningKind("none");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !attemptState.isSolved) {
                  e.preventDefault();
                  handleCheck();
                }
              }}
              placeholder={quizUi.inputPlaceholder}
              aria-label={quizUi.inputPlaceholder}
              className={cn(
                "w-full border bg-obsidian px-4 py-3.5 text-base text-chalk placeholder:text-graphite/65 focus:outline-none disabled:opacity-80 rounded-[6px] transition-colors",
                attemptState.isSolved
                  ? isExamLockedWrong
                    ? "border-rust-light"
                    : "border-sage-light"
                  : isReadingMatchingLastWrong
                    ? "border-rust-light"
                    : "border-line focus:border-champagne",
              )}
            />
          </div>
        )}

        {warningKind !== "none" && !attemptState.isSolved && (
          <p className="mt-3 font-mono text-xs text-rust-light" role="alert">
            {warningKind === "duplicate-wrong"
              ? quizUi.duplicateWrongWarning
              : quizUi.emptyAnswerWarning}
          </p>
        )}

        {!attemptState.isSolved && attemptState.attempts > 0 && (
          <div
            aria-live="polite"
            className="mt-6 border border-rust-light/70 bg-rust-light/10 p-4 sm:p-5 rounded-[8px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] font-semibold">
                <X className="w-4 h-4 text-rust-light" aria-hidden="true" />
                <span className="text-rust-light">{quizUi.incorrectFeedback}</span>
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-rust-light border border-rust-light/40 bg-obsidian/50 px-2 py-0.5 rounded-[4px] tabular-nums">
                {quizUi.attemptBadge.replace(
                  "{count}",
                  String(attemptState.attempts),
                )}
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-chalk">
              {currentQuestion.type === "multiple-choice"
                ? quizUi.tryAgainMultipleChoice
                : quizUi.tryAgainReading}
            </p>
          </div>
        )}

        {attemptState.isSolved && isExamLockedWrong && (
          <div
            aria-live="polite"
            className="mt-6 border border-rust-light/70 bg-rust-light/10 p-4 sm:p-5 rounded-[8px]"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] font-semibold">
              <X className="w-4 h-4 text-rust-light" aria-hidden="true" />
              <span className="text-rust-light">{examUi.wrongLockedTitle}</span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-chalk">
              {examUi.wrongLockedNote}
            </p>
          </div>
        )}

        {attemptState.isSolved && !isExamLockedWrong && (
          <div
            aria-live="polite"
            className="mt-6 border border-sage-light bg-sage-light/12 p-4 sm:p-5 rounded-[8px]"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] font-semibold">
              <Check className="w-4 h-4 text-sage-light" aria-hidden="true" />
              <span className="text-sage-light">
                {attemptState.attempts === 1
                  ? quizUi.correctFeedback
                  : quizUi.solvedAfterRetries.replace(
                      "{count}",
                      String(attemptState.attempts),
                    )}
              </span>
            </div>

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
          {!attemptState.isSolved ? (
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 bg-chalk px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors cursor-pointer rounded-[6px] focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
            >
              <span>
                {mode === "exam"
                  ? examUi.lockAnswer
                  : attemptState.attempts > 0
                    ? quizUi.checkAgain
                    : quizUi.checkAnswer}
              </span>
            </button>
          ) : (
            <button
              ref={nextButtonRef}
              type="button"
              onClick={handleNext}
              className="inline-flex w-full sm:w-auto min-h-11 justify-center items-center gap-2 bg-chalk px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-champagne transition-colors cursor-pointer rounded-[6px] focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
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
