import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type { ChapterId, LontarBladeMeta } from "@/types/curriculum";

interface LontarLeafProps {
  blade: LontarBladeMeta;
  altTitle: string;
  index: number;
  isRecommended: boolean;
  isCompleted: boolean;
  isDesktop: boolean;
  chainX: MotionValue<number>;
  chainY: MotionValue<number>;
  leafCenterX: MotionValue<number>;
  leafCenterY?: MotionValue<number>;
  onLeafInfluence?: (dx: number, dy: number) => void;
  onOpen: () => void;
}

const BLADE_BALINESE_ACCENTS: Record<ChapterId, string> = {
  1: "᭑",
  2: "ᬳᬦᬘᬭᬓ",
  3: "ᬓᬶ ᬓᬸ ᬓᬾ ᬓᭀ ᬓᭂ",
  4: "ᬓᬂ ᬓᬃ ᬓᬄ ᬓ᭄",
  5: "᭞ ᭟",
};

// Progressive coupled weights from Blade 01 (top) to Blade 05 (bottom)
const CHAIN_WEIGHTS = [0.1, 0.19, 0.3, 0.42, 0.56];
const MAX_CHAIN_WEIGHT = CHAIN_WEIGHTS[CHAIN_WEIGHTS.length - 1];

function softClamp(value: number, limit: number): number {
  if (limit <= 0) return 0;
  return limit * Math.tanh(value / (limit * 1.15));
}

