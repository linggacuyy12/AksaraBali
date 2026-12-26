import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { sanitizeQuizRecords } from "@/lib/quiz";
import type { ChapterId, QuizAnswerRecord, UserLevel } from "@/types/curriculum";

const LEARNING_STORAGE_KEY = "navaksara_learning_state_v2";

export interface QuizScoreRecord {
  score: number;
  total: number;
  percentage: number;
  updatedAt: string;
  records?: QuizAnswerRecord[];
}

export interface LearningPersistedState {
  selectedLevel: UserLevel | null;
  completedChapters: ChapterId[];
  quizScores: Partial<Record<ChapterId, QuizScoreRecord>>;
  isExamActive: boolean;
}

const DEFAULT_LEARNING_STATE: LearningPersistedState = {
  selectedLevel: null,
  completedChapters: [],
  quizScores: {},
  isExamActive: false,
};

interface LearningContextValue extends LearningPersistedState {
  setSelectedLevel: (level: UserLevel) => void;
  markChapterCompleted: (chapterId: ChapterId) => void;
  saveQuizScore: (
    chapterId: ChapterId,
    score: number,
    total: number,
    records?: QuizAnswerRecord[],
  ) => void;
  setExamActive: (active: boolean) => void;
  isChapterCompleted: (chapterId: ChapterId) => boolean;
  resetProgress: () => void;
  overallProgress: number;
}

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

function isValidUserLevel(value: unknown): value is UserLevel {
  return value === "beginner" || value === "intermediate" || value === "explorer";
}

function isValidChapterId(value: unknown): value is ChapterId {
  return value === 1 || value === 2 || value === 3 || value === 4;
}

function readStoredLearningState(): LearningPersistedState {
  try {
    const raw = window.localStorage.getItem(LEARNING_STORAGE_KEY);
    if (!raw) return DEFAULT_LEARNING_STATE;

    const parsed = JSON.parse(raw) as Partial<LearningPersistedState>;
    const selectedLevel = isValidUserLevel(parsed.selectedLevel)
      ? parsed.selectedLevel
      : null;
    const completedChapters = Array.isArray(parsed.completedChapters)
      ? Array.from(new Set(parsed.completedChapters.filter(isValidChapterId)))
      : [];
    const quizScores: Partial<Record<ChapterId, QuizScoreRecord>> = {};

    if (parsed.quizScores && typeof parsed.quizScores === "object") {
      for (const id of [1, 2, 3, 4] as ChapterId[]) {
        const entry = (parsed.quizScores as Record<string, unknown>)[String(id)];
        if (
          entry &&
          typeof entry === "object" &&
          typeof (entry as QuizScoreRecord).score === "number" &&
          typeof (entry as QuizScoreRecord).total === "number"
        ) {
          const rec = entry as QuizScoreRecord;
          const records = sanitizeQuizRecords(rec.records);
          quizScores[id] = {
            score: rec.score,
            total: rec.total,
            percentage:
              typeof rec.percentage === "number"
                ? rec.percentage
                : rec.total > 0
                  ? Math.round((rec.score / rec.total) * 100)
                  : 0,
            updatedAt: typeof rec.updatedAt === "string" ? rec.updatedAt : "",
            ...(records ? { records } : {}),
          };
        }
      }
    }

    return {
      selectedLevel,
      completedChapters,
      quizScores,
      isExamActive: false,
    };
  } catch {
    return DEFAULT_LEARNING_STATE;
  }
}

export function LearningProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LearningPersistedState>(() =>
    readStoredLearningState(),
  );

  useEffect(() => {
    try {
      const toPersist: Omit<LearningPersistedState, "isExamActive"> = {
        selectedLevel: state.selectedLevel,
        completedChapters: state.completedChapters,
        quizScores: state.quizScores,
      };
      window.localStorage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(toPersist));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state.selectedLevel, state.completedChapters, state.quizScores]);

  const setSelectedLevel = useCallback((level: UserLevel) => {
    setState((prev) => ({ ...prev, selectedLevel: level }));
  }, []);

  const markChapterCompleted = useCallback((chapterId: ChapterId) => {
    setState((prev) => {
      if (prev.completedChapters.includes(chapterId)) return prev;
      return {
        ...prev,
        completedChapters: [...prev.completedChapters, chapterId].sort((a, b) => a - b),
      };
    });
  }, []);

  const saveQuizScore = useCallback(
    (
      chapterId: ChapterId,
      score: number,
      total: number,
      records?: QuizAnswerRecord[],
    ) => {
      const safeTotal = Math.max(1, total);
      const percentage = Math.round((score / safeTotal) * 100);
      setState((prev) => ({
        ...prev,
        completedChapters: prev.completedChapters.includes(chapterId)
          ? prev.completedChapters
          : [...prev.completedChapters, chapterId].sort((a, b) => a - b),
        quizScores: {
          ...prev.quizScores,
          [chapterId]: {
            score,
            total,
            percentage,
            updatedAt: new Date().toISOString(),
            ...(records ? { records } : {}),
          },
        },
      }));
    },
    [],
  );

  const setExamActive = useCallback((active: boolean) => {
    setState((prev) => (prev.isExamActive === active ? prev : { ...prev, isExamActive: active }));
  }, []);

  const isChapterCompleted = useCallback(
    (chapterId: ChapterId) => state.completedChapters.includes(chapterId),
    [state.completedChapters],
  );

  const resetProgress = useCallback(() => {
    setState(DEFAULT_LEARNING_STATE);
  }, []);

  const overallProgress = useMemo(
    () => Math.round((state.completedChapters.length / 4) * 100),
    [state.completedChapters.length],
  );

  const value = useMemo<LearningContextValue>(
    () => ({
      ...state,
      setSelectedLevel,
      markChapterCompleted,
      saveQuizScore,
      setExamActive,
      isChapterCompleted,
      resetProgress,
      overallProgress,
    }),
    [
      state,
      setSelectedLevel,
      markChapterCompleted,
      saveQuizScore,
      setExamActive,
      isChapterCompleted,
      resetProgress,
      overallProgress,
    ],
  );

  return (
    <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useLearning(): LearningContextValue {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error("useLearning must be used within a LearningProvider");
  }
  return context;
}
