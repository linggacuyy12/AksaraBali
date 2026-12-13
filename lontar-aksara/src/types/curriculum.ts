export type Language = "id" | "en";

export type UserLevel = "beginner" | "intermediate" | "explorer";

export type ChapterId = 1 | 2 | 3 | 4 | 5;

export type CoreChapterId = 1 | 2 | 3 | 4;

export type WianjanaRow = 1 | 2 | 3 | 4;

export interface WianjanaChar {
  id: string;
  order: number;
  glyph: string;
  unicode: string;
  latin: string;
  phoneticId: string;
  phoneticEn: string;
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
  period: string;
  title: string;
  summary: string;
  keyArtifact: string;
  significance: string;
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
  chapterId: CoreChapterId;
  isCorrect: boolean;
  userAnswer: string;
  selectedOptionIndex?: number;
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
}

export interface Chapter1Content {
  id: 1;
  title: string;
  subtitle: string;
  introHeading: string;
  introParagraphs: string[];
  dualRoles: {
    secularTitle: string;
    secularDescription: string;
    sacredTitle: string;
    sacredDescription: string;
  };
  historyHeading: string;
  historyIntro: string;
  eras: HistoryEra[];
  publicSignsHeading: string;
  publicSignsIntro: string;
  publicExamples: PublicSignExample[];
  quizHeading: string;
  quizIntro: string;
  quiz: QuizQuestion[];
}

export interface Chapter2Content {
  id: 2;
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
  memorizationTip: string;
  summaryTakeaway: string;
  examplesHeading: string;
  examples: WordExample[];
  quizHeading: string;
  quizIntro: string;
  quiz: QuizQuestion[];
}

export interface Chapter3Content {
  id: 3;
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
  examplesHeading: string;
  examples: WordExample[];
  quizHeading: string;
  quizIntro: string;
  quiz: QuizQuestion[];
}

export interface Chapter4Content {
  id: 4;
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
  examplesHeading: string;
  examples: WordExample[];
  quizHeading: string;
  quizIntro: string;
  quiz: QuizQuestion[];
}

export interface FinalQuizContent {
  id: 5;
  title: string;
  subtitle: string;
  introHeading: string;
  introDescription: string;
  examModeNotice: string;
  chapterLabels: Record<CoreChapterId, string>;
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
    lontarMap: string;
    finalExam: string;
    progressLabel: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    openAccessNote: string;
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
  chapterUi: {
    backToMap: string;
    nextChapter: string;
    prevChapter: string;
    goToFinalQuiz: string;
    markCompleted: string;
    completedBadge: string;
    phoneticLabel: string;
    exampleLabel: string;
    ruleLabel: string;
    publicSignLabel: string;
    chapterIndicator: string;
    coreMaterialHeading: string;
    implementationHeading: string;
    positionMiddleAndEnd: string;
    positionEndOnly: string;
    tapVowelHint: string;
    tapTengenanHint: string;
    baseLetterLabel: string;
    selectLetterHint: string;
    ruleWarningRaLa: string;
  };
  quizUi: {
    questionOf: string;
    checkAnswer: string;
    nextQuestion: string;
    finishQuiz: string;
    retryQuiz: string;
    inputPlaceholder: string;
    correctFeedback: string;
    incorrectFeedback: string;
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
  };
  examUi: {
    startExam: string;
    examInProgress: string;
    diagnosticHeading: string;
    diagnosticSubheading: string;
    masteryBadge: string;
    needsReviewBadge: string;
    reviewChapterAction: string;
    retakeExam: string;
    backToLontar: string;
    exitExam: string;
  };
  floatingWianjana: {
    buttonLabel: string;
    panelTitle: string;
    panelSubtitle: string;
    closeLabel: string;
    lockedLabel: string;
  };
  footer: {
    credit: string;
    storageNote: string;
  };
}

export interface CurriculumContent {
  language: Language;
  ui: CurriculumUiLabels;
  blades: LontarBladeMeta[];
  chapter1: Chapter1Content;
  chapter2: Chapter2Content;
  chapter3: Chapter3Content;
  chapter4: Chapter4Content;
  finalQuiz: FinalQuizContent;
}
