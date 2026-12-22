import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, setLanguage, content } = useLanguage();

  return (
    <div
      role="group"
      aria-label={content.ui.nav.languageLabel}
      className={cn(
        "inline-flex rounded-[4px] overflow-hidden border border-line bg-obsidian-surface",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage("id")}
        aria-pressed={language === "id"}
        className={cn(
          "px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors cursor-pointer",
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
          "px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors cursor-pointer",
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
