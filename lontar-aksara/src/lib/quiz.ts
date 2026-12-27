import type {
  DiagnosticCategoryId,
  QuizAnswerRecord,
  QuizQuestion,
  ReadingQuestion,
} from "@/types/curriculum";

function countChar(text: string, char: string): number {
  return text.split(char).length - 1;
}

/**
 * Normalize transliteration answers so comparisons ignore accents/diacritics,
 * casing, non-structural punctuation (including Balinese carik siki/kalih),
 * and extra spaces, while preserving Latin periods (.) and commas (,).
 */
export function normalizeAnswer(value: string): string {
  const normalized = value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[!?;:'"()[\]\-᭞᭟]/g, " ")
    .replace(/\s*([.,])\s*/g, "$1 ")
    .replace(/\s+/g, " ")
    .trim();

  return /[a-z0-9]/.test(normalized) ? normalized : "";
}

/**
 * Evaluate a reading question against `correctAnswer` and `acceptedAnswers`,
 * strictly enforcing Latin `.` for carik kalih (`᭟`) and `,` for carik siki (`᭞`).
 */
export function isReadingCorrect(
  question: ReadingQuestion,
  userInput: string,
): boolean {
  const normalizedInput = normalizeAnswer(userInput);
  if (!normalizedInput) return false;

  const requiredPeriods = countChar(question.balinesePrompt, "᭟");
  const requiredCommas = countChar(question.balinesePrompt, "᭞");

  if (countChar(normalizedInput, ".") !== requiredPeriods) {
    return false;
  }
  if (countChar(normalizedInput, ",") !== requiredCommas) {
    return false;
  }

  const accepted = [question.correctAnswer, ...question.acceptedAnswers].map(
    normalizeAnswer,
  );
  return accepted.includes(normalizedInput);
}

export interface QuestionAttemptState {
  attempts: number;
  isSolved: boolean;
  wrongOptionIndices: number[];
  lastWrongNormalized: string | null;
  firstWrongAnswer: string | null;
  firstWrongOptionIndex?: number;
}

export type AttemptOutcome = "empty" | "duplicate-wrong" | "wrong" | "solved";
export type QuizMode = "chapter" | "exam";

function getRandomUnit(): number {
  if (
    typeof globalThis !== "undefined" &&
    globalThis.crypto &&
    typeof globalThis.crypto.getRandomValues === "function"
  ) {
    const buffer = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buffer);
    return buffer[0] / 0x100000000;
  }
  return Math.random();
}

