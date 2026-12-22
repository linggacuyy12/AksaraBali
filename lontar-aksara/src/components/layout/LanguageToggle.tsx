import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
}

const BUTTON_BASE =
  "inline-flex h-9 min-[360px]:h-10 sm:h-9 min-w-8.5 min-[360px]:min-w-10 sm:min-w-0 items-center justify-center px-2 min-[360px]:px-2.5 font-mono text-[11px] font-medium tracking-[0.1em] sm:tracking-[0.12em] transition-colors cursor-pointer";

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, setLanguage, content } = useLanguage();

  return (
    <div
      role="group"
      aria-label={content.ui.nav.languageLabel}
      className={cn(
        "inline-flex shrink-0 rounded-[4px] overflow-hidden border border-line bg-obsidian-surface",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage("id")}
        aria-pressed={language === "id"}
        className={cn(
          BUTTON_BASE,
          language === "id"
            ? "bg-chalk text-obsidian font-semibold"
            : "bg-transparent text-graphite hover:text-chalk hover:bg-tint",
        )}
      >
        ID
      </button>
      <span className="w-px bg-line" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={cn(
          BUTTON_BASE,
          language === "en"
            ? "bg-chalk text-obsidian font-semibold"
            : "bg-transparent text-graphite hover:text-chalk hover:bg-tint",
        )}
      >
        EN
      </button>
    </div>
  );
}
