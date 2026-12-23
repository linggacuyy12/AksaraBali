import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { cn } from "@/lib/utils";
import type { UserLevel } from "@/types/curriculum";

const LEVEL_ORDER: UserLevel[] = ["beginner", "intermediate", "explorer"];

export function LevelSelector() {
  const { language, content } = useLanguage();
  const { selectedLevel, setSelectedLevel } = useLearning();

  return (
    <section
      id="mulai-belajar"
      aria-labelledby="level-selector-heading"
      className="nv-flow-level text-chalk scroll-mt-[var(--nv-nav-h)]"
    >
      <div className="max-w-7xl mx-auto nv-safe-x py-12 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 md:mb-10">
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-champagne">
              03 · {language === "en" ? "Learning Path" : "Jalur Belajar"}
            </p>
            <h2
              id="level-selector-heading"
              className="font-display font-semibold text-[1.75rem] sm:text-4xl text-chalk tracking-[-0.03em] leading-[1.08]"
            >
              {content.ui.levelSelector.heading}
            </h2>
          </div>
          <p className="text-sm text-graphite max-w-md leading-relaxed">
            {content.ui.levelSelector.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEVEL_ORDER.map((levelKey, idx) => {
            const item = content.ui.levelSelector.options[levelKey];
            const isSelected = selectedLevel === levelKey;
            const indexNum = `0${idx + 1}`;

            return (
              <button
                key={levelKey}
                type="button"
                onClick={() => setSelectedLevel(levelKey)}
                aria-pressed={isSelected}
                className={cn(
                  "relative text-left p-5 lg:p-7 rounded-[10px] border transition-colors cursor-pointer flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2",
                  isSelected
                    ? "bg-obsidian-elevated text-chalk border-chalk/55"
                    : "bg-obsidian-surface hover:bg-obsidian-elevated text-chalk border-line",
                )}
              >
                {isSelected && (
                  <span
                    className="nv-tridatu-bar absolute top-0 left-0 right-0 h-[2px]"
                    aria-hidden="true"
                  />
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-mono text-[11px] tracking-[0.14em]",
                        isSelected ? "text-champagne font-semibold" : "text-graphite",
                      )}
                    >
                      {indexNum}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-0.5 border rounded-[4px]",
                        isSelected
                          ? "border-champagne/45 bg-champagne/10 text-champagne"
                          : "border-line text-graphite",
                      )}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-xl sm:text-2xl leading-tight text-chalk">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-graphite">
                    {item.description}
                  </p>
                </div>

                <p
                  className={cn(
                    "font-mono text-[11px] pt-3.5 border-t border-line",
                    isSelected ? "text-champagne" : "text-champagne/85",
                  )}
                >
                  {item.recommendation}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
