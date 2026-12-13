import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { cn } from "@/lib/utils";
import type { UserLevel } from "@/types/curriculum";

const LEVEL_ORDER: UserLevel[] = ["beginner", "intermediate", "explorer"];

export function LevelSelector() {
  const { content } = useLanguage();
  const { userLevel, setUserLevel } = useLearning();

  return (
    <section
      aria-labelledby="level-selector-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-dark">
            <span className="font-mono">00</span> · {content.ui.nav.lontarMap}
          </p>
          <h2
            id="level-selector-heading"
            className="font-display font-semibold text-2xl sm:text-3xl text-ink tracking-[-0.025em]"
          >
            {content.ui.levelSelector.heading}
          </h2>
        </div>
        <p className="text-sm text-ink-muted max-w-md leading-relaxed">
          {content.ui.levelSelector.subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border border-lontar-border bg-parchment">
        {LEVEL_ORDER.map((levelKey, idx) => {
          const item = content.ui.levelSelector.options[levelKey];
          const isSelected = userLevel === levelKey;
          const indexNum = `0${idx + 1}`;

          return (
            <button
              key={levelKey}
              type="button"
              onClick={() => setUserLevel(levelKey)}
              aria-pressed={isSelected}
              className={cn(
                "relative text-left p-6 transition-colors cursor-pointer flex flex-col justify-between gap-4",
                idx > 0 && "border-t md:border-t-0 md:border-l border-lontar-border",
                isSelected
                  ? "bg-ink-deep text-parchment"
                  : "bg-parchment hover:bg-parchment-warm/70 text-ink",
              )}
            >
              {isSelected && (
                <span
                  className="absolute top-0 left-0 right-0 h-[2px] bg-terracotta"
                  aria-hidden="true"
                />
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-mono text-xs tracking-widest",
                      isSelected ? "text-gold-light" : "text-ink-muted",
                    )}
                  >
                    {indexNum}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-medium px-2 py-0.5 border rounded-[4px]",
                      isSelected
                        ? "border-gold/50 text-gold-light"
                        : "border-lontar-border text-ink-muted",
                    )}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-xl tracking-[-0.02em]">
                  {item.title}
                </h3>

                <p
                  className={cn(
                    "text-sm leading-relaxed",
                    isSelected ? "text-parchment/85" : "text-ink-muted",
                  )}
                >
                  {item.description}
                </p>
              </div>

              <p
                className={cn(
                  "text-xs font-medium pt-3 border-t",
                  isSelected
                    ? "border-parchment/20 text-gold-light"
                    : "border-lontar-border text-terracotta-dark",
                )}
              >
                {item.recommendation}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
