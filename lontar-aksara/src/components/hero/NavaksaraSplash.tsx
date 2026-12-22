import { useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import {
  SPLASH_STORAGE_KEY,
  shouldShowSplash,
} from "@/components/hero/workbenchData";

const WORDMARK = "Navaksara";
const LETTERS = WORDMARK.split("");
const FIRST_STRIKE = 0.24;
const STRIKE_EVERY = 0.13;
const STRIKE_DURATION = 0.38;
const DOT_DROP = 0.42;
const HOLD_SECONDS = 0.44;
const FLIGHT_SECONDS = 0.85;
const SPARK_COUNT = 8;

const COOLING_COLORS = ["#FFF9EC", "#F05237", "#E6C27A", "#FAFAFA"];
const EMBER_GLOW = [
  "0 0 34px rgba(240,82,55,0.85)",
  "0 0 22px rgba(230,194,122,0.52)",
  "0 0 8px rgba(230,194,122,0.22)",
  "0 0 0 rgba(230,194,122,0)",
];

function strikeAt(index: number) {
  return FIRST_STRIKE + index * STRIKE_EVERY;
}

function impactAt(index: number) {
  return strikeAt(index) + STRIKE_DURATION * 0.35;
}

const DOT_AT = strikeAt(LETTERS.length) + 0.05;
const DOT_IMPACT = DOT_AT + DOT_DROP;
const HANDOFF_AT = DOT_IMPACT + HOLD_SECONDS;

function seededRand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

interface SparkDatum {
  x: number;
  y: number;
  fall: number;
  size: number;
  duration: number;
}

function buildSparks(seed: number, count: number): SparkDatum[] {
  const round = (value: number) => Math.round(value * 10) / 10;
  return Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI * (0.1 + 0.8 * seededRand(seed * 31 + i));
    const speed = 46 + 86 * seededRand(seed * 17 + i * 3);
    return {
      x: round(Math.cos(angle) * speed),
      y: round(Math.sin(angle) * speed),
      fall: round(28 + 46 * seededRand(seed * 7 + i * 11)),
      size: round(2 + 2.4 * seededRand(seed * 5 + i)),
      duration: round(0.5 + 0.35 * seededRand(seed * 13 + i * 5)),
    };
  });
}

function Spark({ spark, at, go }: { spark: SparkDatum; at: number; go: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const animRef = useRef<Animation | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!go || !node || animRef.current) return;

    animRef.current = node.animate(
      [
        { opacity: 0, transform: "translate(0px, 0px)", offset: 0, easing: "ease-out" },
        { opacity: 1, transform: "translate(0px, 0px)", offset: 0.03, easing: "ease-out" },
        {
          opacity: 1,
          transform: `translate(${spark.x * 0.6}px, ${spark.y * 0.6}px)`,
          offset: 0.42,
          easing: "ease-out",
        },
        {
          opacity: 0,
          transform: `translate(${spark.x}px, ${spark.y + spark.fall}px)`,
          offset: 1,
        },
      ],
      { duration: spark.duration * 1000, delay: at * 1000, fill: "both" },
    );
  }, [go, spark, at]);

  useEffect(() => {
    return () => {
      animRef.current?.cancel();
      animRef.current = null;
    };
  }, []);

  return (
    <span
      ref={ref}
      style={{ opacity: 0, width: spark.size, height: spark.size }}
      className="nv-spark absolute rounded-full"
    />
  );
}

function Sparks({ seed, count, at, go }: { seed: number; count: number; at: number; go: boolean }) {
  const items = useMemo(() => buildSparks(seed, count), [seed, count]);
  return (
    <span aria-hidden="true" className="pointer-events-none absolute bottom-[0.1em] left-1/2 size-0">
      {items.map((spark, index) => (
        <Spark key={index} spark={spark} at={at} go={go} />
      ))}
    </span>
  );
}

type SplashStage = "idle" | "forge" | "handoff" | "skip" | "done";

interface NavaksaraSplashProps {
  onOpenHero: () => void;
}

