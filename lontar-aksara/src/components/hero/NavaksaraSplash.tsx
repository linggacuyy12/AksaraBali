import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  SPLASH_STORAGE_KEY,
  shouldShowSplash,
} from "@/components/hero/workbenchData";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;

const HOLD_BEFORE_CURTAIN_MS = 950;
const CURTAIN_DURATION_S = 0.62;
const SKIP_DURATION_S = 0.26;
const MAX_FONT_WAIT_MS = 150;

type SplashStage = "idle" | "reveal" | "curtain" | "skip" | "done";

interface NavaksaraSplashProps {
  onOpenHero: () => void;
}

export function NavaksaraSplash({ onOpenHero }: NavaksaraSplashProps) {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const reduceMotion = Boolean(useReducedMotion());

  const [stage, setStage] = useState<SplashStage>(() =>
    shouldShowSplash() ? "idle" : "done",
  );
  const openedRef = useRef(false);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const timers: number[] = [];
    const later = (ms: number, run: () => void) => {
      timers.push(window.setTimeout(run, ms));
    };

    const openOnce = () => {
      if (openedRef.current) return;
      openedRef.current = true;
      onOpenHero();
    };

    const markSeen = () => {
      try {
        window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      } catch {
        // Ignore storage write failures in private browsing
      }
    };

    let cancelled = false;
    let exited = false;
    let started = false;

    if (reduceMotion || !shouldShowSplash()) {
      openOnce();
      later(0, () => {
        if (!cancelled) setStage("done");
      });
      return () => {
        cancelled = true;
        timers.forEach((timer) => window.clearTimeout(timer));
      };
    }

    const triggerCurtain = () => {
      if (exited || cancelled) return;
      exited = true;
      markSeen();
      setStage("curtain");
      openOnce();
      later(CURTAIN_DURATION_S * 1000 + 40, () => {
        if (!cancelled) setStage("done");
      });
    };

    const startReveal = () => {
      if (started || cancelled || exited) return;
      started = true;
      setStage("reveal");
      later(HOLD_BEFORE_CURTAIN_MS, triggerCurtain);
    };

    if ("fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) startReveal();
      });
    }
    later(MAX_FONT_WAIT_MS, startReveal);

    const handleSkip = () => {
      if (exited || cancelled) return;
      exited = true;
      started = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.length = 0;
      markSeen();
      setStage("skip");
      openOnce();
      later(SKIP_DURATION_S * 1000 + 30, () => {
        if (!cancelled) setStage("done");
      });
    };

    skipRef.current = handleSkip;
    window.addEventListener("keydown", handleSkip, { once: true });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("keydown", handleSkip);
    };
  }, [onOpenHero, reduceMotion]);

  if (stage === "done") return null;

  const isRevealing = stage === "reveal" || stage === "curtain";
  const isLeaving = stage === "curtain" || stage === "skip";

  return (
    <motion.div
      aria-hidden="true"
      onPointerDown={() => skipRef.current()}
      initial={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      animate={
        stage === "curtain"
          ? { clipPath: "inset(0% 0% 100% 0%)", opacity: 1 }
          : stage === "skip"
            ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 0 }
            : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
      }
      transition={{
        clipPath: { duration: CURTAIN_DURATION_S, ease: EASE_CURTAIN },
        opacity: { duration: SKIP_DURATION_S, ease: "easeOut" },
      }}
      className="nv-splash fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-obsidian text-chalk border-b border-line"
    >
      {/* Subtle 3-column architectural hairlines aligned with the Hero underneath */}
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-7xl mx-auto"
      />

      {/* Minimalist Centered Brand Lockup */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={isLeaving ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: EASE_OUT }}
        className="relative z-10 flex flex-col items-center px-6"
      >
        <motion.img
          src={
            theme === "dark"
              ? "/images/logo-mark.png"
              : "/images/logo-mark-light.png"
          }
          alt=""
          width={36}
          height={36}
          initial={{ opacity: 0, y: 8 }}
          animate={isRevealing ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="w-9 h-9 object-contain"
        />

        <div className="mt-4 overflow-hidden py-1">
          <motion.div
            initial={{ y: "110%" }}
            animate={isRevealing ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 0.62, delay: 0.06, ease: EASE_OUT }}
            className="flex items-center gap-3.5"
          >
            <span className="font-display font-semibold text-[clamp(1.75rem,3vw,2.4rem)] tracking-[-0.035em] leading-none text-chalk">
              Navaksara
            </span>
            <span aria-hidden="true" className="h-5 w-px bg-line" />
            <span
              className="font-balinese text-[clamp(1.15rem,1.9vw,1.45rem)] leading-none text-champagne"
              lang="ban"
            >
              ᬦᬯᬓ᭄ᬱᬭ
            </span>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="mt-5 w-40 sm:w-48 h-px bg-line overflow-hidden"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={isRevealing ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.78, delay: 0.1, ease: [0.65, 0, 0.35, 1] }}
            className="block h-full w-full origin-left bg-champagne"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isRevealing ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT }}
          className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-graphite"
        >
          {language === "en" ? "Balinese Script Heritage" : "Warisan Aksara Bali"}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
