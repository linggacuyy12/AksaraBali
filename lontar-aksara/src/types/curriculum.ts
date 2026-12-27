export type Language = "id" | "en";

export type UserLevel = "beginner" | "intermediate" | "explorer";

/** 4 Lontar Blades: 1=Wianjana, 2=Pengangge Suara, 3=Pengangge Tengenan, 4=Ujian Lontar */
export type ChapterId = 1 | 2 | 3 | 4;

/** 3 Core Learning Chapters (/bab/:slug) */
export type CoreChapterId = 1 | 2 | 3;

export type ChapterSlug = "wianjana" | "pengangge-suara" | "pengangge-tengenan";

export type DiagnosticCategoryId = "wianjana" | "suara" | "tengenan";

export type WianjanaRow = 1 | 2 | 3 | 4;

export interface WianjanaChar {
  id: string;
  order: number;
  glyph: string;
  unicode: string;
  latin: string;
  phoneticId: string;
  phoneticEn: string;
  analogyId: string;
  analogyEn: string;
  row: WianjanaRow;
  rowLabel: string;
  noteId: string;
  noteEn: string;
  sampleWord: {
    glyph: string;
    latin: string;
    meaningId: string;
    meaningEn: string;
  };
}

export interface HistoryEra {
  id: string;
  index: string;
  period: string;
  title: string;
  summary: string;
  keyArtifact: string;
  significance: string;
  image: string;
  imageAlt: string;
  credit: string;
}

export interface WordExample {
  glyph: string;
  latin: string;
  phonetic?: string;
  breakdown?: string;
  meaning?: string;
}

export interface WritingRule {
  id: string;
  title: string;
  description: string;
  highlightGlyph?: string;
  highlightLabel?: string;
  example?: {
    glyph: string;
    latin: string;
    explanation: string;
  };
}

export interface DiacriticSign {
  id: string;
  name: string;
  sound: string;
  glyph: string;
  unicode: string;
  position: string;
  description: string;
  sampleOnKa: {
    glyph: string;
    latin: string;
  };
  examples: WordExample[];
}

export interface RuleItem {
  number: number;
  title: string;
  description: string;
  bulletPoints?: string[];
  examples?: WordExample[];
}

export interface PublicSignExample {
  id: string;
  title: string;
  location: string;
  balineseText: string;
  latinText: string;
  context: string;
  note: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  type: "multiple-choice";
  chapterId: CoreChapterId;
  diagnosticCategory: DiagnosticCategoryId;
  prompt: string;
  promptGlyph?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint?: string;
}

export interface ReadingQuestion {
  id: string;
  type: "reading";
  chapterId: CoreChapterId;
  diagnosticCategory: DiagnosticCategoryId;
  prompt: string;
  balinesePrompt: string;
  correctAnswer: string;
  acceptedAnswers: string[];
  meaning?: string;
  phoneticGuide?: string;
  explanation: string;
  hint?: string;
}

export interface QuizAnswerRecord {
  questionId: string;
  diagnosticCategory: DiagnosticCategoryId;
  isCorrect: boolean; // true only when solved on the 1st attempt
  attempts: number; // total attempts taken to solve the question (>= 1)
  userAnswer: string; // first wrong answer if retried, otherwise the correct answer
  selectedOptionIndex?: number; // first wrong option index if retried on MC, else correct index
}

export type QuizQuestion = MultipleChoiceQuestion | ReadingQuestion;

export interface LontarBladeMeta {
  id: ChapterId;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  recommendedFor: UserLevel[];
  badgeLabel: string;
  shortDescription: string;
  accentGlyphs: string;
}

export interface HistoryContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  dualRoles: {
    secularTitle: string;
    secularDescription: string;
    sacredTitle: string;
    sacredDescription: string;
  };
  inherentVowelTitle: string;
  inherentVowelNote: string;
  eraCountLabel: string;
  artifactLabel: string;
  significanceLabel: string;
  prevEraLabel: string;
  nextEraLabel: string;
  eras: HistoryEra[];
  publicExamples: PublicSignExample[];
}

export interface WianjanaChapterContent {
  id: 1;
  slug: "wianjana";
  title: string;
  subtitle: string;
  tataTitiHeading: string;
  tataTitiIntro: string;
  writingRules: WritingRule[];
  wianjanaHeading: string;
  wianjanaIntro: string;
  coreMechanism: {
    title: string;
    latinComparison: string;
    balineseComparison: string;
  };
  labHeading: string;
  labIntro: string;
  examplesHeading: string;
  examples: WordExample[];
  publicSignsHeading: string;
  publicSignsIntro: string;
  quizHeading: string;
  quizIntro: string;
  quiz: QuizQuestion[];
}

export interface SuaraChapterContent {
  id: 2;
  slug: "pengangge-suara";
  title: string;
  subtitle: string;
  introHeading: string;
  introParagraphs: string[];
  signsHeading: string;
  signs: DiacriticSign[];
  specialCharactersNote: {
    title: string;
    description: string;
    raRepa: { glyph: string; name: string; unicode: string; example: WordExample };
    laLenga: { glyph: string; name: string; unicode: string; example: WordExample };
  };
  rulesHeading: string;
  rules: RuleItem[];
  labHeading: string;
  labIntro: string;
  examplesHeading: string;
  examples: WordExample[];
  publicSignsHeading: string;
  publicSignsIntro: string;
  quizHeading: string;
  quizIntro: string;
  quiz: QuizQuestion[];
}