export function NavaksaraSplash({ onOpenHero }: NavaksaraSplashProps) {
  const [stage, setStage] = useState<SplashStage>(() => (shouldShowSplash() ? "idle" : "done"));
  const wordRef = useRef<HTMLDivElement>(null);
  const shakeX = useMotionValue(0);
  const openedRef = useRef(false);
  const skipRef = useRef<() => void>(() => {});
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const timers: number[] = [];
    const later = (seconds: number, run: () => void) => {
      timers.push(window.setTimeout(run, seconds * 1000));
    };

    const openOnce = () => {
      if (openedRef.current) return;
      openedRef.current = true;
      onOpenHero();
    };

    const finish = () => {
      document.documentElement.removeAttribute("data-splash");
      setStage("done");
    };

    if (reduceMotion || !shouldShowSplash()) {
      openOnce();
      finish();
      return;
    }

    document.documentElement.setAttribute("data-splash", "on");

    let cancelled = false;
    let handed = false;

    const handoff = () => {
      if (handed) return;
      handed = true;
      setStage("handoff");
      openOnce();

      try {
        window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      } catch {
        // Ignore storage write failures in private browsing
      }

      const word = wordRef.current;
      const target = document.querySelector<HTMLElement>("[data-nav-wordmark]");

      if (!word || !target) {
        later(0.35, finish);
        return;
      }

      const from = word.getBoundingClientRect();
      const to = target.getBoundingClientRect();

      animate(
        word,
        {
          x: [0, to.left - from.left],
          y: [0, to.top - from.top],
          scale: [1, Math.max(0.12, to.height / from.height)],
        },
        { duration: FLIGHT_SECONDS, ease: [0.7, 0, 0.2, 1] },
      ).then(() => {
        if (!cancelled) finish();
      });
    };

    const jolt = (strength: number) => {
      animate(shakeX, [0, -strength, strength * 0.6, 0], { duration: 0.15 });
    };

    let started = false;
    const start = () => {
      if (started || cancelled) return;
      started = true;
      setStage("forge");
      LETTERS.forEach((_, index) => later(impactAt(index), () => jolt(2)));
      later(DOT_IMPACT, () => jolt(3.2));
      later(HANDOFF_AT, handoff);
    };

    document.fonts.ready.then(() => {
      if (!cancelled) start();
    });
    later(0.65, start);

    const handleSkip = () => {
      if (handed) return;
      handed = true;
      started = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.length = 0;
      try {
        window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setStage("skip");
      openOnce();
      later(0.32, finish);
    };

    skipRef.current = handleSkip;
    window.addEventListener("keydown", handleSkip, { once: true });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("keydown", handleSkip);
      document.documentElement.removeAttribute("data-splash");
    };
  }, [onOpenHero, reduceMotion, shakeX]);

  if (stage === "done") return null;

  const go = stage === "forge" || stage === "handoff";

  return (
    <div
      aria-hidden="true"
      onPointerDown={() => skipRef.current()}
      className="nv-splash fixed inset-0 z-[100] grid cursor-pointer place-items-center"
    >
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === "handoff" || stage === "skip" ? 0 : 1 }}
        transition={{
          duration: stage === "skip" ? 0.28 : FLIGHT_SECONDS * 0.85,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-[#09090B]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: stage === "forge" ? 1 : 0,
          scale: stage === "forge" ? 1 : 1.18,
        }}
        transition={{ duration: stage === "forge" ? HANDOFF_AT : 0.45, ease: "easeOut" }}
        className="nv-splash-heat absolute size-[68vmin] rounded-full"
      />

      <motion.div
        style={{ x: shakeX }}
        animate={{ opacity: stage === "skip" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="relative flex flex-col items-center"
      >
        <div
          ref={wordRef}
          className="nv-splash-word font-display relative flex origin-top-left leading-none text-[#FAFAFA]"
        >
          <motion.span
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: stage === "forge" ? 1 : 0, scaleX: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute inset-x-[-6%] bottom-[0.02em] h-px bg-[#FAFAFA]/18"
          />

          {LETTERS.map((letter, index) => (
            <span key={index} className="relative inline-block">
              <motion.span
                initial={{ opacity: 0 }}
                animate={
                  go
                    ? {
                        opacity: 1,
                        y: ["-0.3em", "0em", "0em"],
                        scaleY: [1.1, 0.84, 1],
                        scaleX: [0.94, 1.12, 1],
                        color: COOLING_COLORS,
                        textShadow: EMBER_GLOW,
                      }
                    : { opacity: 0 }
                }
                transition={{
                  opacity: { duration: 0.05, delay: strikeAt(index) },
                  y: { duration: STRIKE_DURATION, delay: strikeAt(index), times: [0, 0.35, 1], ease: "easeOut" },
                  scaleY: { duration: STRIKE_DURATION, delay: strikeAt(index), times: [0, 0.35, 1] },
                  scaleX: { duration: STRIKE_DURATION, delay: strikeAt(index), times: [0, 0.35, 1] },
                  color: { duration: 1.15, delay: strikeAt(index) + 0.1, times: [0, 0.22, 0.55, 1] },
                  textShadow: { duration: 1.15, delay: strikeAt(index) + 0.1, times: [0, 0.22, 0.55, 1] },
                }}
                className="inline-block origin-bottom"
              >
                {letter}
              </motion.span>

              <motion.span
                initial={{ opacity: 0 }}
                animate={go ? { opacity: [0, 1, 0] } : { opacity: 0 }}
                transition={{ duration: 0.45, delay: impactAt(index), times: [0, 0.15, 1] }}
                className="nv-splash-flash absolute inset-x-[-25%] bottom-[-0.08em] h-[0.16em]"
              />
              <Sparks seed={index + 1} count={SPARK_COUNT} at={impactAt(index)} go={go} />
            </span>
          ))}

          <span className="relative inline-block">
            <motion.span
              initial={{ opacity: 0 }}
              animate={go ? { opacity: 1, y: ["-1.5em", "0em", "-0.06em", "0em"] } : { opacity: 0 }}
              transition={{
                opacity: { duration: 0.05, delay: DOT_AT },
                y: { duration: DOT_DROP + 0.18, delay: DOT_AT, times: [0, 0.7, 0.85, 1], ease: "easeIn" },
              }}
              className="nv-ember inline-block text-[#F05237]"
            >
              .
            </motion.span>
            <Sparks seed={99} count={SPARK_COUNT * 2} at={DOT_IMPACT} go={go} />
          </span>
        </div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.42em" }}
          animate={{
            opacity: stage === "forge" ? 1 : 0,
            letterSpacing: stage === "forge" ? "0.28em" : "0.42em",
          }}
          transition={{
            duration: stage === "forge" ? 0.8 : 0.22,
            delay: stage === "forge" ? DOT_IMPACT - 0.12 : 0,
          }}
          className="font-mono absolute top-[calc(100%+26px)] text-[11px] whitespace-nowrap uppercase text-[#A1A1AA]"
        >
          <span className="font-balinese mr-2 normal-case tracking-normal text-[#E6C27A]" lang="ban">
            ᬦᬯᬓ᭄ᬱᬭ
          </span>
          · WARISAN AKSARA BALI
        </motion.p>
      </motion.div>
    </div>
  );
}
