import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { cn } from "@/lib/utils";
import type { UserLevel } from "@/types/curriculum";

const LEVEL_ORDER: UserLevel[] = ["beginner", "intermediate", "explorer"];

const LEVEL_CHALLENGE: Record<
  UserLevel,
  {
    glyph: string;
    reading: string;
    cueId: string;
    cueEn: string;
    href: string;
    ctaId: string;
    ctaEn: string;
  }
> = {
  beginner: {
    glyph: "ᬫᬢ",
    reading: "mata",
    cueId: "Belum bisa baca kata ini?",
    cueEn: "Can't read this word yet?",
    href: "/bab/wianjana",
    ctaId: "Mulai dari Bilah 01",
    ctaEn: "Start at Blade 01",
  },
  intermediate: {
    glyph: "ᬓᭀᬧᬶ",
    reading: "kopi",
    cueId: "Tahu huruf dasarnya, bingung vokalnya?",
    cueEn: "Know base letters, unsure on vowels?",
    href: "/bab/pengangge-suara",
    ctaId: "Lanjut ke Bilah 02",
    ctaEn: "Continue to Blade 02",
  },
  explorer: {
    glyph: "ᬧᬲᬃ ᬩᬤᬸᬂ",
    reading: "Pasar Badung",
    cueId: "Langsung terbaca dalam sekali lihat?",
    cueEn: "Read this in one glance?",
    href: "/ujian",
    ctaId: "Langsung ke Ujian Lontar",
    ctaEn: "Jump to Lontar Exam",
  },
};

export function LevelSelector() {
  const { language, content } = useLanguage();
  const { selectedLevel, setSelectedLevel } = useLearning();

  const activeChallenge = selectedLevel
    ? LEVEL_CHALLENGE[selectedLevel]
    : LEVEL_CHALLENGE.beginner;

  return (
    <section
      id="mulai-belajar"
      aria-labelledby="level-selector-heading"
      className="nv-flow-level nv-cv-auto text-chalk scroll-mt-[var(--nv-nav-h)]"
    >
      <div className="max-w-7xl mx-auto nv-safe-x py-9 sm:py-12 lg:py-16">
        <div className="max-w-2xl space-y-2 mb-5 sm:mb-7 lg:mb-9">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-champagne">
            03 · {language === "en" ? "Learning Path" : "Jalur Belajar"}
          </p>
          <h2
            id="level-selector-heading"
            className="font-display font-semibold text-[1.75rem] sm:text-4xl text-chalk tracking-[-0.018em] leading-[1.08]"
          >
            {content.ui.levelSelector.heading}
          </h2>
          <p className="text-sm sm:text-[15px] text-graphite leading-relaxed">
            {language === "en"
              ? "Try reading the three Balinese words below, then pick the one that matches where you are."
              : "Coba baca tiga contoh aksara di bawah, lalu pilih yang paling cocok dengan posisimu sekarang."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-3 lg:gap-0 lg:border-y lg:border-line lg:divide-x lg:divide-line">
          {LEVEL_ORDER.map((levelKey, idx) => {
            const item = content.ui.levelSelector.options[levelKey];
            const challenge = LEVEL_CHALLENGE[levelKey];
            const isSelected = selectedLevel === levelKey;

            return (
              <button
                key={levelKey}
                type="button"
                onClick={() => setSelectedLevel(levelKey)}
                aria-pressed={isSelected}
                className={cn(
                  "group relative w-full text-left px-3.5 py-3.5 sm:px-5 sm:py-4 lg:py-7 lg:px-6 lg:first:pl-0 lg:last:pr-0 flex items-stretch justify-between gap-3 sm:gap-5 lg:flex-col lg:justify-between lg:gap-5 rounded-[10px] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2 lg:focus-visible:outline-offset-[-2px] lg:rounded-none lg:border-0 lg:bg-transparent",
                  isSelected
                    ? "border-champagne/70 bg-champagne/[0.06]"
                    : "border-line bg-obsidian-surface/60 hover:border-champagne/40 active:bg-obsidian-elevated",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden lg:block absolute top-0 inset-x-0 h-[2px] transition-colors",
                    isSelected ? "bg-champagne" : "bg-transparent",
                  )}
                />

                <div className="order-2 lg:order-1 flex flex-col items-end justify-center shrink-0 text-right pl-3 sm:pl-5 border-l border-line/70 min-w-[100px] sm:min-w-[144px] max-w-[44%] lg:flex-row lg:flex-wrap lg:items-baseline lg:justify-start lg:text-left lg:pl-0 lg:border-l-0 lg:min-w-0 lg:max-w-none lg:gap-x-3 lg:gap-y-1">
                  <span
                    className={cn(
                      "font-balinese text-[21px] min-[380px]:text-[25px] sm:text-3xl lg:text-4xl leading-[1.55] transition-colors",
                      isSelected
                        ? "text-champagne"
                        : "text-chalk/90 group-hover:text-champagne",
                    )}
                    lang="ban"
                  >
                    {challenge.glyph}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[11px] sm:text-xs transition-colors",
                      isSelected
                        ? "font-medium text-champagne"
                        : "text-graphite/75 group-hover:text-champagne/80",
                    )}
                  >
                    {isSelected ? `= ${challenge.reading}` : "= ?"}
                  </span>
                </div>

                <div className="order-1 lg:order-2 flex-1 min-w-0 flex flex-col justify-between gap-2.5 lg:gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display font-semibold text-[15px] sm:text-lg lg:text-xl text-chalk leading-snug">
                      <span
                        className={cn(
                          "font-mono text-xs font-normal mr-1.5 sm:mr-2 tabular-nums transition-colors",
                          isSelected ? "text-champagne" : "text-graphite",
                        )}
                      >
                        0{idx + 1} ·
                      </span>
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-graphite leading-relaxed">
                      {language === "en" ? challenge.cueEn : challenge.cueId}
                    </p>
                  </div>

                  <span
                    className={cn(
                      "font-mono text-[10.5px] sm:text-[11px] leading-snug transition-colors",
                      isSelected ? "text-champagne" : "text-graphite/85",
                    )}
                  >
                    {item.recommendation}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 sm:mt-5 pt-3.5 lg:pt-0 border-t border-line/60 lg:border-t-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-xs">
          <p className="text-graphite">
            {selectedLevel
              ? language === "en"
                ? "Your pick is highlighted on the Study Map below."
                : "Pilihanmu sudah ditandai di Peta Belajar di bawah."
              : language === "en"
                ? "All 4 blades stay open anytime."
                : "Semua 4 bilah tetap terbuka bebas kapan saja."}
          </p>

          <Link
            to={activeChallenge.href}
            state={{ transitionDir: 1 }}
            className="inline-flex w-full sm:w-auto items-center justify-between sm:justify-end gap-2 min-h-11 px-4 sm:px-0 py-2.5 sm:py-0 rounded-[8px] sm:rounded-none border border-champagne/40 sm:border-0 bg-champagne/[0.07] sm:bg-transparent font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-champagne hover:text-chalk transition-colors focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
          >
            <span>
              {language === "en" ? activeChallenge.ctaEn : activeChallenge.ctaId}
            </span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
