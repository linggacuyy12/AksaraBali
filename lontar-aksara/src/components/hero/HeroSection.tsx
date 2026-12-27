import { memo, useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, BookOpen, Compass, Layers } from "lucide-react";
import { LontarSunbeam } from "@/components/hero/LontarSunbeam";
import {
  LontarBoard,
  LontarDock,
  PresetPicker,
} from "@/components/hero/LontarWorkbench";
import {
  DEFAULT_PRESET_ID,
  WORKBENCH_PRESETS,
  resolveWorkbenchSyllables,
  toggleWorkbenchTile,
} from "@/components/hero/workbenchData";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { useTheme } from "@/context/ThemeContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { readDeviceCapability } from "@/lib/devicePerformance";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function lineReveal(index: number, go: boolean, instant = false) {
  if (instant) {
    return {
      initial: false as const,
      animate: go ? { y: "0%" } : { y: "108%" },
      transition: { duration: 0 },
    };
  }
  return {
    initial: { y: "108%" },
    animate: { y: go ? "0%" : "108%" },
    transition: { delay: 0.14 + index * 0.1, duration: 0.72, ease: EASE_OUT },
  };
}

function fadeUp(delay: number, go: boolean, instant = false) {
  if (instant) {
    return {
      initial: false as const,
      animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 0 },
      transition: { duration: 0 },
    };
  }
  return {
    initial: { opacity: 0, y: 14 },
    animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { delay, duration: 0.6, ease: EASE_OUT },
  };
}

function RollingLine({
  text,
  delay,
  simple = false,
}: {
  text: string;
  delay: number;
  simple?: boolean;
}) {
  if (simple) {
    return (
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={text}
          initial={{ opacity: 0, y: "40%" }}
          animate={{ opacity: 1, y: "0%" }}
          exit={{ opacity: 0, y: "-40%" }}
          transition={{ duration: 0.24, delay: delay * 0.4, ease: EASE_OUT }}
          className="inline-block"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    );
  }

  const words = text.split(" ");

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={text} className="inline-flex flex-wrap gap-x-[0.26em]">
        {words.map((word, wIdx) => {
          const offset = words
            .slice(0, wIdx)
            .reduce((sum, prev) => sum + prev.length, 0);
          return (
            <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
              {word.split("").map((char, cIdx) => {
                const idx = offset + cIdx;
                return (
                  <motion.span
                    key={`${char}-${cIdx}`}
                    initial={{ y: "110%" }}
                    animate={{
                      y: "0%",
                      transition: { delay: delay + idx * 0.025, duration: 0.45, ease: EASE_OUT },
                    }}
                    exit={{
                      y: "-110%",
                      transition: { delay: idx * 0.015, duration: 0.22, ease: [0.55, 0, 1, 0.45] },
                    }}
                    className="inline-block"
                  >
                    <span className="nv-letter">{char}</span>
                  </motion.span>
                );
              })}
            </span>
          );
        })}
      </motion.span>
    </AnimatePresence>
  );
}

interface VerifiedFactRowProps {
  language: "id" | "en";
}

