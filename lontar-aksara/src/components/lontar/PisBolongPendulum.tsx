import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_REST_Y = 56;
const HOVER_RELEASE_DISTANCE = 175;
const HOVER_MAX_RADIUS = 92;
const DRAG_MAX_RADIUS = 122;

interface PisBolongPendulumProps {
  targetX: MotionValue<number>;
  targetY: MotionValue<number>;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  anchorOffsetX: MotionValue<number>;
  anchorOffsetY: MotionValue<number>;
  restY?: number;
  isDesktop?: boolean;
  lowPower?: boolean;
  onActiveChange: (active: boolean) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function quantize(value: number): number {
  return Math.round(value * 2) / 2;
}

function softBoundOffset(
  dx: number,
  dy: number,
  maxRadius: number,
): { x: number; y: number } {
  const dist = Math.hypot(dx, dy);
  if (dist === 0) return { x: 0, y: 0 };

  const boundedDist = maxRadius * Math.tanh(dist / (maxRadius * 1.1));
  const scale = boundedDist / dist;
  return {
    x: dx * scale,
    y: dy * scale,
  };
}

export function PisBolongPendulum({
  targetX,
  targetY,
  springX,
  springY,
  anchorOffsetX,
  anchorOffsetY,
  restY = DEFAULT_REST_Y,
  isDesktop = false,
  lowPower = false,
  onActiveChange,
}: PisBolongPendulumProps) {
  const { language } = useLanguage();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const enableRichFx = isDesktop && !lowPower && !shouldReduceMotion;
  const gradientId = useId();
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const anchorRectRef = useRef({ left: 0, top: 0, stale: true });
  const moveRafRef = useRef<number | null>(null);
  const latestPointerRef = useRef<{ x: number; y: number } | null>(null);
  const isInView = useInView(anchorRef, { margin: "200px 0px" });

  const [isFollowing, setIsFollowing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isActive = isFollowing || isDragging;

  const ambientX = useMotionValue(0);
  const ambientY = useMotionValue(0);
  const ambientTilt = useMotionValue(0);

  useAnimationFrame((time) => {
    if (!enableRichFx || !isInView) return;
    const t = time / 1000;
    const damp = isActive ? 0.15 : 1;
    const sway = Math.sin(t * 1.15) * 0.72 + Math.sin(t * 0.68 + 0.9) * 0.28;

    ambientX.set(sway * 5.2 * damp);
    ambientY.set(Math.sin(t * 1.9 + 0.4) * 1.4 * damp);
    ambientTilt.set(Math.cos(t * 1.15 + 0.3) * 2.2 * damp);
  });

  const coinX = useTransform([springX, ambientX], (values: number[]) =>
    shouldReduceMotion ? 0 : (values[0] ?? 0) + (values[1] ?? 0),
  );
  const coinY = useTransform([springY, ambientY], (values: number[]) =>
    shouldReduceMotion ? 0 : (values[0] ?? 0) + (values[1] ?? 0),
  );

  // Derive natural swing & whip directly from (target - current) without secondary springs.
  const swingRotate = useTransform(
    [coinX, coinY, anchorOffsetX, anchorOffsetY, targetX, ambientTilt],
    (values: number[]) => {
      if (shouldReduceMotion) return 0;
      const cx = values[0] ?? 0;
      const cy = (values[1] ?? 0) + restY;
      const sx = values[2] ?? 0;
      const sy = values[3] ?? 0;
      const tx = values[4] ?? cx;
      const tilt = values[5] ?? 0;

      const relX = cx - sx;
      const dy = Math.max(24, cy - sy);
      const baseDeg = -((Math.atan2(relX, dy) * 180) / Math.PI);
      const whip = clamp((tx - cx) * 0.18, -14, 14);

      return clamp(baseDeg * 0.85 + whip + tilt, -38, 38);
    },
  );

  const cordPath = useTransform(
    [coinX, coinY, anchorOffsetX, anchorOffsetY, targetX, targetY, swingRotate],
    (values: number[]) => {
      const cx = values[0] ?? 0;
      const cy = (values[1] ?? 0) + restY;
      const sx = values[2] ?? 0;
      const sy = (values[3] ?? 0) - 2;
      const tx = values[4] ?? cx;
      const ty = (values[5] ?? 0) + restY;
      const deg = values[6] ?? 0;

      const rad = (deg * Math.PI) / 180;
      const knotX = cx + Math.sin(rad) * 6;
      const knotY = cy - Math.cos(rad) * 6;

      const dx = knotX - sx;
      const dy = knotY - sy;
      const dist = Math.hypot(dx, dy);

      const sag = Math.min(26, Math.max(0, restY - dist) * 0.55);
      const flexX = clamp((cx - tx) * 0.25, -16, 16);
      const flexY = clamp((cy - ty) * 0.18, -10, 10);

      const c1x = sx + dx * 0.22 + flexX * 0.65;
      const c1y = sy + Math.max(12, dy * 0.45) + sag * 0.75 + flexY * 0.5;
      const c2x = sx + dx * 0.78 + flexX * 0.9;
      const c2y = sy + dy * 0.72 + sag * 0.65 + flexY * 0.6;

      return `M ${quantize(sx)} ${quantize(sy)} C ${quantize(c1x)} ${quantize(c1y)}, ${quantize(c2x)} ${quantize(c2y)}, ${quantize(knotX)} ${quantize(knotY)}`;
    },
  );

  const rotateY = useTransform(coinX, [-125, 125], [-14, 14]);
  const rotateX = useTransform(coinY, [-110, 110], [11, -11]);

  useEffect(() => {
    onActiveChange(isActive);
  }, [isActive, onActiveChange]);

  const readAnchorOrigin = () => {
    const anchorEl = anchorRef.current;
    if (!anchorEl) return anchorRectRef.current;
    if (anchorRectRef.current.stale) {
      const rect = anchorEl.getBoundingClientRect();
      anchorRectRef.current = { left: rect.left, top: rect.top, stale: false };
    }
    return anchorRectRef.current;
  };

  useEffect(() => {
    if (!isActive || shouldReduceMotion) return;

    const cancelPendingFrame = () => {
      if (moveRafRef.current !== null) {
        cancelAnimationFrame(moveRafRef.current);
        moveRafRef.current = null;
      }
      latestPointerRef.current = null;
    };

    const markStale = () => {
      anchorRectRef.current.stale = true;
    };

    const releaseToRest = () => {
      cancelPendingFrame();
      setIsDragging(false);
      setIsFollowing(false);
      targetX.set(0);
      targetY.set(0);
    };

    const flushPointer = () => {
      moveRafRef.current = null;
      const pt = latestPointerRef.current;
      if (!pt) return;

      const origin = readAnchorOrigin();
      const dx = pt.x - origin.left;
      const dy = pt.y - (origin.top + restY);
      const dist = Math.hypot(dx, dy);

      if (!isDragging && dist > HOVER_RELEASE_DISTANCE) {
        releaseToRest();
        return;
      }

      const bounded = softBoundOffset(
        dx,
        dy,
        isDragging ? DRAG_MAX_RADIUS : HOVER_MAX_RADIUS,
      );
      targetX.set(bounded.x);
      targetY.set(bounded.y);
    };

    const handlePointerMove = (event: PointerEvent) => {
      latestPointerRef.current = { x: event.clientX, y: event.clientY };
      if (moveRafRef.current === null) {
        moveRafRef.current = requestAnimationFrame(flushPointer);
      }
    };

    const handlePointerUp = () => {
      if (isDragging) {
        releaseToRest();
      }
    };

    const handleWindowLeave = () => {
      if (!isDragging) {
        releaseToRest();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("scroll", markStale, { passive: true });
    window.addEventListener("resize", markStale);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("blur", releaseToRest);
    document.addEventListener("mouseleave", handleWindowLeave);

    return () => {
      cancelPendingFrame();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", markStale);
      window.removeEventListener("resize", markStale);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("blur", releaseToRest);
      document.removeEventListener("mouseleave", handleWindowLeave);
    };
  }, [isActive, isDragging, restY, shouldReduceMotion, targetX, targetY]);

  const measureAndTarget = (
    clientX: number,
    clientY: number,
    maxRadius: number,
  ) => {
    const anchorEl = anchorRef.current;
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    anchorRectRef.current = { left: rect.left, top: rect.top, stale: false };
    const bounded = softBoundOffset(
      clientX - rect.left,
      clientY - (rect.top + restY),
      maxRadius,
    );
    targetX.set(bounded.x);
    targetY.set(bounded.y);
  };

  const handleCoinPointerEnter = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    setIsFollowing(true);
    measureAndTarget(event.clientX, event.clientY, HOVER_MAX_RADIUS);
  };

  const handleCoinPointerDown = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (shouldReduceMotion) return;
    event.preventDefault();
    setIsDragging(true);
    setIsFollowing(true);
    measureAndTarget(event.clientX, event.clientY, DRAG_MAX_RADIUS);
  };

  const tooltipLabel =
    language === "id"
      ? "Pis Bolong · geser atau sentuh pelan"
      : "Pis Bolong · drag or hover gently";

  return (
    <div
      ref={anchorRef}
      className="absolute bottom-20 left-1/2 z-20 w-0 h-0 select-none"
    >
      {/* Dynamic lower cord tail connecting Blade 04 exit to Pis Bolong knot */}
      <svg
        aria-hidden="true"
        width="1"
        height="1"
        className="overflow-visible pointer-events-none absolute top-0 left-0"
      >
        <motion.path
          d={cordPath}
          fill="none"
          stroke="#5E462C"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <motion.path
          d={cordPath}
          fill="none"
          stroke="#DEC08A"
          strokeWidth="1.3"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
      </svg>

      {/* Interactive Pis Bolong Coin */}
      <motion.div
        style={{
          x: coinX,
          y: coinY,
          rotate: swingRotate,
          rotateX: enableRichFx ? rotateX : 0,
          rotateY: enableRichFx ? rotateY : 0,
          top: restY,
          left: 0,
          marginLeft: -27,
          marginTop: -27,
          ...(enableRichFx ? { transformPerspective: 600 } : {}),
        }}
        className="absolute w-[54px] h-[54px]"
      >
        <motion.button
          type="button"
          aria-label={tooltipLabel}
          title={tooltipLabel}
          onPointerEnter={handleCoinPointerEnter}
          onPointerDown={handleCoinPointerDown}
          style={{ transformOrigin: "50% 15%" }}
          animate={shouldReduceMotion ? undefined : { scale: isActive ? 1.04 : 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="group relative flex items-center justify-center p-2 -m-2 rounded-full touch-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
        >
          <svg
            width="54"
            height="54"
            viewBox="0 0 54 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="md:drop-shadow-[0_6px_10px_rgba(22,20,18,0.25)] transition-filter duration-200 md:group-hover:drop-shadow-[0_8px_14px_rgba(22,20,18,0.32)]"
          >
            <defs>
              <radialGradient id={gradientId} cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#E6CA94" />
                <stop offset="55%" stopColor="#B88E45" />
                <stop offset="100%" stopColor="#85602B" />
              </radialGradient>
            </defs>

            <circle
              cx="27"
              cy="27"
              r="23"
              fill={`url(#${gradientId})`}
              stroke="#6E4E25"
              strokeWidth="2"
            />
            <circle
              cx="27"
              cy="27"
              r="18"
              stroke="#F0D8A8"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <path
              d="M27 11.5V14.5M27 39.5V42.5M11.5 27H14.5M39.5 27H42.5"
              stroke="#6E4E25"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <rect
              x="21"
              y="21"
              width="12"
              height="12"
              className="fill-obsidian"
              stroke="#6E4E25"
              strokeWidth="1.6"
            />
            <circle cx="27" cy="21" r="2.2" fill="#E6C27A" />
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
}
