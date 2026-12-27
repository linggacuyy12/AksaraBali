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
let enLoadPromise: Promise<CurriculumContent> | null = null;

function loadEnglishModule(): Promise<CurriculumContent> {
  if (cachedEnContent) return Promise.resolve(cachedEnContent);
  if (!enLoadPromise) {
    enLoadPromise = import("@/data/en").then((mod) => {
      cachedEnContent = mod.enContent;
      return mod.enContent;
    });
  }
  return enLoadPromise;
}

// oxlint-disable-next-line react/only-export-components
export function prefetchEnglishContent(): void {
  void loadEnglishModule();
}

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

  const activeEn = enLoaded ?? cachedEnContent;
  const activeLang: Language = language === "en" && activeEn ? "en" : "id";

  useEffect(() => {
    document.documentElement.lang = activeLang;
  }, [activeLang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  useEffect(() => {
    if (language !== "en" || cachedEnContent) return;

    let cancelled = false;
    void loadEnglishModule().then((loaded) => {
      if (!cancelled) {
        setEnLoaded(loaded);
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
    () => (language === "en" ? (activeEn ?? idContent) : idContent),
    [language, activeEn],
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
