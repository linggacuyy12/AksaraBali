import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import type { CurriculumContent, HistoryEra, Language } from "@/types/curriculum";

type HistoryContent = CurriculumContent["history"];

const NAVBAR_OFFSET_PX = 64;

interface EraCardProps {
  era: HistoryEra;
  history: HistoryContent;
  totalEras: number;
  variant: "desktop" | "mobile";
}

function EraCard({ era, history, totalEras, variant }: EraCardProps) {
  return (
    <article
      data-era-card
      className={cn(
        "shrink-0 border border-line bg-obsidian-surface rounded-[12px] overflow-hidden grid",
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
          src={era.image}
          alt={era.imageAlt}
          width={640}
          height={480}
          loading="lazy"
          draggable={false}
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
}

function EraControlsBar({
  history,
  activeIndex,
  totalEras,
  onSelectEra,
}: ControlsBarProps) {
  const activeEra = history.eras[activeIndex] ?? history.eras[0];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border border-line bg-obsidian-surface rounded-[10px] overflow-hidden">
      <div
        className="grid grid-cols-5 sm:flex sm:items-stretch w-full sm:w-auto border-b sm:border-b-0 border-line"
        role="tablist"
        aria-label={history.heading}
      >
        {history.eras.map((era, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={era.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectEra(idx)}
              className={cn(
                "min-h-11 px-2 sm:px-4 py-2.5 sm:py-3 text-center sm:text-left border-r last:border-r-0 sm:last:border-r border-line transition-colors cursor-pointer",
                isActive
                  ? "bg-chalk text-obsidian"
                  : "bg-transparent text-graphite hover:text-chalk hover:bg-tint",
              )}
            >
              <span
                className={cn(
                  "block font-mono text-[11px] font-medium tracking-[0.12em]",
                  isActive ? "text-obsidian font-semibold" : "text-champagne",
                )}
              >
                {era.index}
              </span>
              <span className="hidden sm:block font-mono text-[10px] mt-0.5 whitespace-nowrap">
                {era.period}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto sm:ml-auto shrink-0 sm:border-l border-line">
        <span className="px-3.5 py-2 sm:py-0 font-mono text-[11px] text-graphite truncate">
          {activeEra.index} / 0{totalEras}
          <span className="sm:hidden"> · {activeEra.period}</span>
        </span>
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectEra(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label={history.prevEraLabel}
            className="w-11 h-11 sm:h-12 inline-flex items-center justify-center border-l border-line text-chalk hover:bg-tint disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectEra(activeIndex + 1)}
            disabled={activeIndex >= totalEras - 1}
            aria-label={history.nextEraLabel}
            className="w-11 h-11 sm:h-12 inline-flex items-center justify-center border-l border-line text-chalk hover:bg-tint disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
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

  const totalEras = history.eras.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [metrics, setMetrics] = useState({ maxTranslate: 0, runwayHeight: 0 });

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const viewportH = Math.max(540, window.innerHeight - NAVBAR_OFFSET_PX);
      const trackWidth = track.scrollWidth;
      const viewportWidth = viewport.clientWidth;
      const maxTranslate = Math.max(0, trackWidth - viewportWidth);
      const runwayHeight = Math.max(viewportH, maxTranslate + viewportH);

      setMetrics((prev) =>
        prev.maxTranslate === maxTranslate && prev.runwayHeight === runwayHeight
          ? prev
          : { maxTranslate, runwayHeight },
      );
    };

    measure();

    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [totalEras, language]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start 64px", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -metrics.maxTranslate]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.2, 1]);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      const next = Math.min(
        totalEras - 1,
        Math.max(0, Math.round(clamped * (totalEras - 1))),
      );
      setActiveIndex((prev) => (prev === next ? prev : next));
    });
  }, [scrollYProgress, totalEras]);

  const scrollToEraDesktop = (idx: number) => {
    const runway = runwayRef.current;
    if (!runway) return;

    const bounded = Math.max(0, Math.min(totalEras - 1, idx));
    const stickyH = Math.max(540, window.innerHeight - NAVBAR_OFFSET_PX);
    const runwayTop = runway.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET_PX;
    const maxScroll = Math.max(1, runway.offsetHeight - stickyH);
    const ratio = totalEras > 1 ? bounded / (totalEras - 1) : 0;

    window.scrollTo({
      top: runwayTop + ratio * maxScroll,
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={runwayRef}
      className="relative"
      style={metrics.runwayHeight > 0 ? { height: metrics.runwayHeight } : undefined}
    >
      <div className="sticky top-16 min-h-[calc(100svh-64px)] py-4 flex flex-col justify-center overflow-x-clip">
        <div className="max-w-7xl mx-auto nv-safe-x w-full flex flex-col gap-5">
          <EraControlsBar
            history={history}
            activeIndex={activeIndex}
            totalEras={totalEras}
            onSelectEra={scrollToEraDesktop}
          />

          <div ref={viewportRef} className="w-full">
            <motion.div
              ref={trackRef}
              style={{ x: trackX, willChange: "transform" }}
              className="flex gap-6 w-max py-2"
            >
              {history.eras.map((era) => (
                <EraCard
                  key={era.id}
                  era={era}
                  history={history}
                  totalEras={totalEras}
                  variant="desktop"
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
                ? "Scroll down to move through eras"
                : "Gulir ke bawah untuk pindah era"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileHorizontalTrack({ history, language }: RunwayProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startScrollLeft: number }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const totalEras = history.eras.length;

  const updateScrollState = () => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const ratio = Math.max(0, Math.min(1, track.scrollLeft / maxScroll));
    setScrollProgress(ratio * 100);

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

    setActiveIndex(closestIdx);
  };

  const scrollToEra = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(totalEras - 1, idx));
    const cards = track.querySelectorAll<HTMLElement>("[data-era-card]");
    const target = cards[bounded];
    if (!target) return;

    const targetLeft =
      target.getBoundingClientRect().left -
      track.getBoundingClientRect().left +
      track.scrollLeft;

    track.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
    setActiveIndex(bounded);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !trackRef.current) return;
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
    <div className="max-w-7xl mx-auto nv-safe-x pb-14 md:pb-20 space-y-5">
      <EraControlsBar
        history={history}
        activeIndex={activeIndex}
        totalEras={totalEras}
        onSelectEra={scrollToEra}
      />

      <div className="space-y-4">
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 cursor-grab active:cursor-grabbing"
        >
          {history.eras.map((era) => (
            <EraCard
              key={era.id}
              era={era}
              history={history}
              totalEras={totalEras}
              variant="mobile"
            />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
          <div className="relative h-[2px] w-full sm:flex-1 bg-line overflow-hidden">
            <div
              className="h-full bg-champagne transition-[width] duration-150"
              style={{ width: `${Math.max(20, scrollProgress)}%` }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite shrink-0">
            {language === "en"
              ? "Swipe sideways or use arrows"
              : "Geser ke samping atau gunakan panah"}
          </span>
        </div>
      </div>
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-line">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-champagne font-medium">
              {history.eyebrow}
            </p>
            <h2
              id="sejarah-heading"
              className="font-display font-semibold text-[1.75rem] sm:text-4xl lg:text-[46px] text-chalk tracking-[-0.032em] leading-[1.08] sm:leading-[1.04]"
            >
              {history.heading}
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-graphite leading-[1.68]">
            {history.subheading}
          </p>
        </div>

        {/* Dual Roles & Inherent 'a' Intro Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-line bg-obsidian-surface rounded-[10px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-line">
          <div className="p-5 sm:p-7 space-y-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-medium">
              {language === "en" ? "A · Everyday" : "A · Sehari-hari"}
            </span>
            <h3 className="font-display font-semibold text-lg sm:text-xl text-chalk leading-snug">
              {history.dualRoles.secularTitle}
            </h3>
            <p className="text-sm text-graphite leading-relaxed">
              {history.dualRoles.secularDescription}
            </p>
          </div>
          <div className="p-5 sm:p-7 space-y-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sage-light font-medium">
              {language === "en" ? "B · Sacred" : "B · Upacara & Doa"}
            </span>
            <h3 className="font-display font-semibold text-lg sm:text-xl text-chalk leading-snug">
              {history.dualRoles.sacredTitle}
            </h3>
            <p className="text-sm text-graphite leading-relaxed">
              {history.dualRoles.sacredDescription}
            </p>
          </div>
          <div className="p-5 sm:p-7 space-y-2.5 bg-obsidian-elevated">
            <span
              className="font-balinese text-2xl text-champagne leading-none block"
              lang="ban"
            >
              ᬳ ᬦ ᬘ
            </span>
            <h3 className="font-display font-semibold text-lg sm:text-xl text-chalk leading-snug">
              {history.inherentVowelTitle}
            </h3>
            <p className="text-sm text-graphite leading-relaxed">
              {history.inherentVowelNote}
            </p>
          </div>
        </div>
      </div>

      {useStickyRunway ? (
        <DesktopHorizontalRunway history={history} language={language} />
      ) : (
        <MobileHorizontalTrack history={history} language={language} />
      )}
    </section>
  );
}
