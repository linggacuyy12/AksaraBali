import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import {
  SPLASH_STORAGE_KEY,
  shouldShowSplash,
} from "@/components/hero/workbenchData";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

const WORDMARK = "Navaksara";
const LETTERS = WORDMARK.split("");

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_FLIGHT = [0.76, 0, 0.24, 1] as const;

const FIRST_DELAY = 0.14;
const LETTER_STAGGER = 0.065;
const LETTER_DURATION = 0.56;
const DOT_DELAY = FIRST_DELAY + LETTERS.length * LETTER_STAGGER;
const HANDOFF_AT_MS = 1550;
const FLIGHT_SECONDS = 0.85;
const SKIP_SECONDS = 0.28;
const MAX_FONT_WAIT_MS = 300;

type SplashStage = "idle" | "reveal" | "handoff" | "skip" | "done";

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
  const wordRef = useRef<HTMLDivElement>(null);
  const lettersBoxRef = useRef<HTMLSpanElement>(null);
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

    const finish = () => {
      document.documentElement.removeAttribute("data-splash");
      setStage("done");
    };

    let cancelled = false;
    let handed = false;
    let started = false;

    if (reduceMotion || !shouldShowSplash()) {
      openOnce();
      later(0, () => {
        if (!cancelled) finish();
      });
      return () => {
        cancelled = true;
        timers.forEach((timer) => window.clearTimeout(timer));
      };
    }

    document.documentElement.setAttribute("data-splash", "on");

    const handoff = () => {
      if (handed || cancelled) return;
      handed = true;
      markSeen();
      setStage("handoff");
      openOnce();

      const word = wordRef.current;
      const lettersBox = lettersBoxRef.current;
      const target = document.querySelector<HTMLElement>("[data-nav-wordmark]");

      if (!word || !lettersBox || !target) {
        later(350, () => {
          if (!cancelled) finish();
        });
        return;
      }

      const from = lettersBox.getBoundingClientRect();
      const to = target.getBoundingClientRect();

      animate(
        word,
        {
          x: [0, to.left - from.left],
          y: [0, to.top - from.top],
          scale: [1, Math.max(0.12, to.height / from.height)],
        },
        { duration: FLIGHT_SECONDS, ease: EASE_FLIGHT },
      ).then(() => {
        if (!cancelled) finish();
      });
    };

    const startReveal = () => {
      if (started || cancelled || handed) return;
      started = true;
      setStage("reveal");
      later(HANDOFF_AT_MS, handoff);
    };

    if ("fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) startReveal();
      });
    }
    later(MAX_FONT_WAIT_MS, startReveal);

    const handleSkip = () => {
      if (handed || cancelled) return;
      handed = true;
      started = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.length = 0;
      markSeen();
      setStage("skip");
      openOnce();
      later(SKIP_SECONDS * 1000 + 30, () => {
        if (!cancelled) finish();
      });
    };

    skipRef.current = handleSkip;
    window.addEventListener("keydown", handleSkip, { once: true });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("keydown", handleSkip);
      document.documentElement.removeAttribute("data-splash");
    };
  }, [onOpenHero, reduceMotion]);

  if (stage === "done") return null;

  const isRevealing = stage === "reveal" || stage === "handoff";
  const isLeaving = stage === "handoff" || stage === "skip";
  const goldColor = theme === "light" ? "#9A6B1F" : "#F0CE86";
  const inkColor = theme === "light" ? "#111113" : "#FFFFFF";

  return (
    <div
      aria-hidden="true"
      onPointerDown={() => skipRef.current()}
      className="nv-splash fixed inset-0 z-[100] grid cursor-pointer place-items-center"
    >
      {/* Seamless backdrop fading away as wordmark glides into Navbar */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isLeaving ? 0 : 1 }}
        transition={{
          duration: stage === "skip" ? SKIP_SECONDS : FLIGHT_SECONDS * 0.85,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-obsidian"
      />

      {/* Quiet Prada Gold ambient aura */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{
          opacity: stage === "reveal" ? 1 : 0,
          scale: stage === "reveal" ? 1 : 1.08,
        }}
        transition={{ duration: stage === "reveal" ? 1.1 : 0.4, ease: EASE_OUT }}
        className="nv-splash-aura pointer-events-none absolute size-[64vmin] rounded-full"
      />

      <motion.div
        animate={{ opacity: stage === "skip" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="relative flex flex-col items-center"
      >
        <div
          ref={wordRef}
          className="nv-splash-word font-display relative flex origin-top-left items-baseline leading-none text-chalk"
        >
          {/* Baseline hairline with smooth gold light-sweep */}
          <motion.span
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{
              opacity: stage === "reveal" ? 1 : 0,
              scaleX: stage === "reveal" ? 1 : 0.85,
            }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="pointer-events-none absolute inset-x-[-4%] bottom-[-0.06em] h-px overflow-hidden bg-line"
          >
            <motion.span
              initial={{ x: "-100%" }}
              animate={isRevealing ? { x: "100%" } : { x: "-100%" }}
              transition={{ duration: 1.15, delay: 0.12, ease: EASE_OUT }}
              className="block h-full w-full bg-gradient-to-r from-transparent via-champagne to-transparent"
            />
          </motion.span>

          {/* Exact 9-letter bounding box measured for pixel-accurate Navbar handoff */}
          <span ref={lettersBoxRef} className="inline-flex">
            {LETTERS.map((letter, index) => (
              <span
                key={index}
                className="inline-block overflow-hidden py-[0.08em] -my-[0.08em]"
              >
                <motion.span
                  initial={{
                    opacity: 0,
                    y: "55%",
                    filter: "blur(4px)",
                    color: goldColor,
                  }}
                  animate={
                    isRevealing
                      ? {
                          opacity: 1,
                          y: "0%",
                          filter: "blur(0px)",
                          color: [goldColor, inkColor],
                        }
                      : {
                          opacity: 0,
                          y: "55%",
                          filter: "blur(4px)",
                          color: goldColor,
                        }
                  }
                  transition={{
                    opacity: {
                      duration: 0.38,
                      delay: FIRST_DELAY + index * LETTER_STAGGER,
                      ease: EASE_OUT,
                    },
                    y: {
                      duration: LETTER_DURATION,
                      delay: FIRST_DELAY + index * LETTER_STAGGER,
                      ease: EASE_OUT,
                    },
                    filter: {
                      duration: LETTER_DURATION,
                      delay: FIRST_DELAY + index * LETTER_STAGGER,
                      ease: EASE_OUT,
                    },
                    color: {
                      duration: 0.72,
                      delay: FIRST_DELAY + index * LETTER_STAGGER + 0.1,
                      ease: EASE_OUT,
                    },
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </span>

          {/* Gentle trailing accent dot (no drop-bounce; fades out on flight) */}
          <span className="inline-block overflow-hidden py-[0.08em] -my-[0.08em]">
            <motion.span
              initial={{ opacity: 0, y: "35%" }}
              animate={
                stage === "handoff"
                  ? { opacity: 0, y: "0%" }
                  : isRevealing
                    ? { opacity: 1, y: "0%" }
                    : { opacity: 0, y: "35%" }
              }
              transition={{
                duration: stage === "handoff" ? 0.2 : 0.45,
                delay: stage === "handoff" ? 0 : DOT_DELAY,
                ease: EASE_OUT,
              }}
              className="inline-block text-champagne"
            >
              .
            </motion.span>
          </span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 6, letterSpacing: "0.38em" }}
          animate={
            stage === "reveal"
              ? { opacity: 1, y: 0, letterSpacing: "0.26em" }
              : { opacity: 0, y: 0, letterSpacing: "0.26em" }
          }
          transition={{
            duration: stage === "reveal" ? 0.7 : 0.25,
            delay: stage === "reveal" ? 0.55 : 0,
            ease: EASE_OUT,
          }}
          className="font-mono absolute top-[calc(100%+22px)] sm:top-[calc(100%+26px)] left-1/2 -translate-x-1/2 w-[86vw] max-w-[28rem] text-center text-[10px] sm:text-[11px] leading-relaxed uppercase text-graphite"
        >
          <span
            className="font-balinese mr-2.5 normal-case tracking-normal text-champagne"
            lang="ban"
          >
            ᬦᬯᬓ᭄ᬱᬭ
          </span>
          · {language === "en" ? "BALINESE SCRIPT HERITAGE" : "WARISAN AKSARA BALI"}
        </motion.p>
      </motion.div>
    </div>
  );
}
