import {
  memo,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { QuizScoreRecord } from "@/context/LearningContext";
import { cn } from "@/lib/utils";
import type { LontarBladeMeta } from "@/types/curriculum";

interface LontarLeafProps {
  blade: LontarBladeMeta;
  index: number;
  isRecommended: boolean;
  isCompleted: boolean;
  quizScore?: QuizScoreRecord;
  isDesktop: boolean;
  lowPower: boolean;
  chainX: MotionValue<number>;
  chainY: MotionValue<number>;
  leafCenterX: MotionValue<number>;
  leafCenterY?: MotionValue<number>;
  onLeafInfluence?: (dx: number, dy: number) => void;
  onOpen: () => void;
}

const CHAIN_WEIGHTS = [0.12, 0.24, 0.38, 0.56];
const MAX_CHAIN_WEIGHT = CHAIN_WEIGHTS[CHAIN_WEIGHTS.length - 1];

const PASIHAN_LINES_STYLE = {
  backgroundImage:
    "linear-gradient(180deg, transparent 19%, rgba(110,78,43,0.2) 19.6%, transparent 20.4%, transparent 39%, rgba(110,78,43,0.2) 39.6%, transparent 40.4%, transparent 60%, rgba(110,78,43,0.2) 60.6%, transparent 61.4%, transparent 80%, rgba(110,78,43,0.2) 80.6%, transparent 81.4%)",
} as const;

function softClamp(value: number, limit: number): number {
  if (limit <= 0) return 0;
  return limit * Math.tanh(value / (limit * 1.15));
}

function LontarLeafBody({
  blade,
  isRecommended,
  isCompleted,
  quizScore,
  isExamBlade,
}: {
  blade: LontarBladeMeta;
  isRecommended: boolean;
  isCompleted: boolean;
  quizScore?: QuizScoreRecord;
  isExamBlade: boolean;
}) {
  const { language, content } = useLanguage();

  return (
    <>
      {/* 4 horizontal garis pasihan (#6E4E2B) in a single lightweight CSS layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={PASIHAN_LINES_STYLE}
      />

      {/* Left binding hole */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 left-3 sm:left-[4.5%] md:left-[5%] w-2.5 h-2.5 rounded-full bg-ink-deep/85 ring-1 ring-[#6E4E2B] pointer-events-none"
      />

      {/* Center binding hole with braided cord (desktop split layout) */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full bg-[#3A2B1C] ring-1 ring-[#6E4E2B] hidden md:flex items-center justify-center pointer-events-none"
      >
        <span
          className="relative w-[4px] h-[14px] rounded-full flex items-center justify-center"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #5E462C 0 2.5px, #8A6338 2.5px 4px, #DEC08A 4px 5.5px)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#DEC08A]/75 ring-1 ring-[#5E462C]" />
        </span>
      </span>

      {/* Right binding hole */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-[4.5%] md:right-[5%] w-2.5 h-2.5 rounded-full bg-ink-deep/85 ring-1 ring-[#6E4E2B] pointer-events-none"
      />

      {/* Content split left/right around center cord hole */}
      <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-12 items-center px-9 sm:px-[8.5%] py-3.5 md:py-3 gap-2.5 md:gap-4">
        <div className="md:col-span-5 flex flex-col justify-center pr-0 md:pr-6 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-ink-deep">
              {blade.number}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 bg-forest text-parchment rounded-[2px]">
                <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                <span>
                  {content.ui.lontarMap.statusCompleted}
                  {quizScore ? ` · ${quizScore.score}/${quizScore.total}` : ""}
                </span>
              </span>
            )}
            {isRecommended && (
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 bg-ink-deep text-gold-light rounded-[2px]">
                {content.ui.lontarMap.recommendedTag}
              </span>
            )}
            {isExamBlade && !isCompleted && (
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 border border-[#6E4E2B] text-ink-deep rounded-[2px]">
                {language === "en" ? "Exam" : "Ujian"}
              </span>
            )}
          </div>
          <h3 className="font-display text-[1.15rem] sm:text-xl lg:text-[26px] font-semibold text-ink-deep leading-snug">
            {blade.title}
          </h3>
        </div>

        <div className="hidden md:block md:col-span-2" aria-hidden="true" />

        <div className="md:col-span-5 flex items-center justify-between md:justify-end gap-3 pl-0 md:pl-6">
          <div className="w-full md:w-auto flex flex-wrap items-center justify-between md:flex-col md:items-end gap-2 md:gap-1.5 pt-1.5 md:pt-0 border-t border-[#6E4E2B]/20 md:border-t-0">
            <span className="font-balinese text-lg sm:text-xl text-ink-deep leading-none" lang="ban">
              {blade.accentGlyphs}
            </span>
            <div className="flex items-center gap-3 text-xs text-ink-deep">
              <span className="font-mono text-[11px]">
                ~{blade.estimatedMinutes} {content.ui.lontarMap.minutesUnit}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] border-b border-[#6E4E2B] pb-0.5">
                {content.ui.lontarMap.openBladeAction}
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function MobileLontarLeaf({
  blade,
  index,
  isRecommended,
  isCompleted,
  quizScore,
  chainX,
  chainY,
  leafCenterX,
  leafCenterY,
  onOpen,
}: Omit<LontarLeafProps, "isDesktop" | "lowPower" | "onLeafInfluence">) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isExamBlade = blade.id === 4;
  const baseTilt = index % 2 === 1 ? -0.5 : 0.45;
  const weight = CHAIN_WEIGHTS[index] ?? 0.24;
  const normalizedWeight = weight / MAX_CHAIN_WEIGHT;

  // Pure 2D GPU-composited transforms derived directly from the shared pendulum spring.
  // Zero per-blade springs, zero scroll listeners, zero idle animation frames, zero 3D matrices.
  const totalX = useTransform(chainX, (v) => (shouldReduceMotion ? 0 : v * weight));
  const totalY = useTransform(chainY, (v) =>
    shouldReduceMotion ? 0 : v * (weight * 0.6),
  );
  const rotate = useTransform(chainX, (v) =>
    shouldReduceMotion ? 0 : baseTilt - (v / 110) * 4 * normalizedWeight,
  );

  useEffect(() => {
    leafCenterX.set(totalX.get());
    return totalX.on("change", (latest) => {
      leafCenterX.set(latest);
    });
  }, [leafCenterX, totalX]);

  useEffect(() => {
    if (!leafCenterY) return;
    leafCenterY.set(totalY.get());
    return totalY.on("change", (latest) => {
      leafCenterY.set(latest);
    });
  }, [leafCenterY, totalY]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <motion.div
      role="link"
      tabIndex={0}
      aria-label={`${blade.number} · ${blade.title}`}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
      whileTap={!shouldReduceMotion ? { scale: 0.992 } : undefined}
      style={{
        x: totalX,
        y: totalY,
        rotate,
        transformOrigin: "50% 50%",
        background: isExamBlade
          ? "linear-gradient(180deg, #E2C27E 0%, #B89143 100%)"
          : "linear-gradient(180deg, #DEC08A 0%, #C79E5E 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255, 250, 236, 0.5), 0 10px 20px -10px rgba(0, 0, 0, 0.62)",
      }}
      className={cn(
        "group relative w-full min-h-[126px] md:h-[132px] rounded-[24px] border overflow-hidden select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne",
        isExamBlade ? "border-[#A88138]" : "border-[#8A6338]",
        isRecommended && "ring-2 ring-champagne ring-offset-2 ring-offset-obsidian",
      )}
    >
      <LontarLeafBody
        blade={blade}
        isRecommended={isRecommended}
        isCompleted={isCompleted}
        quizScore={quizScore}
        isExamBlade={isExamBlade}
      />
    </motion.div>
  );
}

function DesktopLontarLeaf({
  blade,
  index,
  isRecommended,
  isCompleted,
  quizScore,
  lowPower,
  chainX,
  chainY,
  leafCenterX,
  leafCenterY,
  onLeafInfluence,
  onOpen,
}: Omit<LontarLeafProps, "isDesktop">) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const leafRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(leafRef, { margin: "120px 0px" });
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const isExamBlade = blade.id === 4;
  const baseTilt = index % 2 === 1 ? -0.5 : 0.45;
  const weight = CHAIN_WEIGHTS[index] ?? 0.24;
  const normalizedWeight = weight / MAX_CHAIN_WEIGHT;

  const ambientX = useMotionValue(0);
  const ambientRotateZ = useMotionValue(0);
  const ambientRotateY = useMotionValue(0);

  useAnimationFrame((time) => {
    if (shouldReduceMotion || !isInView || lowPower) return;
    const t = time / 1000;
    const phase = index * 0.9;
    const primary = Math.sin(t * 1.15 + phase);
    const secondary = Math.sin(t * 0.72 + phase * 1.4) * 0.45;
    const wave = (primary + secondary) / 1.45;
    const dampFactor = isDragging ? 0.25 : 1;

    ambientX.set(wave * (1.5 + index * 0.7) * dampFactor);
    ambientRotateZ.set(
      (Math.sin(t * 1.05 + phase + 0.35) * 0.7 +
        Math.sin(t * 0.65 + phase) * 0.25) *
        (0.45 + index * 0.16) *
        dampFactor,
    );
    ambientRotateY.set(
      Math.sin(t * 0.9 + phase + 0.6) * (0.8 + index * 0.3) * dampFactor,
    );
  });

  // Only 3 springs per desktop blade (down from 10); rotations & sheen derive linearly.
  const localX = useMotionValue(0);
  const localY = useMotionValue(0);
  const sheenOpacity = useMotionValue(0);
  const localSpring = { stiffness: 145, damping: 12.5, mass: 0.95 };
  const smoothLocalX = useSpring(localX, localSpring);
  const smoothLocalY = useSpring(localY, localSpring);
  const smoothSheenOpacity = useSpring(sheenOpacity, {
    stiffness: 210,
    damping: 28,
  });

  const sheenX = useTransform(smoothLocalX, [-68, 68], [0, 100]);
  const sheenY = useTransform(smoothLocalY, [-28, 28], [0, 100]);
  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${sheenX}% ${sheenY}%, rgba(255, 249, 232, 0.2), transparent 72%)`;

  const totalX = useTransform(
    [chainX, smoothLocalX, ambientX],
    (values: number[]) =>
      (values[0] ?? 0) * weight + (values[1] ?? 0) + (values[2] ?? 0),
  );
  const totalY = useTransform(
    [chainY, smoothLocalY],
    (values: number[]) => (values[0] ?? 0) * (weight * 0.6) + (values[1] ?? 0),
  );

  useEffect(() => {
    leafCenterX.set(shouldReduceMotion ? 0 : totalX.get());
    return totalX.on("change", (latest) => {
      leafCenterX.set(shouldReduceMotion ? 0 : latest);
    });
  }, [leafCenterX, shouldReduceMotion, totalX]);

  useEffect(() => {
    if (!leafCenterY) return;
    leafCenterY.set(shouldReduceMotion ? 0 : totalY.get());
    return totalY.on("change", (latest) => {
      leafCenterY.set(shouldReduceMotion ? 0 : latest);
    });
  }, [leafCenterY, shouldReduceMotion, totalY]);

  const desktopRotateZ = useTransform(
    [chainX, smoothLocalX, smoothLocalY, ambientRotateZ],
    (values: number[]) => {
      const cx = values[0] ?? 0;
      const lx = values[1] ?? 0;
      const ly = values[2] ?? 0;
      const az = values[3] ?? 0;
      return (
        baseTilt -
        (cx / 110) * 4 * normalizedWeight +
        (lx / 68) * 5 +
        ((lx * ly) / (68 * 28)) * 2 +
        az
      );
    },
  );
  const desktopRotateY = useTransform(
    [chainX, smoothLocalX, ambientRotateY],
    (values: number[]) =>
      ((values[0] ?? 0) / 110) * 8 * normalizedWeight +
      ((values[1] ?? 0) / 68) * 13 +
      (values[2] ?? 0),
  );
  const desktopRotateX = useTransform(
    [chainY, smoothLocalY],
    (values: number[]) =>
      -((values[0] ?? 0) / 90) * 5 * normalizedWeight -
      ((values[1] ?? 0) / 28) * 8.5,
  );

  useEffect(() => {
    if (!isDragging || shouldReduceMotion) return;

    const handleWindowPointerMove = (event: PointerEvent) => {
      const start = dragStartRef.current;
      if (!start) return;
      const rawDx = event.clientX - start.x;
      const rawDy = event.clientY - start.y;
      if (Math.hypot(rawDx, rawDy) > 7) didDragRef.current = true;

      const dx = softClamp(rawDx, 68);
      const dy = softClamp(rawDy, 28);
      localX.set(dx);
      localY.set(dy);
      onLeafInfluence?.(dx * 0.6, dy * 0.45);
    };

    const handleWindowPointerUp = () => {
      dragStartRef.current = null;
      localX.set(0);
      localY.set(0);
      onLeafInfluence?.(0, 0);
      setIsDragging(false);
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    };

    window.addEventListener("pointermove", handleWindowPointerMove, {
      passive: true,
    });
    window.addEventListener("pointerup", handleWindowPointerUp);
    window.addEventListener("pointercancel", handleWindowPointerUp);
    window.addEventListener("blur", handleWindowPointerUp);
    return () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
      window.removeEventListener("blur", handleWindowPointerUp);
    };
  }, [isDragging, localX, localY, onLeafInfluence, shouldReduceMotion]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    didDragRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isDragging || event.pointerType !== "mouse") return;
    const el = leafRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = Math.max(
      -1,
      Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)),
    );
    const relY = Math.max(
      -1,
      Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)),
    );

    localX.set(relX * 20);
    localY.set(relY * 9);
    sheenOpacity.set(1);
    onLeafInfluence?.(relX * 18 * (0.5 + weight), relY * 7);
  };

  const handlePointerLeave = () => {
    if (isDragging) return;
    localX.set(0);
    localY.set(0);
    sheenOpacity.set(0);
    onLeafInfluence?.(0, 0);
  };

  const handleClick = () => {
    if (didDragRef.current) return;
    onOpen();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <motion.div
      ref={leafRef}
      role="link"
      tabIndex={0}
      aria-label={`${blade.number} · ${blade.title}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={!shouldReduceMotion ? { scale: 0.992 } : undefined}
      style={{
        x: shouldReduceMotion ? 0 : totalX,
        y: shouldReduceMotion ? 0 : totalY,
        rotate: shouldReduceMotion ? 0 : desktopRotateZ,
        rotateY: shouldReduceMotion ? 0 : desktopRotateY,
        rotateX: shouldReduceMotion ? 0 : desktopRotateX,
        transformOrigin: "50% 50%",
        transformPerspective: 1200,
        background: isExamBlade
          ? "linear-gradient(180deg, #E2C27E 0%, #B89143 100%)"
          : "linear-gradient(180deg, #DEC08A 0%, #C79E5E 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255, 250, 236, 0.55), inset 0 -2px 5px rgba(110, 78, 43, 0.25), 0 18px 34px -14px rgba(0, 0, 0, 0.72)",
      }}
      className={cn(
        "group relative w-full min-h-[126px] md:h-[132px] rounded-[24px] border overflow-hidden select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne",
        isExamBlade ? "border-[#A88138]" : "border-[#8A6338]",
        !shouldReduceMotion && isDragging && "cursor-grabbing z-30 will-change-transform",
        isRecommended && "ring-2 ring-champagne ring-offset-2 ring-offset-obsidian",
      )}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: smoothSheenOpacity, background: sheenBackground }}
        />
      )}
      <LontarLeafBody
        blade={blade}
        isRecommended={isRecommended}
        isCompleted={isCompleted}
        quizScore={quizScore}
        isExamBlade={isExamBlade}
      />
    </motion.div>
  );
}

export const LontarLeaf = memo(function LontarLeaf({
  isDesktop,
  ...rest
}: LontarLeafProps) {
  if (!isDesktop) {
    return (
      <MobileLontarLeaf
        blade={rest.blade}
        index={rest.index}
        isRecommended={rest.isRecommended}
        isCompleted={rest.isCompleted}
        quizScore={rest.quizScore}
        chainX={rest.chainX}
        chainY={rest.chainY}
        leafCenterX={rest.leafCenterX}
        leafCenterY={rest.leafCenterY}
        onOpen={rest.onOpen}
      />
    );
  }
  return <DesktopLontarLeaf {...rest} />;
});