export function LontarLeaf({
  blade,
  altTitle,
  index,
  isRecommended,
  isCompleted,
  isDesktop,
  chainX,
  chainY,
  leafCenterX,
  leafCenterY,
  onLeafInfluence,
  onOpen,
}: LontarLeafProps) {
  const { content } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const leafRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const baseTilt = index % 2 === 1 ? -0.55 : 0.5;
  const weight = CHAIN_WEIGHTS[index] ?? 0.2;

  // Natural, lightly underdamped springs so blades sway and settle realistically without excessive bounce
  const chainSpring = {
    stiffness: 125 + index * 10,
    damping: 12,
    mass: 1,
  };
  const smoothChainX = useSpring(chainX, chainSpring);
  const smoothChainY = useSpring(chainY, chainSpring);

  // Subtle ambient hanging-breeze sway (cascading gently from Blade 01 to Blade 05)
  const ambientX = useMotionValue(0);
  const ambientRotateZ = useMotionValue(0);
  const ambientRotateY = useMotionValue(0);

  useAnimationFrame((time) => {
    if (shouldReduceMotion) return;
    const t = time / 1000;
    const phase = index * 0.85;
    const primary = Math.sin(t * 1.15 + phase);
    const secondary = Math.sin(t * 0.72 + phase * 1.4) * 0.45;
    const wave = (primary + secondary) / 1.45;
    const dampFactor = isDragging ? 0.25 : 1;

    ambientX.set(wave * (1.6 + index * 0.7) * dampFactor);
    ambientRotateZ.set(
      (Math.sin(t * 1.05 + phase + 0.35) * 0.75 +
        Math.sin(t * 0.65 + phase) * 0.25) *
        (0.5 + index * 0.16) *
        dampFactor,
    );
    ambientRotateY.set(
      Math.sin(t * 0.9 + phase + 0.6) * (0.9 + index * 0.3) * dampFactor,
    );
  });

  // Local 2D cursor glide (left, right, diagonal) + gentle 3D turn (balik kanan / balik kiri)
  const localX = useMotionValue(0);
  const localY = useMotionValue(0);
  const localRotateZ = useMotionValue(0);
  const localRotateY = useMotionValue(0);
  const localRotateX = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const localSpring = { stiffness: 145, damping: 12.5, mass: 0.95 };
  const sheenSpring = { stiffness: 190, damping: 24, mass: 0.8 };
  const smoothLocalX = useSpring(localX, localSpring);
  const smoothLocalY = useSpring(localY, localSpring);
  const smoothLocalRotateZ = useSpring(localRotateZ, localSpring);
  const smoothLocalRotateY = useSpring(localRotateY, localSpring);
  const smoothLocalRotateX = useSpring(localRotateX, localSpring);
  const smoothSheenX = useSpring(sheenX, sheenSpring);
  const smoothSheenY = useSpring(sheenY, sheenSpring);
  const smoothSheenOpacity = useSpring(sheenOpacity, {
    stiffness: 210,
    damping: 28,
  });

  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${smoothSheenX}% ${smoothSheenY}%, rgba(255, 249, 232, 0.18), transparent 72%)`;

  // Combined bounded 2D translation (left, right, serong kanan, serong kiri) + subtle ambient sway
  const totalX = useTransform(
    [smoothChainX, smoothLocalX, ambientX],
    (values: number[]) =>
      (values[0] ?? 0) * weight + (values[1] ?? 0) + (values[2] ?? 0),
  );
  const totalY = useTransform(
    [smoothChainY, smoothLocalY],
    (values: number[]) => (values[0] ?? 0) * (weight * 0.6) + (values[1] ?? 0),
  );

  // Sync this blade's exact live horizontal center to LontarMap so the hidden cord behind the blades stays locked to the center hole
  useEffect(() => {
    leafCenterX.set(shouldReduceMotion ? 0 : totalX.get());
    const unsubscribe = totalX.on("change", (latest) => {
      leafCenterX.set(shouldReduceMotion ? 0 : latest);
    });
    return unsubscribe;
  }, [leafCenterX, shouldReduceMotion, totalX]);

  // Sync optional live vertical offset (used by Blade 05 to keep the lower Pis Bolong cord attached flush)
  useEffect(() => {
    if (!leafCenterY) return;
    leafCenterY.set(shouldReduceMotion ? 0 : totalY.get());
    const unsubscribe = totalY.on("change", (latest) => {
      leafCenterY.set(shouldReduceMotion ? 0 : latest);
    });
    return unsubscribe;
  }, [leafCenterY, shouldReduceMotion, totalY]);

  // Coupled & local rotations (balik kanan, balik kiri, serong)
  const normalizedWeight = weight / MAX_CHAIN_WEIGHT;
  const chainRotateZ = useTransform(
    smoothChainX,
    [-110, 110],
    [4.2 * normalizedWeight, -4.2 * normalizedWeight],
  );
  const chainRotateY = useTransform(
    smoothChainX,
    [-110, 110],
    [-8.5 * normalizedWeight, 8.5 * normalizedWeight],
  );
  const chainRotateX = useTransform(
    smoothChainY,
    [-90, 90],
    [5.5 * normalizedWeight, -5.5 * normalizedWeight],
  );

  // Mobile gentle scroll-linked tilt
  const { scrollYProgress } = useScroll({
    target: leafRef,
    offset: ["start end", "end start"],
  });
  const scrollTilt = useTransform(scrollYProgress, [0, 1], [-2.0, 2.0]);

  const desktopRotateZ = useTransform(
    [chainRotateZ, smoothLocalRotateZ, ambientRotateZ],
    (values: number[]) =>
      baseTilt + (values[0] ?? 0) + (values[1] ?? 0) + (values[2] ?? 0),
  );
  const mobileRotateZ = useTransform(
    [scrollTilt, chainRotateZ, ambientRotateZ],
    (values: number[]) =>
      baseTilt + (values[0] ?? 0) + (values[1] ?? 0) + (values[2] ?? 0),
  );
  const desktopRotateY = useTransform(
    [chainRotateY, smoothLocalRotateY, ambientRotateY],
    (values: number[]) => (values[0] ?? 0) + (values[1] ?? 0) + (values[2] ?? 0),
  );
  const desktopRotateX = useTransform(
    [chainRotateX, smoothLocalRotateX],
    (values: number[]) => (values[0] ?? 0) + (values[1] ?? 0),
  );

  // Bounded 2D free drag (left, right, serong kanan, serong kiri) on desktop
  useEffect(() => {
    if (!isDragging || !isDesktop || shouldReduceMotion) return;

    const handleWindowPointerMove = (event: PointerEvent) => {
      const start = dragStartRef.current;
      if (!start) return;

      const rawDx = event.clientX - start.x;
      const rawDy = event.clientY - start.y;

      if (Math.hypot(rawDx, rawDy) > 7) {
        didDragRef.current = true;
      }

      const dx = softClamp(rawDx, 68);
      const dy = softClamp(rawDy, 28);

      localX.set(dx);
      localY.set(dy);
      // Natural diagonal bank & 3D turn following the pull direction
      localRotateZ.set((dx / 68) * 5.2 + ((dx * dy) / (68 * 28)) * 2.2);
      localRotateY.set((dx / 68) * 13.5);
      localRotateX.set(-(dy / 28) * 9);
      onLeafInfluence?.(dx * 0.6, dy * 0.45);
    };

    const handleWindowPointerUp = () => {
      dragStartRef.current = null;
      localX.set(0);
      localY.set(0);
      localRotateZ.set(0);
      localRotateY.set(0);
      localRotateX.set(0);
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

    return () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
    };
  }, [
    isDesktop,
    isDragging,
    localRotateX,
    localRotateY,
    localRotateZ,
    localX,
    localY,
    onLeafInfluence,
    shouldReduceMotion,
  ]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDesktop || shouldReduceMotion || event.pointerType !== "mouse") {
      return;
    }
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    didDragRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      !isDesktop ||
      shouldReduceMotion ||
      isDragging ||
      event.pointerType !== "mouse"
    ) {
      return;
    }
    const el = leafRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = Math.max(
      -1,
      Math.min(
        1,
        (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2),
      ),
    );
    const relY = Math.max(
      -1,
      Math.min(
        1,
        (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2),
      ),
    );

    // Natural, responsive hover sway: glide left/right, serong, and gentle 3D turn
    localX.set(relX * 22);
    localY.set(relY * 10);
    localRotateZ.set(relX * 3.4 + relX * relY * 1.5);
    localRotateY.set(relX * 11.5);
    localRotateX.set(-relY * 7.2);
    sheenX.set((relX * 0.5 + 0.5) * 100);
    sheenY.set((relY * 0.5 + 0.5) * 100);
    sheenOpacity.set(1);
    onLeafInfluence?.(relX * 18 * (0.5 + weight), relY * 7);
  };

  const handlePointerLeave = () => {
    if (isDragging) return;
    localX.set(0);
    localY.set(0);
    localRotateZ.set(0);
    localRotateY.set(0);
    localRotateX.set(0);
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

  const accentGlyphs = BLADE_BALINESE_ACCENTS[blade.id];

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
        rotate: shouldReduceMotion
          ? 0
          : isDesktop
            ? desktopRotateZ
            : mobileRotateZ,
        rotateY: isDesktop && !shouldReduceMotion ? desktopRotateY : 0,
        rotateX: isDesktop && !shouldReduceMotion ? desktopRotateX : 0,
        transformOrigin: "50% 50%",
        transformPerspective: 1200,
        background: "linear-gradient(180deg, #DEC08A 0%, #C79E5E 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255, 248, 232, 0.45), inset 0 -2px 6px rgba(138, 99, 56, 0.35), 0 10px 18px -8px rgba(22, 20, 18, 0.42)",
      }}
      className={cn(
        "relative w-full min-h-[148px] md:h-[132px] rounded-[28px] border border-[#8A6338] overflow-hidden select-none cursor-pointer will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-ink",
        isDesktop && !shouldReduceMotion && isDragging && "cursor-grabbing z-30",
        isRecommended &&
          "ring-2 ring-ink-deep ring-offset-2 ring-offset-parchment",
      )}
    >
      {/* Subtle natural parchment light sheen */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: smoothSheenOpacity,
            background: sheenBackground,
          }}
        />
      )}

      {/* Palm leaf horizontal fiber texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-65"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(138, 99, 56, 0.08) 0 1px, transparent 1px 3px)",
        }}
      />

      {/* Subtle SVG noise grain overlay */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]"
      >
        <filter id={`lontar-grain-${blade.id}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter={`url(#lontar-grain-${blade.id})`}
        />
      </svg>

      {/* 4 horizontal garis pasihan SVG guidelines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 132"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <line
          x1="18"
          y1="26"
          x2="982"
          y2="26"
          stroke="#8A6338"
          strokeOpacity="0.35"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="14"
          y1="52"
          x2="986"
          y2="52"
          stroke="#8A6338"
          strokeOpacity="0.35"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="14"
          y1="80"
          x2="986"
          y2="80"
          stroke="#8A6338"
          strokeOpacity="0.35"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="18"
          y1="106"
          x2="982"
          y2="106"
          stroke="#8A6338"
          strokeOpacity="0.35"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Left binding hole */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 left-[4%] md:left-[5%] w-2.5 h-2.5 rounded-full bg-ink-deep/85 ring-1 ring-[#8A6338] shadow-inner pointer-events-none"
      />

      {/* Center pierced binding hole with braided cord locked inside */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full bg-[#3A2B1C] ring-1 ring-[#6E4E25] shadow-[inset_0_2px_4px_rgba(0,0,0,0.75)] flex items-center justify-center pointer-events-none"
      >
        <span
          className="relative w-[4px] h-[14px] rounded-full flex items-center justify-center"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #5E462C 0 2.5px, #8A6338 2.5px 4px, #C79E5E 4px 5.5px)",
            boxShadow: "0 1px 2px rgba(0, 0, 0, 0.6)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#DEC08A]/70 ring-1 ring-[#5E462C]" />
        </span>
      </span>

      {/* Right binding hole */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 right-[4%] md:right-[5%] w-2.5 h-2.5 rounded-full bg-ink-deep/85 ring-1 ring-[#8A6338] shadow-inner pointer-events-none"
      />

      {/* Completed circular stamp top-right */}
      {isCompleted && (
        <div
          className="absolute top-2.5 right-[9%] md:right-[8.5%] z-20 inline-flex items-center gap-1 px-2 py-0.5 border-2 border-forest text-forest bg-parchment/85 text-[10px] uppercase tracking-wide font-semibold rounded-[2px]"
          style={{ transform: "rotate(-6deg)" }}
        >
          <Check className="w-3 h-3" strokeWidth={2.5} />
          <span>{content.ui.lontarMap.statusCompleted}</span>
        </div>
      )}

      {/* Content split into left zone (8%-46%) and right zone (54%-92%) avoiding center hole */}
      <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-12 items-center px-[9%] md:px-[8%] py-4 md:py-3 gap-2 md:gap-4">
        {/* Left Zone: Blade number, title, bilingual subtitle */}
        <div className="md:col-span-5 flex flex-col justify-center pr-0 md:pr-6 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs font-semibold tracking-widest text-ink-deep">
              {blade.number}
            </span>
            {isRecommended && (
              <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 bg-ink-deep text-gold-light rounded-[3px]">
                {content.ui.lontarMap.recommendedTag}
              </span>
            )}
          </div>
          <h3 className="font-display font-semibold text-lg sm:text-xl text-ink tracking-[-0.02em] leading-snug">
            {blade.title}
          </h3>
          <p className="text-xs text-ink/80 truncate">{altTitle}</p>
        </div>

        {/* Center spacer gap for the central binding cord hole */}
        <div className="hidden md:block md:col-span-2" aria-hidden="true" />

        {/* Right Zone: Balinese accent aligned on pasihan + duration + open CTA */}
        <div className="md:col-span-5 flex items-center justify-between md:justify-end gap-4 pl-0 md:pl-6">
          <div className="flex flex-col items-start md:items-end justify-center space-y-1.5">
            <span
              className="font-balinese text-lg sm:text-xl text-ink-deep leading-none"
              lang="ban"
            >
              {accentGlyphs}
            </span>
            <div className="flex items-center gap-3 text-xs text-ink">
              <span className="font-mono text-[11px]">
                ~{blade.estimatedMinutes} {content.ui.lontarMap.minutesUnit}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold underline decoration-[#8A6338] underline-offset-4">
                {content.ui.lontarMap.openBladeAction}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
