import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

export function ThemeToggle() {
  const { language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const label = isDark
    ? language === "en"
      ? "Switch to light mode"
      : "Ganti ke mode terang"
    : language === "en"
      ? "Switch to dark mode"
      : "Ganti ke mode gelap";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex items-center justify-center w-9 h-9 min-[360px]:w-10 min-[360px]:h-10 sm:w-9 sm:h-9 border border-line bg-obsidian-surface text-chalk hover:border-champagne hover:text-champagne rounded-[8px] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
    >
      {isDark ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
