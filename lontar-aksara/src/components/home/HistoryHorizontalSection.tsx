import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type AnimationPlaybackControls,
} from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { SegmentedTabs } from "@/components/ui/SegmentedTabs";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { assetUrl } from "@/lib/assets";
import { cn, scrollWindowInstant } from "@/lib/utils";
import type { CurriculumContent, HistoryEra, Language } from "@/types/curriculum";

type HistoryContent = CurriculumContent["history"];

const NAVBAR_OFFSET_PX = 64;

const SCROLL_SPRING = {
  stiffness: 120,
  damping: 24,
  mass: 0.3,
} as const;

const MOBILE_SNAP_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 30,
  mass: 0.7,
} as const;

const REDUCED_TWEEN = { duration: 0.1, ease: "easeOut" as const } as const;

interface EraCardProps {
  era: HistoryEra;
  history: HistoryContent;
  totalEras: number;
  variant: "desktop" | "mobile";
  eager: boolean;
}

function EraCard({ era, history, totalEras, variant, eager }: EraCardProps) {
  return (
    <article
      data-era-card
      className={cn(
        "shrink-0 border border-line bg-obsidian-surface rounded-[14px] overflow-hidden grid",
        variant === "desktop"
          ? "w-[660px] xl:w-[740px] grid-cols-12"
          : "snap-start w-[85vw] max-w-[360px] sm:max-w-none sm:w-[min(88vw,660px)] grid-cols-1 sm:grid-cols-12",
      )}
    >
      <div
        className={cn(
          "relative bg-obsidian border-line overflow-hidden",
          variant === "desktop"
            ? "col-span-5 border-r"
            : "border-b sm:border-b-0 sm:border-r aspect-[16/10] sm:aspect-auto sm:col-span-5 sm:min-h-[210px]",
        )}
      >
        <img
          src={assetUrl(era.image)}
          alt={era.imageAlt}
          width={640}
          height={480}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
          className="editorial-photo w-full h-full object-cover"
        />
      </div>

      <div
        className={cn(
          "flex flex-col justify-between gap-4",
          variant === "desktop" ? "col-span-7 p-6 xl:p-7" : "p-4 sm:p-5 sm:col-span-7",
        )}
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-medium">
              {history.eraCountLabel} {era.index} · {era.period}
            </span>
            <span className="font-mono text-[11px] text-graphite">
              {era.index} / 0{totalEras}
            </span>
          </div>

          <h3 className="font-display font-semibold text-xl sm:text-2xl xl:text-[26px] text-chalk leading-[1.16]">
            {era.title}
          </h3>

          <p className="text-sm text-chalk/88 leading-[1.68]">{era.summary}</p>
        </div>

        <div className="pt-4 border-t border-line space-y-2">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              {history.artifactLabel}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-champagne mt-0.5">
              {era.keyArtifact}
            </p>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              {history.significanceLabel}
            </span>
            <p className="text-xs text-graphite mt-0.5 leading-relaxed">
              {era.significance}
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-graphite/80 pt-0.5">
            {era.credit}
          </p>
        </div>
      </div>
    </article>
  );
}

interface ControlsBarProps {
  history: HistoryContent;
  activeIndex: number;
  totalEras: number;
  onSelectEra: (idx: number) => void;
  onDragProgress: (progress: number | null, targetIndex: number) => void;
}

