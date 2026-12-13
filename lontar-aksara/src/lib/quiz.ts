import type { ReadingQuestion } from "@/types/curriculum";

/**
 * Normalize transliteration answers so comparisons ignore accents/diacritics,
 * casing, punctuation (including Balinese carik siki/kalih), and extra spaces.
 */
export function normalizeAnswer(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[.,!?;:'"()[\]\-᭞᭟]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Evaluate a reading question against `correctAnswer` and `acceptedAnswers`.
 */
export function isReadingCorrect(
  question: ReadingQuestion,
  userInput: string,
): boolean {
  const normalizedInput = normalizeAnswer(userInput);
  if (!normalizedInput) return false;

  const accepted = [question.correctAnswer, ...question.acceptedAnswers].map(
    normalizeAnswer,
  );
  return accepted.includes(normalizedInput);
}
