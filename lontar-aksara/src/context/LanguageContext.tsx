import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { idContent } from "@/data/id";
import type { CurriculumContent, Language } from "@/types/curriculum";

const LANGUAGE_STORAGE_KEY = "navaksara_lang";

let cachedEnContent: CurriculumContent | null = null;

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: CurriculumContent;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "id" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
  }
  return "id";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => readStoredLanguage());
  const [enLoaded, setEnLoaded] = useState<CurriculumContent | null>(() => cachedEnContent);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  useEffect(() => {
    if (language !== "en" || cachedEnContent) return;

    let cancelled = false;
    void import("@/data/en").then((mod) => {
      cachedEnContent = mod.enContent;
      if (!cancelled) {
        setEnLoaded(mod.enContent);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const content = useMemo<CurriculumContent>(
    () => (language === "en" ? (enLoaded ?? cachedEnContent ?? idContent) : idContent),
    [language, enLoaded],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      content,
    }),
    [language, setLanguage, content],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
