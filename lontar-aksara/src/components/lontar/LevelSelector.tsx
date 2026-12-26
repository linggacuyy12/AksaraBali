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
      className="nv-flow-level text-chalk scroll-mt-[var(--nv-nav-h)]"
    >
      <div className="max-w-7xl mx-auto nv-safe-x py-10 md:py-16">
        <div className="max-w-2xl space-y-2 mb-7 md:mb-9">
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

        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-line divide-y md:divide-y-0 md:divide-x divide-line">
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
                className="group relative w-full text-left py-6 md:py-7 md:px-6 md:first:pl-0 md:last:pr-0 flex flex-col justify-between gap-5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-[-2px]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-0 inset-x-0 h-[2px] transition-colors",
                    isSelected ? "bg-champagne" : "bg-transparent",
                  )}
                />

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    className={cn(
                      "font-balinese text-3xl sm:text-4xl !leading-none transition-colors",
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
                      "font-mono text-xs transition-colors",
                      isSelected
                        ? "font-medium text-champagne"
                        : "text-graphite/70 group-hover:text-champagne/80",
                    )}
                  >
                    {isSelected ? `= ${challenge.reading}` : "= ?"}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-chalk leading-snug">
                    <span className="font-mono text-xs font-normal text-graphite mr-2 tabular-nums">
                      0{idx + 1} ·
                    </span>
                    {item.title}
                  </h3>
                  <p className="text-sm text-graphite leading-relaxed">
                    {language === "en" ? challenge.cueEn : challenge.cueId}
                  </p>
                </div>

                <span
                  className={cn(
                    "font-mono text-[11px] transition-colors",
                    isSelected ? "text-champagne" : "text-graphite",
                  )}
                >
                  {item.recommendation}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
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
            className="inline-flex items-center gap-1.5 min-h-11 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-champagne hover:text-chalk transition-colors focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
          >
            <span>
              {language === "en" ? activeChallenge.ctaEn : activeChallenge.ctaId}
            </span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
