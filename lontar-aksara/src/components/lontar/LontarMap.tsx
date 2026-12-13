import { useCallback, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import { LontarLeaf } from "@/components/lontar/LontarLeaf";
import { PisBolongPendulum } from "@/components/lontar/PisBolongPendulum";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { enContent } from "@/data/en";
import { idContent } from "@/data/id";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const PIS_BOLONG_REST_Y = 56;

export function LontarMap() {
  const { language, content } = useLanguage();
  const { userLevel, completedChapters } = useLearning();
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const assemblyRef = useRef<HTMLDivElement | null>(null);
  const isPisActiveRef = useRef(false);

  // Shared motion values for the Pis Bolong & calm coupled blade glide
  const pisTargetX = useMotionValue(0);
  const pisTargetY = useMotionValue(0);
  const assemblyHeight = useMotionValue(820);

  // Balanced underdamped spring for realistic pendulum sway that settles cleanly
  const pisSpringX = useSpring(pisTargetX, {
    stiffness: 135,
    damping: 11.5,
    mass: 0.95,
  });
  const pisSpringY = useSpring(pisTargetY, {
    stiffness: 135,
    damping: 11.5,
    mass: 0.95,
  });

  // Live center-hole positions of the Lontar blades so the cord behind the blades (z-0)
  // always passes cleanly through every blade's center hole and exits flush at Blade 05's bottom edge
  const leafX0 = useMotionValue(0);
  const leafX1 = useMotionValue(0);
  const leafX2 = useMotionValue(0);
  const leafX3 = useMotionValue(0);
  const leafX4 = useMotionValue(0);
  const leafY4 = useMotionValue(0);
  const leafCenters = [leafX0, leafX1, leafX2, leafX3, leafX4];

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

  // Hidden-behind-blades (z-0) cord path connecting Top Anchor -> exact center hole of Blades 01..05
  const hiddenCordPath = useTransform(
    [leafX0, leafX1, leafX2, leafX3, leafX4, assemblyHeight, leafY4],
    (values: number[]) => {
      const x0 = values[0] ?? 0;
      const x1 = values[1] ?? 0;
      const x2 = values[2] ?? 0;
      const x3 = values[3] ?? 0;
      const x4 = values[4] ?? 0;
      const h = values[5] ?? 820;
      const yOffset4 = values[6] ?? 0;

      const topPadding = 32;
      const bottomPadding = 80;
      const gap = 20;
      const stackH = Math.max(300, h - topPadding - bottomPadding);
      const bladeH = (stackH - gap * 4) / 5;

      const y0 = topPadding + bladeH * 0.5;
      const y1 = y0 + bladeH + gap;
      const y2 = y1 + bladeH + gap;
      const y3 = y2 + bladeH + gap;
      const y4 = y3 + bladeH + gap + yOffset4;
      const bottomExitY = h - bottomPadding + yOffset4;

      return [
        `M 0 14`,
        `L ${x0.toFixed(1)} ${y0.toFixed(1)}`,
        `L ${x1.toFixed(1)} ${y1.toFixed(1)}`,
        `L ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
        `L ${x4.toFixed(1)} ${y4.toFixed(1)}`,
        `L ${x4.toFixed(1)} ${bottomExitY.toFixed(1)}`,
      ].join(" ");
    },
  );

  const handlePisActiveChange = useCallback((active: boolean) => {
    isPisActiveRef.current = active;
  }, []);

  // Gentle sympathetic sway on the Pis Bolong when hovering/dragging an individual Lontar blade
  const handleLeafInfluence = useCallback(
    (dx: number, dy: number) => {
      if (isPisActiveRef.current) return;
      pisTargetX.set(dx);
      pisTargetY.set(dy);
    },
    [pisTargetX, pisTargetY],
  );

  const altBlades = language === "id" ? enContent.blades : idContent.blades;

  return (
    <section
      id="peta-lontar"
      aria-labelledby="peta-lontar-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-dark">
            <span className="font-mono">01–05</span> · {content.ui.nav.lontarMap}
          </p>
          <h2
            id="peta-lontar-heading"
            className="font-display font-semibold text-2xl sm:text-3xl text-ink tracking-[-0.025em]"
          >
            {content.ui.lontarMap.heading}
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            {content.ui.lontarMap.subheading}
          </p>
        </div>

        <p className="text-xs text-ink-muted border border-lontar-border bg-parchment-warm/60 px-3.5 py-2 rounded-[4px] max-w-xs">
          {isDesktop
            ? content.ui.lontarMap.desktopHint
            : content.ui.lontarMap.mobileHint}
        </p>
      </div>

      {/* Hanging Lontar Manuscript Assembly */}
      <div
        ref={assemblyRef}
        className="relative max-w-[980px] mx-auto pt-8 pb-20"
      >
        {/* Top traditional binding anchor */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
        >
          <div className="w-5 h-5 rounded-full border-2 border-[#59534B] bg-parchment flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-ink-deep" />
          </div>
        </div>

        {/* Braided cord behind the blades (z-0), threaded strictly through each blade's exact center hole */}
        <svg
          aria-hidden="true"
          width="1"
          height="1"
          className="overflow-visible pointer-events-none absolute top-0 left-1/2 z-0"
        >
          <motion.path
            d={hiddenCordPath}
            fill="none"
            stroke="rgba(22, 20, 18, 0.2)"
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
            stroke="#C79E5E"
            strokeWidth="1.3"
            strokeDasharray="3 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* 5 Lontar Blades with calm, bounded 2D glide & 3D turn */}
        <div className="relative z-10 flex flex-col gap-5">
          {content.blades.map((blade, index) => {
            const altBlade = altBlades[index];
            const isRecommended = userLevel
              ? blade.recommendedFor.includes(userLevel)
              : false;
            const isCompleted = completedChapters.includes(blade.id);
            const leafCenterX = leafCenters[index] ?? leafX2;

            return (
              <LontarLeaf
                key={blade.id}
                blade={blade}
                altTitle={altBlade ? altBlade.title : blade.title}
                index={index}
                isRecommended={isRecommended}
                isCompleted={isCompleted}
                isDesktop={isDesktop}
                chainX={pisSpringX}
                chainY={pisSpringY}
                leafCenterX={leafCenterX}
                leafCenterY={index === 4 ? leafY4 : undefined}
                onLeafInfluence={handleLeafInfluence}
                onOpen={() => navigate(blade.slug)}
              />
            );
          })}
        </div>

        {/* Interactive Pis Bolong coin pendulum below Blade 05 */}
        <PisBolongPendulum
          targetX={pisTargetX}
          targetY={pisTargetY}
          springX={pisSpringX}
          springY={pisSpringY}
          anchorOffsetX={leafX4}
          anchorOffsetY={leafY4}
          restY={PIS_BOLONG_REST_Y}
          onActiveChange={handlePisActiveChange}
        />
      </div>
    </section>
  );
}
