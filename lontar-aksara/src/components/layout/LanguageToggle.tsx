import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
  variant?: "light" | "dark";
}

export function LanguageToggle({
  className,
  variant = "dark",
}: LanguageToggleProps) {
  const { language, setLanguage, content } = useLanguage();
  const isDark = variant === "dark";

  return (
    <div
      role="group"
      aria-label={content.ui.nav.languageLabel}
      className={cn(
        "inline-flex rounded-[4px] overflow-hidden border",
        isDark
          ? "border-white/[0.14] bg-obsidian-surface/80"
          : "border-hairline bg-alabaster",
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
            ? isDark
              ? "bg-chalk text-obsidian font-semibold"
              : "bg-[#09090B] text-chalk font-semibold"
            : isDark
              ? "bg-transparent text-graphite hover:text-chalk hover:bg-obsidian-elevated"
              : "bg-transparent text-graphite-dark hover:text-[#09090B] hover:bg-stone",
        )}
      >
        ID
      </button>
      <span
        className={cn("w-px", isDark ? "bg-white/[0.14]" : "bg-hairline")}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={cn(
          "px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors cursor-pointer",
          language === "en"
            ? isDark
              ? "bg-chalk text-obsidian font-semibold"
              : "bg-[#09090B] text-chalk font-semibold"
            : isDark
              ? "bg-transparent text-graphite hover:text-chalk hover:bg-obsidian-elevated"
              : "bg-transparent text-graphite-dark hover:text-[#09090B] hover:bg-stone",
        )}
      >
        EN
      </button>
    </div>
  );
}
