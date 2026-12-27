import { describe, expect, it } from "vitest";
import { enContent } from "@/data/en";
import { idContent } from "@/data/id";
import {
  createInitialAttemptState,
  evaluateAttempt,
  isReadingCorrect,
  isValidQuizDraft,
  normalizeAnswer,
  orderQuestionsByIds,
  sanitizeQuizRecords,
  shuffleQuestions,
} from "@/lib/quiz";
import type {
  MultipleChoiceQuestion,
  ReadingQuestion,
} from "@/types/curriculum";

describe("normalizeAnswer", () => {
  it("strips diacritics, casing, non-structural symbols, and extra spaces while preserving . and ,", () => {
    expect(normalizeAnswer("  Soré,  bapa!  ")).toBe("sore, bapa");
    expect(normalizeAnswer("Kacamata᭟")).toBe("kacamata");
    expect(normalizeAnswer("Ibu ᭞ meli   biu.")).toBe("ibu meli biu.");
    expect(normalizeAnswer("Ibu ,meli   biu .")).toBe("ibu, meli biu.");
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
    acceptedAnswers: ["sore bapa meli lele.", "soré bapa meli lélé."],
    explanation: "Sample explanation",
  };

  const commaAndPeriodQuestion: ReadingQuestion = {
    id: "test-q2",
    type: "reading",
    chapterId: 2,
    diagnosticCategory: "suara",
    prompt: "Read:",
    balinesePrompt: "ᬳᬶᬩᬸ᭞ ᬫᭂᬮᬶ ᬩᬶᬬᬸ᭟",
    correctAnswer: "Ibu, meli biu.",
    acceptedAnswers: ["ibu, meli biu."],
    explanation: "Sample explanation",
  };

  const noPunctuationQuestion: ReadingQuestion = {
    id: "test-q3",
    type: "reading",
    chapterId: 3,
    diagnosticCategory: "tengenan",
    prompt: "Read:",
    balinesePrompt: "ᬧᬲᬃ ᬩᬤᬸᬂ",
    correctAnswer: "Pasar Badung",
    acceptedAnswers: ["pasar badung"],
    explanation: "Sample explanation",
  };

  it("accepts matching answers ignoring accents, case, and spacing around period", () => {
    expect(isReadingCorrect(sampleQuestion, "sore bapa meli lele.")).toBe(true);
    expect(isReadingCorrect(sampleQuestion, "SORÉ BAPA MELI LÉLÉ.")).toBe(true);
    expect(isReadingCorrect(sampleQuestion, "Sore   bapa meli lele .")).toBe(true);
  });

  it("rejects empty, punctuation-only, wrong words, or missing/wrong period for carik kalih", () => {
    expect(isReadingCorrect(sampleQuestion, "")).toBe(false);
    expect(isReadingCorrect(sampleQuestion, "   ᭟  ")).toBe(false);
    expect(isReadingCorrect(sampleQuestion, "sore ibu meli lele.")).toBe(false);
    expect(isReadingCorrect(sampleQuestion, "sore bapa meli lele")).toBe(false);
    expect(isReadingCorrect(sampleQuestion, "sore bapa meli lele,")).toBe(false);
    expect(isReadingCorrect(sampleQuestion, "Sore bapa meli lele᭟")).toBe(false);
  });

  it("strictly requires both comma (carik siki) and period (carik kalih) when present", () => {
    expect(isReadingCorrect(commaAndPeriodQuestion, "Ibu, meli biu.")).toBe(true);
    expect(isReadingCorrect(commaAndPeriodQuestion, "Ibu,meli biu .")).toBe(true);
    expect(isReadingCorrect(commaAndPeriodQuestion, "Ibu meli biu.")).toBe(false);
    expect(isReadingCorrect(commaAndPeriodQuestion, "Ibu, meli biu")).toBe(false);
    expect(isReadingCorrect(commaAndPeriodQuestion, "Ibu meli biu")).toBe(false);
  });

  it("rejects unexpected punctuation when prompt has no carik siki or carik kalih", () => {
    expect(isReadingCorrect(noPunctuationQuestion, "Pasar Badung")).toBe(true);
    expect(isReadingCorrect(noPunctuationQuestion, "Pasar Badung.")).toBe(false);
    expect(isReadingCorrect(noPunctuationQuestion, "Pasar, Badung")).toBe(false);

    const looseNoPunctQuestion: ReadingQuestion = {
      ...noPunctuationQuestion,
      acceptedAnswers: ["pasar badung.", "pasar, badung"],
    };
    expect(isReadingCorrect(looseNoPunctQuestion, "Pasar Badung.")).toBe(false);
    expect(isReadingCorrect(looseNoPunctQuestion, "Pasar, Badung")).toBe(false);
  });

  it("enforces carik kalih period defensively even if acceptedAnswers omits it", () => {
    const looseQuestion: ReadingQuestion = {
      ...sampleQuestion,
      acceptedAnswers: ["sore bapa meli lele"],
    };
    expect(isReadingCorrect(looseQuestion, "sore bapa meli lele")).toBe(false);
    expect(isReadingCorrect(looseQuestion, "Soré bapa meli lélé.")).toBe(true);
  });
});

describe("evaluateAttempt", () => {
  const mcQuestion: MultipleChoiceQuestion = {
    id: "mc-1",
    type: "multiple-choice",
    chapterId: 1,
    diagnosticCategory: "wianjana",
    prompt: "Which mark ends a sentence?",
    options: ["Carik siki", "Carik kalih", "Ulu", "Bisah"],
    correctIndex: 1,
    explanation: "Carik kalih ends a sentence.",
  };

  const readingQuestion: ReadingQuestion = {
    id: "rd-1",
    type: "reading",
    chapterId: 1,
    diagnosticCategory: "wianjana",
    prompt: "Read this word:",
    balinesePrompt: "ᬓᬘᬫᬢ᭟",
    correctAnswer: "Kacamata.",
    acceptedAnswers: ["kacamata."],
    explanation: "Kacamata.",
  };

  it("marks multiple-choice solved on first try", () => {
    const res = evaluateAttempt(mcQuestion, createInitialAttemptState(), {
      selectedOption: 1,
      readingInput: "",
    });
    expect(res.outcome).toBe("solved");
    expect(res.nextState.isSolved).toBe(true);
    expect(res.nextState.attempts).toBe(1);
    expect(res.record).toEqual({
      questionId: "mc-1",
      diagnosticCategory: "wianjana",
      isCorrect: true,
      attempts: 1,
      userAnswer: "Carik kalih",
      selectedOptionIndex: 1,
    });
  });

  it("records tried wrong option and omits record on wrong multiple-choice", () => {
    const res = evaluateAttempt(mcQuestion, createInitialAttemptState(), {
      selectedOption: 2,
      readingInput: "",
    });
    expect(res.outcome).toBe("wrong");
    expect(res.nextState.isSolved).toBe(false);
    expect(res.nextState.attempts).toBe(1);
    expect(res.nextState.wrongOptionIndices).toEqual([2]);
    expect(res.record).toBeUndefined();
  });

  it("preserves first wrong answer across multiple retries before solving", () => {
    const try1 = evaluateAttempt(mcQuestion, createInitialAttemptState(), {
      selectedOption: 0,
      readingInput: "",
    });
    const try2 = evaluateAttempt(mcQuestion, try1.nextState, {
      selectedOption: 3,
      readingInput: "",
    });
    const try3 = evaluateAttempt(mcQuestion, try2.nextState, {
      selectedOption: 1,
      readingInput: "",
    });

    expect(try2.outcome).toBe("wrong");
    expect(try2.nextState.firstWrongAnswer).toBe("Carik siki");
    expect(try2.nextState.firstWrongOptionIndex).toBe(0);
    expect(try2.nextState.wrongOptionIndices).toEqual([0, 3]);

    expect(try3.outcome).toBe("solved");
    expect(try3.record).toEqual({
      questionId: "mc-1",
      diagnosticCategory: "wianjana",
      isCorrect: false,
      attempts: 3,
      userAnswer: "Carik siki",
      selectedOptionIndex: 0,
    });
  });

  it("rejects already-tried wrong multiple-choice options without inflating attempts", () => {
    const try1 = evaluateAttempt(mcQuestion, createInitialAttemptState(), {
      selectedOption: 0,
      readingInput: "",
    });
    const repeat = evaluateAttempt(mcQuestion, try1.nextState, {
      selectedOption: 0,
      readingInput: "",
    });
    expect(repeat.outcome).toBe("empty");
    expect(repeat.nextState.attempts).toBe(1);
    expect(repeat.record).toBeUndefined();
  });

  it("handles wrong reading attempt without producing a record", () => {
    const res = evaluateAttempt(readingQuestion, createInitialAttemptState(), {
      selectedOption: null,
      readingInput: "Kacamat",
    });
    expect(res.outcome).toBe("wrong");
    expect(res.nextState.isSolved).toBe(false);
    expect(res.nextState.attempts).toBe(1);
    expect(res.nextState.lastWrongNormalized).toBe("kacamat");
    expect(res.record).toBeUndefined();
  });

  it("flags duplicate normalized wrong reading input without incrementing attempts", () => {
    const try1 = evaluateAttempt(readingQuestion, createInitialAttemptState(), {
      selectedOption: null,
      readingInput: "Kacamat",
    });
    const dup = evaluateAttempt(readingQuestion, try1.nextState, {
      selectedOption: null,
      readingInput: "  kacamat! ",
    });
    expect(dup.outcome).toBe("duplicate-wrong");
    expect(dup.nextState.attempts).toBe(1);
    expect(dup.record).toBeUndefined();
  });

  it("marks missing period as wrong and allows retry to solve with period", () => {
    const try1 = evaluateAttempt(readingQuestion, createInitialAttemptState(), {
      selectedOption: null,
      readingInput: "Kacamata",
    });
    expect(try1.outcome).toBe("wrong");
    expect(try1.nextState.isSolved).toBe(false);
    expect(try1.nextState.attempts).toBe(1);
    expect(try1.record).toBeUndefined();

    const try2 = evaluateAttempt(readingQuestion, try1.nextState, {
      selectedOption: null,
      readingInput: "Kacamata.",
    });
    expect(try2.outcome).toBe("solved");
    expect(try2.nextState.lastWrongNormalized).toBeNull();
    expect(try2.record).toEqual({
      questionId: "rd-1",
      diagnosticCategory: "wianjana",
      isCorrect: false,
      attempts: 2,
      userAnswer: "Kacamata",
    });
  });

  it("solves reading question on retry and preserves first wrong input", () => {
    const try1 = evaluateAttempt(readingQuestion, createInitialAttemptState(), {
      selectedOption: null,
      readingInput: "Kacamat",
    });
    const try2 = evaluateAttempt(readingQuestion, try1.nextState, {
      selectedOption: null,
      readingInput: "Kacamata.",
    });
    expect(try2.outcome).toBe("solved");
    expect(try2.nextState.lastWrongNormalized).toBeNull();
    expect(try2.record).toEqual({
      questionId: "rd-1",
      diagnosticCategory: "wianjana",
      isCorrect: false,
      attempts: 2,
      userAnswer: "Kacamat",
    });
  });
});

describe("curriculum reading question punctuation invariants", () => {
  const datasets = [
    { name: "id", content: idContent },
    { name: "en", content: enContent },
  ];

  for (const { name, content } of datasets) {
    it(`enforces punctuation parity on all reading questions in ${name}Content`, () => {
      const allQuestions = [
        ...content.chapters.wianjana.quiz,
        ...content.chapters["pengangge-suara"].quiz,
        ...content.chapters["pengangge-tengenan"].quiz,
        ...content.finalQuiz.questions,
      ];
      const readingQuestions = allQuestions.filter(
        (q): q is ReadingQuestion => q.type === "reading",
      );

      expect(readingQuestions.length).toBeGreaterThan(0);

      for (const q of readingQuestions) {
        expect(isReadingCorrect(q, q.correctAnswer)).toBe(true);
        if (q.balinesePrompt.includes("᭟")) {
          expect(isReadingCorrect(q, q.correctAnswer.replace(/\./g, ""))).toBe(false);
        }
        if (q.balinesePrompt.includes("᭞")) {
          expect(isReadingCorrect(q, q.correctAnswer.replace(/,/g, ""))).toBe(false);
        }
      }
    });
  }
});

describe("sanitizeQuizRecords", () => {
  it("preserves valid records and defaults missing attempts for legacy entries", () => {
    const cleaned = sanitizeQuizRecords([
      {
        questionId: "w-q1",
        diagnosticCategory: "wianjana",
        isCorrect: true,
        attempts: 1,
        userAnswer: "A",
        selectedOptionIndex: 0,
      },
      {
        questionId: "w-q2",
        diagnosticCategory: "wianjana",
        isCorrect: false,
        userAnswer: "Wrong",
      },
      {
        questionId: "bad",
        diagnosticCategory: "invalid",
        isCorrect: true,
        userAnswer: "x",
      },
    ]);

    expect(cleaned).toEqual([
      {
        questionId: "w-q1",
        diagnosticCategory: "wianjana",
        isCorrect: true,
        attempts: 1,
        userAnswer: "A",
        selectedOptionIndex: 0,
      },
      {
        questionId: "w-q2",
        diagnosticCategory: "wianjana",
        isCorrect: false,
        attempts: 2,
        userAnswer: "Wrong",
      },
    ]);
  });

  it("returns undefined for non-arrays or arrays with no valid records", () => {
    expect(sanitizeQuizRecords(null)).toBeUndefined();
    expect(sanitizeQuizRecords([])).toBeUndefined();
    expect(sanitizeQuizRecords([{ foo: "bar" }])).toBeUndefined();
  });
});

describe("isValidQuizDraft", () => {
  const sampleQuestions = idContent.chapters.wianjana.quiz;
  const validDraft = {
    questionIds: sampleQuestions.map((q) => q.id),
    currentIndex: 1,
    selectedOption: 2,
    readingInput: "",
    attemptState: {
      attempts: 1,
      isSolved: false,
      wrongOptionIndices: [0],
      lastWrongNormalized: null,
      firstWrongAnswer: "Carik siki",
      firstWrongOptionIndex: 0,
    },
    records: [
      {
        questionId: sampleQuestions[0].id,
        diagnosticCategory: sampleQuestions[0].diagnosticCategory,
        isCorrect: true,
        attempts: 1,
        userAnswer: "A",
        selectedOptionIndex: 0,
      },
    ],
  };

  it("accepts a matching draft payload", () => {
    expect(isValidQuizDraft(validDraft, sampleQuestions)).toBe(true);
  });

  it("rejects mismatched questionIds, out-of-range index, or malformed attemptState", () => {
    expect(
      isValidQuizDraft({ ...validDraft, questionIds: ["x"] }, sampleQuestions),
    ).toBe(false);
    expect(
      isValidQuizDraft({ ...validDraft, currentIndex: 99 }, sampleQuestions),
    ).toBe(false);
    expect(
      isValidQuizDraft(
        {
          ...validDraft,
          attemptState: { ...validDraft.attemptState, attempts: -1 },
        },
        sampleQuestions,
      ),
    ).toBe(false);
    expect(
      isValidQuizDraft(
        {
          ...validDraft,
          records: [{ questionId: "bad" }],
        },
        sampleQuestions,
      ),
    ).toBe(false);
  });

  it("accepts shuffled valid permutations of questionIds and rejects duplicates or unknowns", () => {
    const reversedIds = sampleQuestions.map((q) => q.id).reverse();
    expect(
      isValidQuizDraft({ ...validDraft, questionIds: reversedIds }, sampleQuestions),
    ).toBe(true);

    const duplicatedIds = sampleQuestions.map(() => sampleQuestions[0].id);
    expect(
      isValidQuizDraft({ ...validDraft, questionIds: duplicatedIds }, sampleQuestions),
    ).toBe(false);

    const unknownIds = [
      ...sampleQuestions.slice(0, -1).map((q) => q.id),
      "unknown-id",
    ];
    expect(
      isValidQuizDraft({ ...validDraft, questionIds: unknownIds }, sampleQuestions),
    ).toBe(false);
  });
});

describe("shuffleQuestions and orderQuestionsByIds", () => {
  it("preserves all IDs without mutating input and yields distinct permutations", () => {
    const items = idContent.finalQuiz.questions;
    const originalIds = items.map((q) => q.id);

    const ascending = shuffleQuestions(items, () => 0.99);
    const rotating = shuffleQuestions(items, () => 0.0);

    expect(items.map((q) => q.id)).toEqual(originalIds);
    expect([...ascending.map((q) => q.id)].sort()).toEqual([...originalIds].sort());
    expect([...rotating.map((q) => q.id)].sort()).toEqual([...originalIds].sort());
    expect(rotating.map((q) => q.id)).not.toEqual(ascending.map((q) => q.id));
  });

  it("reorders questions by ID list and falls back cleanly on mismatch", () => {
    const items = idContent.finalQuiz.questions;
    const customIds = items.map((q) => q.id).reverse();
    const reordered = orderQuestionsByIds(items, customIds);
    expect(reordered.map((q) => q.id)).toEqual(customIds);

    expect(orderQuestionsByIds(items, ["fq-1"]).map((q) => q.id)).toEqual(
      items.map((q) => q.id),
    );
    expect(
      orderQuestionsByIds(
        items,
        items.map((q, idx) => (idx === 0 ? "missing" : q.id)),
      ).map((q) => q.id),
    ).toEqual(items.map((q) => q.id));
  });
});

describe("evaluateAttempt in exam mode", () => {
  const mcQuestion = idContent.finalQuiz.questions[0] as MultipleChoiceQuestion;
  const readingQuestion = idContent.finalQuiz.questions[7] as ReadingQuestion;

  it("rejects empty MC and blank reading submissions without burning the attempt", () => {
    const emptyMc = evaluateAttempt(
      mcQuestion,
      createInitialAttemptState(),
      { selectedOption: null, readingInput: "" },
      "exam",
    );
    expect(emptyMc.outcome).toBe("empty");
    expect(emptyMc.nextState.attempts).toBe(0);
    expect(emptyMc.nextState.isSolved).toBe(false);
    expect(emptyMc.record).toBeUndefined();

    const emptyReading = evaluateAttempt(
      readingQuestion,
      createInitialAttemptState(),
      { selectedOption: null, readingInput: "   " },
      "exam",
    );
    expect(emptyReading.outcome).toBe("empty");
    expect(emptyReading.nextState.attempts).toBe(0);
    expect(emptyReading.nextState.isSolved).toBe(false);
    expect(emptyReading.record).toBeUndefined();
  });

  it("locks immediately on wrong MC submission with isCorrect false", () => {
    const wrongIndex = mcQuestion.correctIndex === 0 ? 1 : 0;
    const res = evaluateAttempt(
      mcQuestion,
      createInitialAttemptState(),
      { selectedOption: wrongIndex, readingInput: "" },
      "exam",
    );
    expect(res.outcome).toBe("solved");
    expect(res.nextState.isSolved).toBe(true);
    expect(res.nextState.attempts).toBe(1);
    expect(res.record).toEqual({
      questionId: mcQuestion.id,
      diagnosticCategory: mcQuestion.diagnosticCategory,
      isCorrect: false,
      attempts: 1,
      userAnswer: mcQuestion.options[wrongIndex],
      selectedOptionIndex: wrongIndex,
    });
  });

  it("locks immediately on wrong reading submission with isCorrect false", () => {
    const res = evaluateAttempt(
      readingQuestion,
      createInitialAttemptState(),
      { selectedOption: null, readingInput: "ibu meli biu" },
      "exam",
    );
    expect(res.outcome).toBe("solved");
    expect(res.nextState.isSolved).toBe(true);
    expect(res.nextState.attempts).toBe(1);
    expect(res.record).toEqual({
      questionId: readingQuestion.id,
      diagnosticCategory: readingQuestion.diagnosticCategory,
      isCorrect: false,
      attempts: 1,
      userAnswer: "ibu meli biu",
    });
  });

  it("locks with isCorrect true on right MC and reading submissions", () => {
    const mcRes = evaluateAttempt(
      mcQuestion,
      createInitialAttemptState(),
      { selectedOption: mcQuestion.correctIndex, readingInput: "" },
      "exam",
    );
    expect(mcRes.outcome).toBe("solved");
    expect(mcRes.record?.isCorrect).toBe(true);
    expect(mcRes.record?.attempts).toBe(1);

    const readingRes = evaluateAttempt(
      readingQuestion,
      createInitialAttemptState(),
      { selectedOption: null, readingInput: "ibu meli biyu." },
      "exam",
    );
    expect(readingRes.outcome).toBe("solved");
    expect(readingRes.record?.isCorrect).toBe(true);
    expect(readingRes.record?.attempts).toBe(1);
  });
});

describe("finalQuiz answer keys (ID and EN)", () => {
  const datasets = [
    { name: "id", content: idContent },
    { name: "en", content: enContent },
  ];

  for (const { name, content } of datasets) {
    it(`matches all 10 exact answer keys in ${name}Content`, () => {
      const questions = content.finalQuiz.questions;
      expect(questions).toHaveLength(10);

      const q1 = questions[0] as MultipleChoiceQuestion;
      const q2 = questions[1] as MultipleChoiceQuestion;
      const q3 = questions[2] as MultipleChoiceQuestion;
      const q4 = questions[3] as MultipleChoiceQuestion;
      const q5 = questions[4] as MultipleChoiceQuestion;
      const q6 = questions[5] as ReadingQuestion;
      const q7 = questions[6] as ReadingQuestion;
      const q8 = questions[7] as ReadingQuestion;
      const q9 = questions[8] as ReadingQuestion;
      const q10 = questions[9] as ReadingQuestion;

      expect(q1.correctIndex).toBe(1);
      expect(q2.correctIndex).toBe(2);
      expect(q3.correctIndex).toBe(2);
      expect(q4.correctIndex).toBe(0);
      expect(q5.correctIndex).toBe(2);

      expect(isReadingCorrect(q6, "buku dan sate")).toBe(true);
      expect(isReadingCorrect(q6, "buku dan sate.")).toBe(false);

      expect(isReadingCorrect(q7, "kursi dan yeh")).toBe(true);
      expect(isReadingCorrect(q7, "kursi dan yeh.")).toBe(false);

      expect(isReadingCorrect(q8, "ibu meli biu.")).toBe(true);
      expect(isReadingCorrect(q8, "ibu meli biyu.")).toBe(true);
      expect(isReadingCorrect(q8, "ibu meli biu")).toBe(false);

      expect(isReadingCorrect(q9, "di bale gede.")).toBe(true);
      expect(isReadingCorrect(q9, "di bale gede")).toBe(false);

      expect(isReadingCorrect(q10, "bapa ngaba kopi di gelas.")).toBe(true);
      expect(isReadingCorrect(q10, "bapa ngaba kopi di gelas")).toBe(false);
    });
  }
});
