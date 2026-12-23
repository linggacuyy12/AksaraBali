import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";

interface PageBladeTransitionProps {
  routeKey: string;
  children: ReactNode;
}

interface TransitionLocationState {
  transitionDir?: 1 | -1;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Lightweight GPU-composited transition between learning blades and lab pages.
 * Uses only transform and opacity (zero blur/layout thrash) for smooth playback on older phones.
 */
export function PageBladeTransition({
  routeKey,
  children,
}: PageBladeTransitionProps) {
  const location = useLocation();
  const reduceMotion = Boolean(useReducedMotion());
  const dir =
    (location.state as TransitionLocationState | null)?.transitionDir ?? 1;

  return (
    <>
      {!reduceMotion && (
        <motion.div
          key={`sweep-${routeKey}`}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0.9 }}
          animate={{ scaleX: 1, opacity: [0.9, 0.9, 0] }}
          transition={{ duration: 0.42, ease: EASE_OUT }}
          className={`fixed top-[var(--nv-nav-h)] inset-x-0 h-[2px] z-30 pointer-events-none bg-champagne ${
            dir >= 0 ? "origin-left" : "origin-right"
          }`}
        />
      )}

      <motion.div
        key={routeKey}
        initial={{ opacity: 0, x: reduceMotion ? 0 : dir * 22 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: reduceMotion ? 0.16 : 0.34,
          ease: EASE_OUT,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
