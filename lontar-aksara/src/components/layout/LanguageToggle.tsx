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
        "inline-flex border border-lontar-border rounded-[4px] overflow-hidden bg-parchment",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage("id")}
        aria-pressed={language === "id"}
        className={cn(
          "px-2.5 py-1.5 text-xs font-semibold tracking-tight transition-colors cursor-pointer",
          language === "id"
            ? "bg-ink text-parchment"
            : "bg-transparent text-ink hover:bg-parchment-warm",
        )}
      >
        ID
      </button>
      <div className="w-[1px] bg-lontar-border" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={cn(
          "px-2.5 py-1.5 text-xs font-semibold tracking-tight transition-colors cursor-pointer",
          language === "en"
            ? "bg-ink text-parchment"
            : "bg-transparent text-ink hover:bg-parchment-warm",
        )}
      >
        EN
      </button>
    </div>
  );
}
