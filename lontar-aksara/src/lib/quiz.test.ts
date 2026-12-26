import { describe, expect, it } from "vitest";
import { isReadingCorrect, normalizeAnswer } from "@/lib/quiz";
import type { ReadingQuestion } from "@/types/curriculum";

describe("normalizeAnswer", () => {
  it("strips diacritics, casing, punctuation, and extra spaces", () => {
    expect(normalizeAnswer("  Soré,  bapa!  ")).toBe("sore bapa");
    expect(normalizeAnswer("Kacamata᭟")).toBe("kacamata");
    expect(normalizeAnswer("Ibu ᭞ meli   biu.")).toBe("ibu meli biu");
  });

  it("returns empty string for blank or punctuation-only input", () => {
    expect(normalizeAnswer("   ")).toBe("");
    expect(normalizeAnswer(".,!?᭞᭟")).toBe("");
  });
});

describe("isReadingCorrect", () => {
  const sampleQuestion: ReadingQuestion = {
    id: "test-q1",
    type: "reading",
    chapterId: 2,
    diagnosticCategory: "suara",
    prompt: "Read:",
    balinesePrompt: "ᬲᭀᬭᬾ ᬩᬧ ᬫᭂᬮᬶ ᬮᬾᬮᬾ᭟",
    correctAnswer: "Soré bapa meli lélé.",
    acceptedAnswers: ["sore bapa meli lele", "soré bapa meli lélé"],
    explanation: "Sample explanation",
  };

  it("accepts matching answers ignoring accents, case, and Balinese punctuation", () => {
    expect(isReadingCorrect(sampleQuestion, "sore bapa meli lele")).toBe(true);
    expect(isReadingCorrect(sampleQuestion, "SORÉ BAPA MELI LÉLÉ.")).toBe(true);
    expect(isReadingCorrect(sampleQuestion, "Sore   bapa meli lele᭟")).toBe(true);
  });

  it("rejects empty, punctuation-only, or incorrect answers", () => {
    expect(isReadingCorrect(sampleQuestion, "")).toBe(false);
    expect(isReadingCorrect(sampleQuestion, "   ᭟  ")).toBe(false);
    expect(isReadingCorrect(sampleQuestion, "sore ibu meli lele")).toBe(false);
  });
});
