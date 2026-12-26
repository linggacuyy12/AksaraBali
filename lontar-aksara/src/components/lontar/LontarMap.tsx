import { useCallback, useEffect, useMemo, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import { LontarLeaf } from "@/components/lontar/LontarLeaf";
import { PisBolongPendulum } from "@/components/lontar/PisBolongPendulum";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { readDeviceCapability } from "@/lib/devicePerformance";

const PIS_BOLONG_REST_Y = 56;

export function LontarMap() {
  const { content } = useLanguage();
  const { selectedLevel, completedChapters, quizScores } = useLearning();
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const shouldReduceMotion = Boolean(useReducedMotion());
  const lowPower = useMemo(
    () => readDeviceCapability(shouldReduceMotion),
    [shouldReduceMotion],
  );

  const assemblyRef = useRef<HTMLDivElement | null>(null);
  const isPisActiveRef = useRef(false);

  const pisTargetX = useMotionValue(0);
  const pisTargetY = useMotionValue(0);
  const assemblyHeight = useMotionValue(680);

  const pisSpringX = useSpring(pisTargetX, { stiffness: 135, damping: 11.5, mass: 0.95 });
  const pisSpringY = useSpring(pisTargetY, { stiffness: 135, damping: 11.5, mass: 0.95 });

  // Live center-hole positions of the 4 Lontar Blades (01..04)
  const leafX0 = useMotionValue(0);
  const leafX1 = useMotionValue(0);
  const leafX2 = useMotionValue(0);
  const leafX3 = useMotionValue(0);
  const leafY3 = useMotionValue(0);
  const leafCenters = [leafX0, leafX1, leafX2, leafX3];

  useEffect(() => {
    const el = assemblyRef.current;
    if (!el) return;
    const updateHeight = () => {
      assemblyHeight.set(el.offsetHeight);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [assemblyHeight]);

  // Cord path behind the 4 blades (z-0), exiting flush at Blade 04's bottom edge
  const hiddenCordPath = useTransform(
    [leafX0, leafX1, leafX2, leafX3, assemblyHeight, leafY3],
    (values: number[]) => {
      const x0 = values[0] ?? 0;
      const x1 = values[1] ?? 0;
      const x2 = values[2] ?? 0;
      const x3 = values[3] ?? 0;
      const h = values[4] ?? 680;
      const yOffset3 = values[5] ?? 0;

      const topPadding = 32;
      const bottomPadding = 80;
      const gap = 20;
      const stackH = Math.max(260, h - topPadding - bottomPadding);
      const bladeH = (stackH - gap * 3) / 4;

      const y0 = topPadding + bladeH * 0.5;
      const y1 = y0 + bladeH + gap;
      const y2 = y1 + bladeH + gap;
      const y3 = y2 + bladeH + gap + yOffset3;
      const bottomExitY = h - bottomPadding + yOffset3;

      return [
        `M 0 14`,
        `L ${x0.toFixed(1)} ${y0.toFixed(1)}`,
        `L ${x1.toFixed(1)} ${y1.toFixed(1)}`,
        `L ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
        `L ${x3.toFixed(1)} ${bottomExitY.toFixed(1)}`,
      ].join(" ");
    },
  );

  const handlePisActiveChange = useCallback((active: boolean) => {
    isPisActiveRef.current = active;
  }, []);

  const handleLeafInfluence = useCallback(
    (dx: number, dy: number) => {
      if (isPisActiveRef.current) return;
      pisTargetX.set(dx);
      pisTargetY.set(dy);
    },
    [pisTargetX, pisTargetY],
  );

  return (
    <section
      id="peta-lontar"
      aria-labelledby="peta-lontar-heading"
      className="nv-flow-lontar nv-cv-auto text-chalk scroll-mt-[var(--nv-nav-h)]"
    >
      <div className="max-w-7xl mx-auto nv-safe-x py-12 md:py-24 [@media(orientation:landscape)_and_(max-height:520px)]:py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10 pb-6 border-b border-line">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-champagne">
              04 · {content.ui.nav.lontarMap}
            </p>
            <h2
              id="peta-lontar-heading"
              className="font-display font-semibold text-[1.75rem] sm:text-5xl text-chalk tracking-[-0.018em] leading-[1.08]"
            >
              {content.ui.lontarMap.heading}
            </h2>
            <p className="text-sm text-graphite leading-relaxed">
              {content.ui.lontarMap.subheading}
            </p>
          </div>

          <p className="text-xs text-graphite max-w-full md:max-w-[280px] md:text-right leading-relaxed border-l md:border-l-0 md:border-r border-line pl-3 md:pl-0 md:pr-3">
            {isDesktop
              ? content.ui.lontarMap.desktopHint
              : content.ui.lontarMap.mobileHint}
          </p>
        </div>

        {/* Hanging 4-Blade Lontar Manuscript Assembly */}
        <div
          ref={assemblyRef}
          className="relative max-w-[1040px] mx-auto pt-8 pb-20 isolate"
        >
          {/* Subtle museum spotlight behind hanging golden palm-leaf manuscripts */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-10 bottom-10 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 68% 48% at 50% 45%, rgba(230, 194, 122, 0.08), transparent 72%)",
            }}
          />

          {/* Top traditional binding anchor */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
          >
            <div className="w-5 h-5 rounded-full border-2 border-[#A88138] bg-obsidian flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
            </div>
          </div>

          {/* Braided cord behind the blades (z-0) */}
          <svg
            aria-hidden="true"
            width="1"
            height="1"
            className="overflow-visible pointer-events-none absolute top-0 left-1/2 z-0"
          >
            <motion.path
              d={hiddenCordPath}
              fill="none"
              stroke="rgba(0, 0, 0, 0.48)"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(1.2, 1.8)"
            />
            <motion.path
              d={hiddenCordPath}
              fill="none"
              stroke="#5E462C"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d={hiddenCordPath}
              fill="none"
              stroke="#E6C27A"
              strokeWidth="1.3"
              strokeDasharray="3 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

        {/* 4 Lontar Blades (01–03 Core + 04 Ujian Lontar) */}
        <div className="relative z-10 flex flex-col gap-5">
          {content.blades.map((blade, index) => {
            const isRecommended = selectedLevel
              ? blade.recommendedFor.includes(selectedLevel)
              : false;
            const isCompleted = completedChapters.includes(blade.id);
            const leafCenterX = leafCenters[index] ?? leafX1;

            return (
              <LontarLeaf
                key={blade.id}
                blade={blade}
                index={index}
                isRecommended={isRecommended}
                isCompleted={isCompleted}
                quizScore={quizScores[blade.id]}
                isDesktop={isDesktop}
                lowPower={lowPower}
                chainX={pisSpringX}
                chainY={pisSpringY}
                leafCenterX={leafCenterX}
                leafCenterY={index === 3 ? leafY3 : undefined}
                onLeafInfluence={handleLeafInfluence}
                onOpen={() => navigate(blade.slug, { state: { transitionDir: 1 } })}
              />
            );
          })}
        </div>

        {/* Interactive Pis Bolong coin pendulum below Blade 04 */}
        <PisBolongPendulum
          targetX={pisTargetX}
          targetY={pisTargetY}
          springX={pisSpringX}
          springY={pisSpringY}
          anchorOffsetX={leafX3}
          anchorOffsetY={leafY3}
          restY={PIS_BOLONG_REST_Y}
          lowPower={lowPower}
          onActiveChange={handlePisActiveChange}
        />
        </div>
      </div>
    </section>
  );
}
