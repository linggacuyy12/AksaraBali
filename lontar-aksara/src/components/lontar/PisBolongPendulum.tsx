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
  useSpring,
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
  lowPower?: boolean;
  onActiveChange: (active: boolean) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function softBoundOffset(
  dx: number,
  dy: number,
  maxRadius: number,
): { x: number; y: number } {
  const dist = Math.hypot(dx, dy);
  if (dist === 0) return { x: 0, y: 0 };

  // Smooth soft-elastic boundary: never hits an abrupt wall or flies too far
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
  lowPower = false,
  onActiveChange,
}: PisBolongPendulumProps) {
  const { language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const gradientId = useId();
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(anchorRef, { margin: "200px 0px" });

  const [isFollowing, setIsFollowing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isActive = isFollowing || isDragging;

  // Unified gentle ambient sway so the cord and coin breathe softly as one unit
  const ambientX = useMotionValue(0);
  const ambientY = useMotionValue(0);
  const ambientTilt = useMotionValue(0);

  useAnimationFrame((time) => {
    if (shouldReduceMotion || !isInView || lowPower) return;
    const t = time / 1000;
    const damp = isActive ? 0.15 : 1;
    const sway = Math.sin(t * 1.15) * 0.72 + Math.sin(t * 0.68 + 0.9) * 0.28;

    ambientX.set(sway * 5.2 * damp);
    ambientY.set(Math.sin(t * 1.9 + 0.4) * 1.4 * damp);
    ambientTilt.set(Math.cos(t * 1.15 + 0.3) * 2.2 * damp);
  });

  // Combined live coin position (spring interaction + subtle ambient sway)
  const coinX = useTransform([springX, ambientX], (values: number[]) =>
    shouldReduceMotion ? 0 : (values[0] ?? 0) + (values[1] ?? 0),
  );
  const coinY = useTransform([springY, ambientY], (values: number[]) =>
    shouldReduceMotion ? 0 : (values[0] ?? 0) + (values[1] ?? 0),
  );

  // Secondary inertial rope springs for organic cord flex/lag during motion
  const cordLagX = useSpring(coinX, { stiffness: 90, damping: 9.5, mass: 1.15 });
  const cordLagY = useSpring(coinY, { stiffness: 90, damping: 9.5, mass: 1.15 });

  // Natural swing angle aligned with cord tension + subtle whip inertia
  const swingRotate = useTransform(
    [coinX, coinY, anchorOffsetX, anchorOffsetY, cordLagX, ambientTilt],
    (values: number[]) => {
      if (shouldReduceMotion) return 0;
      const cx = values[0] ?? 0;
      const cy = (values[1] ?? 0) + restY;
      const sx = values[2] ?? 0;
      const sy = values[3] ?? 0;
      const lagX = values[4] ?? cx;
      const tilt = values[5] ?? 0;

      const relX = cx - sx;
      const dy = Math.max(24, cy - sy);
      const theta = Math.atan2(relX, dy);
      const baseDeg = -(theta * 180) / Math.PI;
      const whip = (cx - lagX) * 0.32;

      return clamp(baseDeg * 0.85 + whip + tilt, -38, 38);
    },
  );

  // Smooth cubic Bezier lower cord connecting Blade 04's live bottom edge to the Pis Bolong knot
  const cordPath = useTransform(
    [
      coinX,
      coinY,
      anchorOffsetX,
      anchorOffsetY,
      cordLagX,
      cordLagY,
      swingRotate,
    ],
    (values: number[]) => {
      const cx = values[0] ?? 0;
      const cy = (values[1] ?? 0) + restY;
      const sx = values[2] ?? 0;
      const sy = (values[3] ?? 0) - 2;
      const lagX = values[4] ?? cx;
      const lagY = (values[5] ?? 0) + restY;
      const deg = values[6] ?? 0;

      const rad = (deg * Math.PI) / 180;
      const knotX = cx + Math.sin(rad) * 6;
      const knotY = cy - Math.cos(rad) * 6;

      const dx = knotX - sx;
      const dy = knotY - sy;
      const dist = Math.hypot(dx, dy);

      // Gravity slack drapes naturally when the coin is lifted upward toward Blade 04
      const sag = Math.min(26, Math.max(0, restY - dist) * 0.55);
      const lagDx = clamp((lagX - cx) * 0.55, -18, 18);
      const lagDy = clamp((lagY - cy) * 0.35, -12, 12);

      const c1x = sx + dx * 0.22 + lagDx * 0.65;
      const c1y = sy + Math.max(12, dy * 0.45) + sag * 0.75 + lagDy * 0.5;
      const c2x = sx + dx * 0.78 + lagDx * 0.9;
      const c2y = sy + dy * 0.72 + sag * 0.65 + lagDy * 0.6;

      return `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${knotX.toFixed(1)} ${knotY.toFixed(1)}`;
    },
  );

  // Subtle 3D sheen tilt
  const rotateY = useTransform(coinX, [-125, 125], [-14, 14]);
  const rotateX = useTransform(coinY, [-110, 110], [11, -11]);

  useEffect(() => {
    onActiveChange(isActive);
  }, [isActive, onActiveChange]);

  useEffect(() => {
    if (!isActive || shouldReduceMotion) return;

    const releaseToRest = () => {
      setIsDragging(false);
      setIsFollowing(false);
      targetX.set(0);
      targetY.set(0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const anchorEl = anchorRef.current;
      if (!anchorEl) return;

      const rect = anchorEl.getBoundingClientRect();
      const dx = event.clientX - rect.left;
      const dy = event.clientY - (rect.top + restY);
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
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("blur", releaseToRest);
    document.addEventListener("mouseleave", handleWindowLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("blur", releaseToRest);
      document.removeEventListener("mouseleave", handleWindowLeave);
    };
  }, [isActive, isDragging, restY, shouldReduceMotion, targetX, targetY]);

  const handleCoinPointerEnter = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    setIsFollowing(true);

    const anchorEl = anchorRef.current;
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const bounded = softBoundOffset(
      event.clientX - rect.left,
      event.clientY - (rect.top + restY),
      HOVER_MAX_RADIUS,
    );
    targetX.set(bounded.x);
    targetY.set(bounded.y);
  };

  const handleCoinPointerDown = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (shouldReduceMotion) return;
    event.preventDefault();
    setIsDragging(true);
    setIsFollowing(true);

    const anchorEl = anchorRef.current;
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const bounded = softBoundOffset(
      event.clientX - rect.left,
      event.clientY - (rect.top + restY),
      DRAG_MAX_RADIUS,
    );
    targetX.set(bounded.x);
    targetY.set(bounded.y);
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
          stroke="rgba(0, 0, 0, 0.42)"
          strokeWidth="4"
          strokeLinecap="round"
          transform="translate(1.2, 1.8)"
        />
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
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          top: restY,
          left: 0,
          marginLeft: -27,
          marginTop: -27,
          transformPerspective: 600,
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
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: isActive ? 1.04 : 1 }
          }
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
