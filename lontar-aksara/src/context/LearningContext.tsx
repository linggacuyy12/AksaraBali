import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ChapterId, UserLevel } from "@/types/curriculum";

const LEARNING_STORAGE_KEY = "navaksara_learning_state";

export interface QuizScoreRecord {
  score: number;
  total: number;
  percentage: number;
  updatedAt: string;
}

export interface LearningPersistedState {
  userLevel: UserLevel | null;
  completedChapters: ChapterId[];
  quizScores: Partial<Record<ChapterId, QuizScoreRecord>>;
  isExamMode: boolean;
}

const DEFAULT_LEARNING_STATE: LearningPersistedState = {
  userLevel: null,
  completedChapters: [],
  quizScores: {},
  isExamMode: false,
};

interface LearningContextValue extends LearningPersistedState {
  setUserLevel: (level: UserLevel) => void;
  markChapterCompleted: (chapterId: ChapterId) => void;
  saveQuizScore: (chapterId: ChapterId, score: number, total: number) => void;
  setExamMode: (active: boolean) => void;
  isChapterCompleted: (chapterId: ChapterId) => boolean;
  resetProgress: () => void;
  completedCoreCount: number;
  overallProgress: number;
}

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

function isValidUserLevel(value: unknown): value is UserLevel {
  return value === "beginner" || value === "intermediate" || value === "explorer";
}

function isValidChapterId(value: unknown): value is ChapterId {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}

function readStoredLearningState(): LearningPersistedState {
  try {
    const raw = window.localStorage.getItem(LEARNING_STORAGE_KEY);
    if (!raw) return DEFAULT_LEARNING_STATE;

    const parsed = JSON.parse(raw) as Partial<LearningPersistedState>;
    const userLevel = isValidUserLevel(parsed.userLevel) ? parsed.userLevel : null;
    const completedChapters = Array.isArray(parsed.completedChapters)
      ? Array.from(new Set(parsed.completedChapters.filter(isValidChapterId)))
      : [];
    const quizScores: Partial<Record<ChapterId, QuizScoreRecord>> = {};

    if (parsed.quizScores && typeof parsed.quizScores === "object") {
      for (const id of [1, 2, 3, 4, 5] as ChapterId[]) {
        const entry = (parsed.quizScores as Record<string, unknown>)[String(id)];
        if (
          entry &&
          typeof entry === "object" &&
          typeof (entry as QuizScoreRecord).score === "number" &&
          typeof (entry as QuizScoreRecord).total === "number"
        ) {
          const rec = entry as QuizScoreRecord;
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
          };
        }
      }
    }

    return {
      userLevel,
      completedChapters,
      quizScores,
      isExamMode: false,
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
      window.localStorage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state]);

  const setUserLevel = useCallback((level: UserLevel) => {
    setState((prev) => ({
      ...prev,
      userLevel: level,
    }));
  }, []);

  const markChapterCompleted = useCallback((chapterId: ChapterId) => {
    setState((prev) => {
      if (prev.completedChapters.includes(chapterId)) {
        return prev;
      }
      return {
        ...prev,
        completedChapters: [...prev.completedChapters, chapterId].sort((a, b) => a - b),
      };
    });
  }, []);

  const saveQuizScore = useCallback((chapterId: ChapterId, score: number, total: number) => {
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
        },
      },
    }));
  }, []);

  const setExamMode = useCallback((active: boolean) => {
    setState((prev) => {
      if (prev.isExamMode === active) return prev;
      return {
        ...prev,
        isExamMode: active,
      };
    });
  }, []);

  const isChapterCompleted = useCallback(
    (chapterId: ChapterId) => state.completedChapters.includes(chapterId),
    [state.completedChapters],
  );

  const resetProgress = useCallback(() => {
    setState(DEFAULT_LEARNING_STATE);
  }, []);

  const completedCoreCount = useMemo(
    () => state.completedChapters.filter((id) => id >= 1 && id <= 4).length,
    [state.completedChapters],
  );

  const overallProgress = useMemo(
    () => Math.round((state.completedChapters.length / 5) * 100),
    [state.completedChapters.length],
  );

  const value = useMemo<LearningContextValue>(
    () => ({
      ...state,
      setUserLevel,
      markChapterCompleted,
      saveQuizScore,
      setExamMode,
      isChapterCompleted,
      resetProgress,
      completedCoreCount,
      overallProgress,
    }),
    [
      state,
      setUserLevel,
      markChapterCompleted,
      saveQuizScore,
      setExamMode,
      isChapterCompleted,
      resetProgress,
      completedCoreCount,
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