function EraControlsBar({
  history,
  activeIndex,
  totalEras,
  onSelectEra,
  onDragProgress,
}: ControlsBarProps) {
  const activeEra = history.eras[activeIndex] ?? history.eras[0];

  return (
    <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between gap-2.5 lg:gap-3">
      <SegmentedTabs
        items={history.eras.map((era) => ({
          value: era.id,
          ariaLabel: `${era.index} ${era.period}`,
          label: (
            <span className="flex flex-col items-center lg:items-start leading-tight">
              <span className="block font-mono text-[11px] font-medium tracking-[0.12em] text-champagne group-data-[highlighted=true]:text-obsidian group-data-[highlighted=true]:font-semibold transition-colors">
                {era.index}
              </span>
              <span className="hidden md:block font-mono text-[10px] mt-0.5 whitespace-nowrap">
                {era.period}
              </span>
            </span>
          ),
        }))}
        value={activeEra.id}
        onChange={(eraId) => {
          const nextIdx = history.eras.findIndex((era) => era.id === eraId);
          if (nextIdx >= 0) onSelectEra(nextIdx);
        }}
        onDragProgress={onDragProgress}
        role="tablist"
        commitMode="live"
        ariaLabel={history.heading}
        className="grid grid-cols-5 lg:inline-flex lg:items-stretch w-full lg:w-auto rounded-[12px] border border-line bg-obsidian-surface p-1 gap-1"
        thumbClassName="rounded-[8px] bg-chalk"
        itemClassName="group min-h-11 min-w-0 px-1 sm:px-2 lg:px-3.5 py-2 lg:py-2.5 rounded-[8px] text-center lg:text-left"
        activeItemClassName="text-obsidian"
        inactiveItemClassName="text-graphite hover:text-chalk"
      />

      <div className="flex items-center justify-between lg:justify-end rounded-[12px] border border-line bg-obsidian-surface overflow-hidden shrink-0">
        <span className="px-3.5 py-2 lg:py-0 font-mono text-[11px] text-graphite truncate">
          {activeEra.index} / 0{totalEras}
          <span className="md:hidden"> · {activeEra.period}</span>
        </span>
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectEra(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label={history.prevEraLabel}
            className="min-w-11 min-h-11 sm:h-full inline-flex items-center justify-center border-l border-line text-chalk hover:bg-tint disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:-outline-offset-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectEra(activeIndex + 1)}
            disabled={activeIndex >= totalEras - 1}
            aria-label={history.nextEraLabel}
            className="min-w-11 min-h-11 sm:h-full inline-flex items-center justify-center border-l border-line text-chalk hover:bg-tint disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:-outline-offset-2"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface RunwayProps {
  history: HistoryContent;
  language: Language;
}

function DesktopHorizontalRunway({ history, language }: RunwayProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const maxTranslateRef = useRef(0);
  const isScrubbingRef = useRef(false);
  const scrollLockRef = useRef(false);
  const lockTargetRef = useRef<number | null>(null);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalEras = history.eras.length;
  const minFill = 1 / Math.max(1, totalEras);

  const [activeIndex, setActiveIndex] = useState(0);
  const nearViewport = useInView(runwayRef, { once: true, margin: "400px" });

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, SCROLL_SPRING);
  const trackX = useMotionValue(0);
  const progressScaleX = useMotionValue(minFill);

  const clearLock = useCallback(() => {
    scrollLockRef.current = false;
    lockTargetRef.current = null;
    if (lockTimerRef.current !== null) {
      clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
  }, []);

  const syncFromProgress = useCallback(
    (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      trackX.set(-clamped * maxTranslateRef.current);
      progressScaleX.set(minFill + clamped * (1 - minFill));
    },
    [minFill, progressScaleX, trackX],
  );

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start 64px", "end end"],
  });

  // Measure horizontal track & update runway height imperatively (zero re-renders).
  useLayoutEffect(() => {
    const runway = runwayRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!runway || !track || !viewport) return;

    const measure = () => {
      const viewportH = Math.max(540, window.innerHeight - NAVBAR_OFFSET_PX);
      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const runwayHeight = Math.max(viewportH, maxTranslate + viewportH);

      maxTranslateRef.current = maxTranslate;
      runway.style.height = `${runwayHeight}px`;
      syncFromProgress(smoothProgress.get());
    };

    measure();

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(track);
    observer?.observe(viewport);
    window.addEventListener("resize", measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [language, smoothProgress, syncFromProgress, totalEras]);

  // Drive GPU trackX and slim progress rail from the damped spring value.
  useEffect(() => {
    return smoothProgress.on("change", (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      syncFromProgress(clamped);
      if (
        scrollLockRef.current &&
        lockTargetRef.current !== null &&
        Math.abs(clamped - lockTargetRef.current) < 0.002
      ) {
        clearLock();
      }
    });
  }, [clearLock, smoothProgress, syncFromProgress]);

  // Feed vertical page scroll inside the sticky runway into the damped spring.
  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (isScrubbingRef.current || scrollLockRef.current) return;
      const clamped = Math.max(0, Math.min(1, v));
      rawProgress.set(clamped);
      const next = Math.min(
        totalEras - 1,
        Math.max(0, Math.round(clamped * (totalEras - 1))),
      );
      setActiveIndex((prev) => (prev === next ? prev : next));
    });
  }, [rawProgress, scrollYProgress, totalEras]);

  // Blend immediately back to live scroll on user wheel input.
  useEffect(() => {
    const handleWheel = () => {
      if (isScrubbingRef.current || !scrollLockRef.current) return;
      clearLock();
      rawProgress.set(Math.max(0, Math.min(1, scrollYProgress.get())));
    };
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [clearLock, rawProgress, scrollYProgress]);

  useEffect(() => {
    return () => {
      clearLock();
    };
  }, [clearLock]);

  const glideToRatio = useCallback(
    (ratio: number) => {
      const runway = runwayRef.current;
      const clamped = Math.max(0, Math.min(1, ratio));

      if (lockTimerRef.current !== null) {
        clearTimeout(lockTimerRef.current);
      }
      scrollLockRef.current = true;
      lockTargetRef.current = clamped;

      if (runway) {
        const stickyH = Math.max(540, window.innerHeight - NAVBAR_OFFSET_PX);
        const runwayTop =
          runway.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET_PX;
        const maxScroll = Math.max(1, runway.offsetHeight - stickyH);
        const isPinned =
          window.scrollY >= runwayTop - 24 &&
          window.scrollY <= runwayTop + maxScroll + 24;

        if (isPinned) {
          scrollWindowInstant(runwayTop + clamped * maxScroll);
        }
      }

      rawProgress.set(clamped);
      lockTimerRef.current = setTimeout(() => {
        clearLock();
      }, 650);
    },
    [clearLock, rawProgress],
  );

  const handleSelectEra = useCallback(
    (idx: number) => {
      const bounded = Math.max(0, Math.min(totalEras - 1, idx));
      setActiveIndex(bounded);
      if (isScrubbingRef.current) return;
      const ratio = totalEras > 1 ? bounded / (totalEras - 1) : 0;
      glideToRatio(ratio);
    },
    [glideToRatio, totalEras],
  );

  const handleSliderDragProgress = useCallback(
    (progress: number | null, targetIndex: number) => {
      if (progress !== null) {
        isScrubbingRef.current = true;
        scrollLockRef.current = true;
        lockTargetRef.current = null;
        if (lockTimerRef.current !== null) {
          clearTimeout(lockTimerRef.current);
          lockTimerRef.current = null;
        }
        const clamped = Math.max(0, Math.min(1, progress));
        rawProgress.set(clamped);
        smoothProgress.jump(clamped);
        syncFromProgress(clamped);
        return;
      }

      isScrubbingRef.current = false;
      const safeTarget = Math.max(0, Math.min(totalEras - 1, targetIndex));
      setActiveIndex(safeTarget);
      const ratio = totalEras > 1 ? safeTarget / (totalEras - 1) : 0;
      glideToRatio(ratio);
    },
    [glideToRatio, rawProgress, smoothProgress, syncFromProgress, totalEras],
  );

  return (
    <div ref={runwayRef} className="relative">
      <div className="sticky top-16 min-h-[calc(100svh-64px)] py-4 flex flex-col justify-center overflow-x-clip">
        <div className="max-w-7xl mx-auto nv-safe-x w-full flex flex-col gap-5">
          <EraControlsBar
            history={history}
            activeIndex={activeIndex}
            totalEras={totalEras}
            onSelectEra={handleSelectEra}
            onDragProgress={handleSliderDragProgress}
          />

          <div ref={viewportRef} className="w-full">
            <motion.div
              ref={trackRef}
              style={{ x: trackX, willChange: "transform" }}
              className="flex gap-6 w-max py-2 transform-gpu"
            >
              {history.eras.map((era) => (
                <EraCard
                  key={era.id}
                  era={era}
                  history={history}
                  totalEras={totalEras}
                  variant="desktop"
                  eager={nearViewport}
                />
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="relative h-[2px] flex-1 bg-line overflow-hidden">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
                className="h-full bg-champagne"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite shrink-0">
              {language === "en"
                ? "Scroll down or slide tabs to switch eras"
                : "Gulir ke bawah atau geser tab untuk pindah era"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileHorizontalTrack({
  history,
  language,
  reduceMotion,
}: RunwayProps & { reduceMotion: boolean }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startScrollLeft: number }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const isScrubbingRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const scrollAnimRef = useRef<AnimationPlaybackControls | null>(null);
  const unlockRafRef = useRef<number | null>(null);

  const totalEras = history.eras.length;
  const minFill = 1 / Math.max(1, totalEras);

  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotionRef = useRef(reduceMotion);
  const nearViewport = useInView(wrapRef, { once: true, margin: "400px" });
  const progressScaleX = useMotionValue(minFill);

  useLayoutEffect(() => {
    reduceMotionRef.current = reduceMotion;
  });

  const stopScrollAnim = useCallback(() => {
    scrollAnimRef.current?.stop();
    scrollAnimRef.current = null;
    if (unlockRafRef.current !== null) {
      cancelAnimationFrame(unlockRafRef.current);
      unlockRafRef.current = null;
    }
    isProgrammaticScrollRef.current = false;
    const track = trackRef.current;
    if (track) {
      track.style.scrollSnapType = "";
      track.style.scrollBehavior = "";
    }
  }, []);

  const syncProgressFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      progressScaleX.set(minFill);
      return;
    }
    const ratio = Math.max(0, Math.min(1, track.scrollLeft / maxScroll));
    progressScaleX.set(minFill + ratio * (1 - minFill));
  }, [minFill, progressScaleX]);

  useEffect(() => {
    return () => {
      stopScrollAnim();
    };
  }, [stopScrollAnim]);

  const updateScrollState = () => {
    if (isScrubbingRef.current || isProgrammaticScrollRef.current) return;
    const track = trackRef.current;
    if (!track) return;

    syncProgressFromScroll();

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScroll > 0 && track.scrollLeft >= maxScroll - 4) {
      setActiveIndex((prev) => (prev === totalEras - 1 ? prev : totalEras - 1));
      return;
    }

    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-era-card]"));
    if (cards.length === 0) return;

    const trackLeft = track.getBoundingClientRect().left;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const dist = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  };

  const scrollTrackToIndex = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track) return;

      const bounded = Math.max(0, Math.min(totalEras - 1, idx));
      const cards = track.querySelectorAll<HTMLElement>("[data-era-card]");
      const target = cards[bounded];
      if (!target) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const rawLeft =
        target.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;
      const targetLeft = Math.max(0, Math.min(maxScroll, rawLeft));
      const startLeft = track.scrollLeft;

      stopScrollAnim();

      if (Math.abs(targetLeft - startLeft) < 1) {
        track.scrollLeft = targetLeft;
        track.style.scrollSnapType = "";
        track.style.scrollBehavior = "";
        syncProgressFromScroll();
        return;
      }

      isProgrammaticScrollRef.current = true;
      track.style.scrollSnapType = "none";
      track.style.scrollBehavior = "auto";

      scrollAnimRef.current = animate(startLeft, targetLeft, {
        ...(reduceMotionRef.current ? REDUCED_TWEEN : MOBILE_SNAP_SPRING),
        onUpdate: (value) => {
          track.scrollLeft = value;
          syncProgressFromScroll();
        },
        onComplete: () => {
          track.style.scrollSnapType = "";
          track.style.scrollBehavior = "";
          scrollAnimRef.current = null;
          unlockRafRef.current = requestAnimationFrame(() => {
            unlockRafRef.current = null;
            isProgrammaticScrollRef.current = false;
          });
        },
      });
    },
    [stopScrollAnim, syncProgressFromScroll, totalEras],
  );

  const handleSelectEra = useCallback(
    (idx: number) => {
      const bounded = Math.max(0, Math.min(totalEras - 1, idx));
      setActiveIndex(bounded);
      if (isScrubbingRef.current) return;
      scrollTrackToIndex(bounded);
    },
    [scrollTrackToIndex, totalEras],
  );

  const handleSliderDragProgress = useCallback(
    (progress: number | null, targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;

      if (progress !== null) {
        isScrubbingRef.current = true;
        stopScrollAnim();
        track.style.scrollSnapType = "none";
        track.style.scrollBehavior = "auto";
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        track.scrollLeft = Math.max(0, Math.min(1, progress)) * maxScroll;
        syncProgressFromScroll();
        return;
      }

      isScrubbingRef.current = false;
      const safeTarget = Math.max(0, Math.min(totalEras - 1, targetIndex));
      setActiveIndex(safeTarget);
      scrollTrackToIndex(safeTarget);
    },
    [scrollTrackToIndex, stopScrollAnim, syncProgressFromScroll, totalEras],
  );

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !trackRef.current) return;
    stopScrollAnim();
    trackRef.current.style.scrollBehavior = "auto";
    trackRef.current.style.scrollSnapType = "none";
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: trackRef.current.scrollLeft,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const delta = event.clientX - dragRef.current.startX;
    trackRef.current.scrollLeft = dragRef.current.startScrollLeft - delta;
  };

  const handlePointerUp = () => {
    if (trackRef.current) {
      trackRef.current.style.scrollBehavior = "";
      trackRef.current.style.scrollSnapType = "";
    }
    dragRef.current.active = false;
  };

  return (
    <div
      ref={wrapRef}
      className="max-w-7xl mx-auto nv-safe-x pb-14 md:pb-20 space-y-5"
    >
      <EraControlsBar
        history={history}
        activeIndex={activeIndex}
        totalEras={totalEras}
        onSelectEra={handleSelectEra}
        onDragProgress={handleSliderDragProgress}
      />

      <div className="space-y-4">
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onTouchStart={stopScrollAnim}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 cursor-grab active:cursor-grabbing"
        >
          {history.eras.map((era) => (
            <EraCard
              key={era.id}
              era={era}
              history={history}
              totalEras={totalEras}
              variant="mobile"
              eager={nearViewport}
            />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
          <div className="relative h-[2px] w-full sm:flex-1 bg-line overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
              className="h-full bg-champagne"
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite shrink-0">
            {language === "en"
              ? "Swipe cards or slide tabs to switch eras"
              : "Geser kartu atau tab untuk pindah era"}
          </span>
        </div>
      </div>
    </div>
  );
}

interface VowelSpecimen {
  id: string;
  label: string;
  glyph: string;
  latin: string;
  ruleId: string;
  ruleEn: string;
  example: string;
}

const VOWEL_SPECIMENS: VowelSpecimen[] = [
  {
    id: "a",
    label: "a",
    glyph: "ᬓ",
    latin: "ka",
    ruleId: "Huruf dasar polos, otomatis berbunyi 'a'",
    ruleEn: "Plain base letter with built-in 'a'",
    example: "kaca · ᬓᬘ",
  },
  {
    id: "i",
    label: "i",
    glyph: "ᬓᬶ",
    latin: "ki",
    ruleId: "Ditambah Ulu di atas huruf",
    ruleEn: "Adds Ulu above the letter",
    example: "padi · ᬧᬤᬶ",
  },
  {
    id: "u",
    label: "u",
    glyph: "ᬓᬸ",
    latin: "ku",
    ruleId: "Ditambah Suku di bawah huruf",
    ruleEn: "Adds Suku below the letter",
    example: "guru · ᬕᬸᬭᬸ",
  },
  {
    id: "e",
    label: "é",
    glyph: "ᬓᬾ",
    latin: "ké",
    ruleId: "Ditambah Taleng di kiri huruf",
    ruleEn: "Adds Taleng on the left",
    example: "saté · ᬲᬢᬾ",
  },
  {
    id: "o",
    label: "o",
    glyph: "ᬓᭀ",
    latin: "ko",
    ruleId: "Ditambah Taleng Tedong di kiri dan kanan",
    ruleEn: "Adds Taleng Tedong on both sides",
    example: "kopi · ᬓᭀᬧᬶ",
  },
  {
    id: "mati",
    label: "mati",
    glyph: "ᬓ᭄",
    latin: "k",
    ruleId: "Ditambah Adeg-adeg untuk membuang bunyi 'a'",
    ruleEn: "Adds Adeg-adeg to drop the 'a' sound",
    example: "sakit · ᬲᬓᬶᬢ᭄",
  },
];

function InherentVowelDemo({
  history,
  language,
  reduceMotion,
}: {
  history: HistoryContent;
  language: Language;
  reduceMotion: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string>("a");
  const active =
    VOWEL_SPECIMENS.find((item) => item.id === selectedId) ?? VOWEL_SPECIMENS[0];

  return (
    <div className="lg:col-span-7 border border-line bg-obsidian-elevated rounded-[12px] p-5 sm:p-7 flex flex-col justify-between gap-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-medium">
          {language === "en" ? "03 · Core Rule" : "03 · Konsep Dasar"}
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-graphite">
          {language === "en" ? "Slide or tap sounds" : "Geser atau klik bunyi"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 sm:gap-7 items-center">
        <div
          aria-live="polite"
          className="w-full sm:w-36 h-32 sm:h-36 rounded-[10px] border border-line bg-obsidian flex flex-col items-center justify-center gap-2 shrink-0 overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
              transition={{ duration: reduceMotion ? 0.1 : 0.18, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-2"
            >
              <span
                className="font-balinese text-5xl sm:text-6xl text-champagne !leading-none"
                lang="ban"
              >
                {active.glyph}
              </span>
              <span className="font-mono text-sm font-semibold text-chalk">
                {active.latin}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="space-y-2.5 min-w-0">
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-chalk leading-snug">
            {history.inherentVowelTitle}
          </h3>
          <p className="text-sm text-graphite leading-relaxed">
            {history.inherentVowelNote}
          </p>
          <div className="pt-2.5 border-t border-line flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
            <span className="text-chalk/90">
              {language === "en" ? active.ruleEn : active.ruleId}
            </span>
            <span className="font-mono text-champagne whitespace-nowrap" lang="ban">
              {active.example}
            </span>
          </div>
        </div>
      </div>

      <SegmentedTabs
        items={VOWEL_SPECIMENS.map((item) => ({
          value: item.id,
          label: item.label,
        }))}
        value={active.id}
        onChange={setSelectedId}
        role="radiogroup"
        commitMode="live"
        ariaLabel={
          language === "en" ? "Switch vowel sound on ka" : "Pilih bunyi pada huruf ka"
        }
        className="grid w-full grid-cols-6 gap-0.5 sm:gap-1 rounded-[10px] border border-line bg-obsidian-surface p-1"
        thumbClassName="rounded-[7px] bg-chalk"
        itemClassName="min-h-11 min-w-0 rounded-[7px] px-0.5 sm:px-2 font-mono text-[11px] sm:text-xs whitespace-nowrap"
        activeItemClassName="text-obsidian font-semibold"
        inactiveItemClassName="text-chalk/85 hover:text-chalk"
      />
    </div>
  );
}

export function HistoryHorizontalSection() {
  const { language, content } = useLanguage();
  const { history } = content;
  const isDesktop = useMediaQuery("(min-width: 1024px) and (min-height: 640px)");
  const prefersReducedMotion = useReducedMotion();

  const useStickyRunway = isDesktop && !prefersReducedMotion;

  return (
    <section
      id="sejarah"
      aria-labelledby="sejarah-heading"
      className="nv-flow-history text-chalk scroll-mt-[var(--nv-nav-h)]"
    >
      <div className="max-w-7xl mx-auto nv-safe-x pt-12 md:pt-16 lg:pt-24 [@media(orientation:landscape)_and_(max-height:520px)]:pt-8 pb-8 md:pb-10 space-y-8 md:space-y-12">
        {/* Section Header */}
        <div className="pb-8 border-b border-line">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-champagne font-medium">
              {history.eyebrow}
            </p>
            <h2
              id="sejarah-heading"
              className="font-display font-semibold text-[1.75rem] sm:text-4xl lg:text-[46px] text-chalk tracking-[-0.018em] leading-[1.08] sm:leading-[1.04]"
            >
              {history.heading}
            </h2>
            <p className="text-[15px] text-graphite leading-[1.68]">
              {history.subheading}
            </p>
          </div>
        </div>

        {/* Asymmetric Dual Roles & Interactive Inherent 'a' Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 border border-line bg-obsidian-surface rounded-[12px] overflow-hidden flex flex-col divide-y divide-line">
            <div className="flex-1 p-5 sm:p-7 space-y-2.5 flex flex-col justify-center">
              <div className="h-7 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-medium">
                  {language === "en" ? "01 · Everyday" : "01 · Profan"}
                </span>
                <span
                  className="font-balinese text-lg !leading-none text-champagne/85"
                  lang="ban"
                  title="Pasar"
                >
                  ᬧᬲᬃ
                </span>
              </div>
              <h3 className="font-display font-semibold text-lg sm:text-xl text-chalk leading-snug">
                {history.dualRoles.secularTitle}
              </h3>
              <p className="text-sm text-graphite leading-relaxed">
                {history.dualRoles.secularDescription}
              </p>
            </div>
            <div className="flex-1 p-5 sm:p-7 space-y-2.5 flex flex-col justify-center">
              <div className="h-7 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sage-light font-medium">
                  {language === "en" ? "02 · Sacred" : "02 · Sakral"}
                </span>
                <span
                  className="font-balinese text-lg !leading-none text-sage-light/85"
                  lang="ban"
                  title="Mantra"
                >
                  ᬫᬦ᭄ᬢ᭄ᬭ
                </span>
              </div>
              <h3 className="font-display font-semibold text-lg sm:text-xl text-chalk leading-snug">
                {history.dualRoles.sacredTitle}
              </h3>
              <p className="text-sm text-graphite leading-relaxed">
                {history.dualRoles.sacredDescription}
              </p>
            </div>
          </div>

          <InherentVowelDemo
            history={history}
            language={language}
            reduceMotion={Boolean(prefersReducedMotion)}
          />
        </div>
      </div>

      {useStickyRunway ? (
        <DesktopHorizontalRunway history={history} language={language} />
      ) : (
        <MobileHorizontalTrack
          history={history}
          language={language}
          reduceMotion={Boolean(prefersReducedMotion)}
        />
      )}
    </section>
  );
}