export interface TengenanChapterContent {
  id: 3;
  slug: "pengangge-tengenan";
  title: string;
  subtitle: string;
  introHeading: string;
  introParagraphs: string[];
  generalRulesHeading: string;
  generalRules: WritingRule[];
  signsHeading: string;
  signs: DiacriticSign[];
  perSignRulesHeading: string;
  perSignRules: RuleItem[];
  beginnerScopeNote: string;
  labHeading: string;
  labIntro: string;
  examplesHeading: string;
  examples: WordExample[];
  publicSignsHeading: string;
  publicSignsIntro: string;
  quizHeading: string;
  quizIntro: string;
  quiz: QuizQuestion[];
}

export interface FinalQuizContent {
  id: 4;
  title: string;
  subtitle: string;
  introHeading: string;
  introDescription: string;
  examModeNotice: string;
  categoryLabels: Record<DiagnosticCategoryId, { title: string; href: string }>;
  questions: QuizQuestion[];
}

export interface CurriculumUiLabels {
  brand: {
    name: string;
    tagline: string;
    competitionContext: string;
  };
  nav: {
    home: string;
    history: string;
    lontarMap: string;
    lab: string;
    finalExam: string;
    lockedDuringExam: string;
    progressLabel: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2Start: string;
    line2Em: string;
    description: string;
    ctaPrimary: string;
    ctaHistory: string;
    ctaLab: string;
  };
  levelSelector: {
    heading: string;
    subheading: string;
    options: Record<
      UserLevel,
      {
        title: string;
        badge: string;
        description: string;
        recommendation: string;
      }
    >;
  };
  lontarMap: {
    heading: string;
    subheading: string;
    desktopHint: string;
    mobileHint: string;
    statusCompleted: string;
    statusOpen: string;
    recommendedTag: string;
    minutesUnit: string;
    openBladeAction: string;
  };
  labUi: {
    pageEyebrow: string;
    pageTitle: string;
    pageSubtitle: string;
    presetsLabel: string;
    syllablesLabel: string;
    addSyllable: string;
    removeSyllable: string;
    clearAll: string;
    previewLabel: string;
    phoneticLabel: string;
    breakdownLabel: string;
    rulesInfoLabel: string;
    noRulesActive: string;
    wianjanaPanelTitle: string;
    suaraPanelTitle: string;
    tengenanPanelTitle: string;
    scopeTitle: string;
    scopeBody: string;
    maxSyllablesNote: string;
    openFullLab: string;
  };
  chapterUi: {
    backToMap: string;
    nextChapter: string;
    prevChapter: string;
    goToFinalQuiz: string;
    completedBadge: string;
    phoneticLabel: string;
    exampleLabel: string;
    chapterIndicator: string;
    coreMaterialHeading: string;
    implementationHeading: string;
    labMiniBadge: string;
  };
  quizUi: {
    questionOf: string;
    checkAnswer: string;
    checkAgain: string;
    nextQuestion: string;
    finishQuiz: string;
    retryQuiz: string;
    inputPlaceholder: string;
    correctFeedback: string;
    incorrectFeedback: string;
    tryAgainMultipleChoice: string;
    tryAgainReading: string;
    duplicateWrongWarning: string;
    attemptBadge: string;
    solvedAfterRetries: string;
    allSolvedNote: string;
    attemptsSummary: string;
    hintLabel: string;
    scoreLabel: string;
    chapterCompletedToast: string;
    chapterQuizDoneHeading: string;
    wrongReviewHeading: string;
    yourAnswerLabel: string;
    correctAnswerLabel: string;
    noMistakes: string;
    totalScoreLabel: string;
    emptyAnswerWarning: string;
    cancelRetake: string;
    legacyScoreNote: string;
  };
  examUi: {
    startExam: string;
    resumeExam: string;
    restartExam: string;
    viewLastResult: string;
    examInProgress: string;
    diagnosticHeading: string;
    diagnosticSubheading: string;
    masteryBadge: string;
    needsReviewBadge: string;
    reviewSectionAction: string;
    retakeExam: string;
    backToLontar: string;
    exitExam: string;
    lockAnswer: string;
    answeredLabel: string;
    wrongLockedTitle: string;
    wrongLockedNote: string;
    examScoreLabel: string;
    examCompletedNote: string;
    wrongReviewHeading: string;
    yourAnswerLabel: string;
    allCorrectNote: string;
  };
  floatingWianjana: {
    buttonLabel: string;
    panelTitle: string;
    panelSubtitle: string;
    closeLabel: string;
  };
  footer: {
    credit: string;
    storageNote: string;
  };
}

export interface CurriculumContent {
  language: Language;
  ui: CurriculumUiLabels;
  history: HistoryContent;
  blades: LontarBladeMeta[];
  chapters: {
    wianjana: WianjanaChapterContent;
    "pengangge-suara": SuaraChapterContent;
    "pengangge-tengenan": TengenanChapterContent;
  };
  finalQuiz: FinalQuizContent;
}