export function shuffleQuestions<T extends { id: string }>(
  items: readonly T[],
  rng: () => number = getRandomUnit,
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function orderQuestionsByIds<T extends { id: string }>(
  questions: readonly T[],
  ids: readonly string[],
): T[] {
  if (ids.length !== questions.length) return [...questions];
  const byId = new Map<string, T>();
  for (const question of questions) {
    byId.set(question.id, question);
  }
  const ordered: T[] = [];
  for (const id of ids) {
    const found = byId.get(id);
    if (!found) return [...questions];
    ordered.push(found);
  }
  return ordered;
}

export function createInitialAttemptState(): QuestionAttemptState {
  return {
    attempts: 0,
    isSolved: false,
    wrongOptionIndices: [],
    lastWrongNormalized: null,
    firstWrongAnswer: null,
  };
}

/**
 * Evaluate a single submission.
 * - In "chapter" mode: retry-until-correct (no record until solved).
 * - In "exam" mode: single attempt (locks immediately on any non-empty answer).
 */
export function evaluateAttempt(
  question: QuizQuestion,
  state: QuestionAttemptState,
  submission: { selectedOption: number | null; readingInput: string },
  mode: QuizMode = "chapter",
): {
  outcome: AttemptOutcome;
  nextState: QuestionAttemptState;
  record?: QuizAnswerRecord;
} {
  if (state.isSolved) {
    return { outcome: "solved", nextState: state };
  }

  if (question.type === "multiple-choice") {
    const { selectedOption } = submission;
    if (
      selectedOption === null ||
      (mode !== "exam" && state.wrongOptionIndices.includes(selectedOption))
    ) {
      return { outcome: "empty", nextState: state };
    }

    if (mode === "exam") {
      const isCorrect = selectedOption === question.correctIndex;
      const chosenText = question.options[selectedOption] ?? "";
      const record: QuizAnswerRecord = {
        questionId: question.id,
        diagnosticCategory: question.diagnosticCategory,
        isCorrect,
        attempts: 1,
        userAnswer: chosenText,
        selectedOptionIndex: selectedOption,
      };
      return {
        outcome: "solved",
        nextState: {
          ...state,
          attempts: 1,
          isSolved: true,
          wrongOptionIndices: isCorrect ? [] : [selectedOption],
          firstWrongAnswer: isCorrect ? null : chosenText,
          firstWrongOptionIndex: isCorrect ? undefined : selectedOption,
        },
        record,
      };
    }

    const nextAttempts = state.attempts + 1;
    if (selectedOption !== question.correctIndex) {
      return {
        outcome: "wrong",
        nextState: {
          ...state,
          attempts: nextAttempts,
          isSolved: false,
          wrongOptionIndices: [...state.wrongOptionIndices, selectedOption],
          firstWrongAnswer:
            state.firstWrongAnswer ?? (question.options[selectedOption] ?? ""),
          firstWrongOptionIndex: state.firstWrongOptionIndex ?? selectedOption,
        },
      };
    }

    const record: QuizAnswerRecord = {
      questionId: question.id,
      diagnosticCategory: question.diagnosticCategory,
      isCorrect: nextAttempts === 1,
      attempts: nextAttempts,
      userAnswer:
        state.firstWrongAnswer ?? (question.options[selectedOption] ?? ""),
      selectedOptionIndex: state.firstWrongOptionIndex ?? selectedOption,
    };

    return {
      outcome: "solved",
      nextState: {
        ...state,
        attempts: nextAttempts,
        isSolved: true,
      },
      record,
    };
  }

  const trimmed = submission.readingInput.trim();
  const normalized = normalizeAnswer(trimmed);
  if (!trimmed || !normalized) {
    return { outcome: "empty", nextState: state };
  }

  if (mode === "exam") {
    const isCorrect = isReadingCorrect(question, trimmed);
    const record: QuizAnswerRecord = {
      questionId: question.id,
      diagnosticCategory: question.diagnosticCategory,
      isCorrect,
      attempts: 1,
      userAnswer: trimmed,
    };
    return {
      outcome: "solved",
      nextState: {
        ...state,
        attempts: 1,
        isSolved: true,
        lastWrongNormalized: isCorrect ? null : normalized,
        firstWrongAnswer: isCorrect ? null : trimmed,
      },
      record,
    };
  }

  if (isReadingCorrect(question, trimmed)) {
    const nextAttempts = state.attempts + 1;
    const record: QuizAnswerRecord = {
      questionId: question.id,
      diagnosticCategory: question.diagnosticCategory,
      isCorrect: nextAttempts === 1,
      attempts: nextAttempts,
      userAnswer: state.firstWrongAnswer ?? trimmed,
    };

    return {
      outcome: "solved",
      nextState: {
        ...state,
        attempts: nextAttempts,
        isSolved: true,
        lastWrongNormalized: null,
      },
      record,
    };
  }

  if (
    state.lastWrongNormalized !== null &&
    state.lastWrongNormalized === normalized
  ) {
    return { outcome: "duplicate-wrong", nextState: state };
  }

  const nextAttempts = state.attempts + 1;
  return {
    outcome: "wrong",
    nextState: {
      ...state,
      attempts: nextAttempts,
      isSolved: false,
      lastWrongNormalized: normalized,
      firstWrongAnswer: state.firstWrongAnswer ?? trimmed,
    },
  };
}

const VALID_DIAGNOSTIC_CATEGORIES = new Set<DiagnosticCategoryId>([
  "wianjana",
  "suara",
  "tengenan",
]);

function sanitizeSingleRecord(entry: unknown): QuizAnswerRecord | null {
  if (!entry || typeof entry !== "object") return null;
  const candidate = entry as Record<string, unknown>;
  if (typeof candidate.questionId !== "string" || !candidate.questionId) {
    return null;
  }
  if (
    typeof candidate.diagnosticCategory !== "string" ||
    !VALID_DIAGNOSTIC_CATEGORIES.has(
      candidate.diagnosticCategory as DiagnosticCategoryId,
    )
  ) {
    return null;
  }
  if (typeof candidate.isCorrect !== "boolean") return null;
  if (typeof candidate.userAnswer !== "string") return null;

  const attempts =
    typeof candidate.attempts === "number" &&
    Number.isFinite(candidate.attempts) &&
    candidate.attempts >= 1
      ? Math.floor(candidate.attempts)
      : candidate.isCorrect
        ? 1
        : 2;

  const record: QuizAnswerRecord = {
    questionId: candidate.questionId,
    diagnosticCategory: candidate.diagnosticCategory as DiagnosticCategoryId,
    isCorrect: candidate.isCorrect,
    attempts,
    userAnswer: candidate.userAnswer,
  };

  if (
    typeof candidate.selectedOptionIndex === "number" &&
    Number.isInteger(candidate.selectedOptionIndex)
  ) {
    record.selectedOptionIndex = candidate.selectedOptionIndex;
  }

  return record;
}

/**
 * Validate and normalize persisted quiz answer records (backward-compatible
 * with older entries that may omit `attempts`).
 */
export function sanitizeQuizRecords(raw: unknown): QuizAnswerRecord[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const cleaned = raw
    .map(sanitizeSingleRecord)
    .filter((rec): rec is QuizAnswerRecord => rec !== null);
  return cleaned.length > 0 ? cleaned : undefined;
}

export interface QuizDraftState {
  questionIds: string[];
  currentIndex: number;
  selectedOption: number | null;
  readingInput: string;
  attemptState: QuestionAttemptState;
  records: QuizAnswerRecord[];
}

const QUIZ_DRAFT_PREFIX = "navaksara_quiz_draft_v1_";

function isValidAttemptState(raw: unknown): raw is QuestionAttemptState {
  if (!raw || typeof raw !== "object") return false;
  const state = raw as Record<string, unknown>;
  if (
    typeof state.attempts !== "number" ||
    !Number.isInteger(state.attempts) ||
    state.attempts < 0
  ) {
    return false;
  }
  if (typeof state.isSolved !== "boolean") return false;
  if (
    !Array.isArray(state.wrongOptionIndices) ||
    !state.wrongOptionIndices.every(
      (n) => typeof n === "number" && Number.isInteger(n) && n >= 0,
    )
  ) {
    return false;
  }
  if (
    state.lastWrongNormalized !== null &&
    typeof state.lastWrongNormalized !== "string"
  ) {
    return false;
  }
  if (
    state.firstWrongAnswer !== null &&
    typeof state.firstWrongAnswer !== "string"
  ) {
    return false;
  }
  if (
    state.firstWrongOptionIndex !== undefined &&
    (typeof state.firstWrongOptionIndex !== "number" ||
      !Number.isInteger(state.firstWrongOptionIndex))
  ) {
    return false;
  }
  return true;
}

export function isValidQuizDraft(
  raw: unknown,
  questions: QuizQuestion[],
): raw is QuizDraftState {
  if (!raw || typeof raw !== "object") return false;
  const draft = raw as Record<string, unknown>;
  if (!Array.isArray(draft.questionIds)) return false;
  if (draft.questionIds.length !== questions.length) return false;
  const expectedIds = new Set(questions.map((q) => q.id));
  const seenIds = new Set<string>();
  for (const id of draft.questionIds) {
    if (typeof id !== "string" || !expectedIds.has(id) || seenIds.has(id)) {
      return false;
    }
    seenIds.add(id);
  }
  if (seenIds.size !== questions.length) return false;
  if (
    typeof draft.currentIndex !== "number" ||
    !Number.isInteger(draft.currentIndex) ||
    draft.currentIndex < 0 ||
    draft.currentIndex >= questions.length
  ) {
    return false;
  }
  if (
    draft.selectedOption !== null &&
    (typeof draft.selectedOption !== "number" ||
      !Number.isInteger(draft.selectedOption) ||
      draft.selectedOption < 0)
  ) {
    return false;
  }
  if (typeof draft.readingInput !== "string") return false;
  if (!isValidAttemptState(draft.attemptState)) return false;
  if (!Array.isArray(draft.records)) return false;
  if (draft.records.some((r) => sanitizeSingleRecord(r) === null)) return false;
  return true;
}

export function loadQuizDraft(
  draftKey: string,
  questions: QuizQuestion[],
): QuizDraftState | null {
  try {
    const raw = window.sessionStorage.getItem(`${QUIZ_DRAFT_PREFIX}${draftKey}`);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidQuizDraft(parsed, questions)) return null;
    return {
      ...parsed,
      records: parsed.records
        .map(sanitizeSingleRecord)
        .filter((rec): rec is QuizAnswerRecord => rec !== null),
    };
  } catch {
    return null;
  }
}

export function saveQuizDraft(draftKey: string, draft: QuizDraftState): void {
  try {
    window.sessionStorage.setItem(
      `${QUIZ_DRAFT_PREFIX}${draftKey}`,
      JSON.stringify(draft),
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearQuizDraft(draftKey: string): void {
  try {
    window.sessionStorage.removeItem(`${QUIZ_DRAFT_PREFIX}${draftKey}`);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