const VerifiedFactRow = memo(function VerifiedFactRow({ language }: VerifiedFactRowProps) {
  const facts =
    language === "en"
      ? [
          { icon: BookOpen, label: "18 Base Letters" },
          { icon: Layers, label: "4 Learning Blades" },
          { icon: Compass, label: "Interactive Word Lab" },
        ]
      : [
          { icon: BookOpen, label: "18 Huruf Dasar" },
          { icon: Layers, label: "4 Bilah Materi" },
          { icon: Compass, label: "Lab Rangkai Kata" },
        ];

  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-graphite">
      {facts.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <Icon className="size-[15px] text-champagne" strokeWidth={1.65} aria-hidden="true" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
});

interface HeroSectionProps {
  onExplore: () => void;
  onReadHistory: () => void;
  opened: boolean;
}

export function HeroSection({ onExplore, onReadHistory, opened }: HeroSectionProps) {
  const { language, content } = useLanguage();
  const { isExamActive } = useLearning();
  const { theme } = useTheme();
  const reduceMotion = Boolean(useReducedMotion());
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const lowPower = useMemo(() => readDeviceCapability(reduceMotion), [reduceMotion]);

  const defaultPreset =
    WORKBENCH_PRESETS.find((item) => item.id === DEFAULT_PRESET_ID) ?? WORKBENCH_PRESETS[0];

  const [presetId, setPresetId] = useState<string>(defaultPreset.id);
  const [selectedTiles, setSelectedTiles] = useState<string[]>(defaultPreset.tiles);
  const [hoveredTile, setHoveredTile] = useState<string | null>(null);
  const [peekPresetId, setPeekPresetId] = useState<string | null>(null);

  const preset =
    WORKBENCH_PRESETS.find((item) => item.id === presetId) ?? WORKBENCH_PRESETS[0];
  const preview = peekPresetId
    ? (WORKBENCH_PRESETS.find((item) => item.id === peekPresetId) ?? null)
    : null;

  const customised =
    selectedTiles.length !== preset.tiles.length ||
    selectedTiles.some((id) => !preset.tiles.includes(id));

  const syllables = useMemo(
    () => resolveWorkbenchSyllables(presetId, selectedTiles, customised),
    [presetId, selectedTiles, customised],
  );

  const handlePickPreset = useCallback((id: string) => {
    const next = WORKBENCH_PRESETS.find((item) => item.id === id);
    if (!next) return;
    setPresetId(id);
    setSelectedTiles(next.tiles);
    setPeekPresetId(null);
  }, []);

  const handleToggleTile = useCallback((id: string) => {
    setSelectedTiles((current) => toggleWorkbenchTile(current, id));
  }, []);

  const handleRemoveTile = useCallback((id: string) => {
    setSelectedTiles((current) => current.filter((item) => item !== id));
  }, []);

  const handleReset = useCallback(() => {
    setSelectedTiles(preset.tiles);
  }, [preset.tiles]);

  const titleLines = language === "en" ? preset.titleEn : preset.titleId;
  const lastLineIndex = titleLines.length - 1;
  const heroCopy = content.ui.hero;

  return (
    <section
      aria-label="Navaksara Hero"
      className="nv-hero-root relative isolate -mt-[var(--nv-nav-h)] pt-[var(--nv-nav-h)] bg-obsidian text-chalk overflow-x-clip"
    >
      <LontarSunbeam
        reduceMotion={reduceMotion}
        finePointer={finePointer}
        lit={opened}
        theme={theme}
        lowPower={lowPower}
      />

      {/* Quiet architectural guide hairlines */}
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-7xl mx-auto z-0"
      />

      {/* Seamless feathered melt into #sejarah in both dark & light modes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-0"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--nv-history-start))",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto nv-safe-x grid grid-cols-1 [@media(min-width:640px)_and_(orientation:landscape)]:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] [@media(min-width:640px)_and_(orientation:landscape)]:items-center md:items-center gap-6 sm:gap-7 md:gap-8 lg:gap-12 xl:gap-14 py-6 sm:py-8 md:py-10 xl:min-h-[100svh] xl:py-8 [@media(orientation:landscape)_and_(max-height:520px)]:py-4">
        {/* Left Column: Rolling Editorial Headline & Actions */}
        <div className="flex min-w-0 flex-col">
          <motion.p
            {...fadeUp(0.08, opened, reduceMotion)}
            className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.12em] sm:tracking-[0.18em] uppercase text-graphite flex items-center gap-3 leading-relaxed"
          >
            <span aria-hidden="true" className="nv-tridatu-bar block h-[2px] w-8 shrink-0" />
            <span>{heroCopy.eyebrow}</span>
          </motion.p>

          <h1 className="font-hero font-semibold text-[clamp(1.7rem,6vw,2.5rem)] [@media(min-width:640px)_and_(orientation:landscape)]:text-[clamp(1.65rem,3.4vw,2.4rem)] md:text-[clamp(1.85rem,3.1vw,2.85rem)] lg:text-[clamp(2.25rem,3.4vw,3.45rem)] leading-[1.1] lg:leading-[1.06] tracking-[-0.025em] text-chalk mt-3 sm:mt-4">
            <span className="sr-only">{titleLines.join(" ")}</span>
            {titleLines.map((line, index) => (
              <span key={index} aria-hidden="true" className="nv-mask block">
                <motion.span
                  {...lineReveal(index, opened, reduceMotion)}
                  className={cn("block", index === lastLineIndex && "text-champagne")}
                >
                  <RollingLine
                    text={line}
                    delay={index * 0.08}
                    simple={lowPower || reduceMotion}
                  />
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...fadeUp(0.45, opened, reduceMotion)}
            className="mt-4 sm:mt-6 [@media(orientation:landscape)_and_(max-height:520px)]:mt-3 max-w-[30rem] text-[14.5px] sm:text-[16.5px] leading-[1.65] sm:leading-[1.68] text-graphite"
          >
            {heroCopy.description}
          </motion.p>

          <motion.div
            {...fadeUp(0.56, opened, reduceMotion)}
            className="mt-5 sm:mt-8 [@media(orientation:landscape)_and_(max-height:520px)]:mt-4 grid grid-cols-1 min-[350px]:grid-cols-[minmax(0,1.24fr)_minmax(0,0.92fr)] sm:flex sm:flex-wrap sm:items-center gap-2.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={onExplore}
              className="nv-sheen group relative inline-flex h-11 sm:h-12 items-center justify-center gap-1.5 sm:gap-2.5 overflow-hidden rounded-[6px] sm:rounded-[4px] bg-chalk px-3.5 sm:px-6 font-mono text-[10.5px] min-[390px]:text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.08em] min-[390px]:tracking-[0.11em] sm:tracking-[0.14em] whitespace-nowrap text-obsidian transition-colors duration-250 hover:bg-champagne cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
            >
              <span className="relative">{heroCopy.ctaPrimary}</span>
              <ArrowDown
                className="relative size-3.5 sm:size-4 shrink-0 transition-transform duration-250 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onReadHistory}
              className="nv-bracket-btn h-11 sm:h-12 w-full sm:w-auto justify-center px-3 sm:px-[1.35rem] font-mono text-[10.5px] min-[390px]:text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.08em] min-[390px]:tracking-[0.11em] sm:tracking-[0.14em] whitespace-nowrap text-chalk/85 hover:text-chalk cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
            >
              {heroCopy.ctaHistory}
            </button>
          </motion.div>

          <motion.div {...fadeUp(0.68, opened, reduceMotion)} className="mt-8 lg:mt-10 hidden [@media(min-width:640px)_and_(orientation:landscape)]:block md:block">
            <VerifiedFactRow language={language} />
          </motion.div>
        </div>

        {/* Right Column: Interactive Meja Nyurat Lontar Workbench */}
        <div className="flex w-full max-w-[540px] [@media(min-width:640px)_and_(orientation:landscape)]:max-w-none md:max-w-none mx-auto min-w-0 flex-col gap-3">
          <motion.div {...fadeUp(0.24, opened, reduceMotion)}>
            <PresetPicker
              language={language}
              active={presetId}
              hoveredTile={hoveredTile}
              onPick={handlePickPreset}
              onPeek={setPeekPresetId}
            />
          </motion.div>

          <motion.div {...fadeUp(0.36, opened, reduceMotion)}>
            <LontarBoard
              language={language}
              presetId={presetId}
              selectedTiles={selectedTiles}
              preview={preview}
              hoveredTile={hoveredTile}
              finePointer={finePointer}
              reduceMotion={reduceMotion}
              opened={opened}
              onToggleTile={handleToggleTile}
              onHoverTile={setHoveredTile}
            />
          </motion.div>

          <motion.div {...fadeUp(0.54, opened, reduceMotion)}>
            <LontarDock
              language={language}
              preset={preset}
              selectedTiles={selectedTiles}
              syllables={syllables}
              customised={customised}
              isExamActive={isExamActive}
              onRemoveTile={handleRemoveTile}
              onReset={handleReset}
            />
          </motion.div>
        </div>

        <div className="[@media(min-width:640px)_and_(orientation:landscape)]:hidden md:hidden">
          <VerifiedFactRow language={language} />
        </div>
      </div>
    </section>
  );
}
