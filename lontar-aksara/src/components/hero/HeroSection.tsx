import { useId, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const HERO_COPY = {
  id: {
    eyebrow: "[ NAVAKSARA // BALI HERITAGE ]",
    line1: "Aksara yang",
    line2Start: "hidup",
    line2Em: "kembali",
    description:
      "Pelajari 18 aksara Wianjana, pengangge suara, dan kaidah pasang aksara Bali melalui pengalaman lontar digital yang interaktif dan terbuka.",
    cta: "JELAJAHI LONTAR",
    scrollHint: "GULIR KE LONTAR",
    glyphAlt: "Siluet Aksara Bali Ha bermask karya Baligrafi",
  },
  en: {
    eyebrow: "[ NAVAKSARA // BALI HERITAGE ]",
    line1: "Heritage",
    line2Start: "that",
    line2Em: "moves",
    description:
      "Explore the 18 Wianjana syllables, vocal diacritics, and Balinese orthography through an open, tactile digital lontar experience.",
    cta: "EXPLORE LONTAR",
    scrollHint: "SCROLL TO ENTER",
    glyphAlt: "Balinese script Ha silhouette masked with Baligrafi artwork",
  },
} as const;

const HA_GLYPH_PROPS = {
  x: 240,
  y: 198,
  textAnchor: "middle" as const,
  dominantBaseline: "central" as const,
  fontFamily: "'Noto Sans Balinese', sans-serif",
  fontWeight: 700,
  fontSize: 232,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
  paintOrder: "stroke fill",
  lang: "ban",
};

interface HeroSectionProps {
  onExplore: () => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  const { language } = useLanguage();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reduce = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLElement | null>(null);

  const uid = useId().replace(/:/g, "");
  const maskId = `ha-mask-${uid}`;
  const fallbackId = `ha-fallback-${uid}`;
  const t = HERO_COPY[language];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const sideOpacity = useTransform(progress, [0, 0.35], [1, 0]);
  const leftX = useTransform(progress, [0, 0.35], [0, -40]);
  const rightX = useTransform(progress, [0, 0.35], [0, 40]);
  const glyphScale = useTransform(progress, [0.05, 0.85], [1, isDesktop ? 12 : 6]);
  const glyphOpacity = useTransform(progress, [0.7, 0.98], [1, 0]);
  const photoScale = useTransform(progress, [0.05, 0.85], [1.18, 0.96]);

  return (
    <section
      ref={containerRef}
      aria-label="Navaksara Hero"
      className="relative -mt-16 h-[160vh] md:h-[220vh] bg-[#F5F2EB] select-none"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between pt-16 bg-[#F5F2EB]">
        {/* Subtle dot-grid texture in negative space */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: reduce ? 1 : sideOpacity,
            backgroundImage:
              "radial-gradient(rgba(138, 99, 56, 0.28) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          className="absolute inset-0 pointer-events-none"
        />

        {/* 3-Zone Editorial Grid */}
        <div className="relative z-10 flex-1 flex items-center w-full">
          <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-4 md:py-0">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 sm:gap-8 lg:gap-12">
              {/* Zone 1: Headline */}
              <motion.div
                style={{
                  opacity: reduce ? 1 : sideOpacity,
                  x: reduce ? 0 : leftX,
                  willChange: "transform, opacity",
                }}
                className="flex flex-col items-start text-left"
              >
                <p className="font-hero-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#59534B] mb-3 md:mb-4">
                  {t.eyebrow}
                </p>
                <h1 className="font-hero-display font-extrabold text-[clamp(2.4rem,8vw,3.1rem)] md:text-[clamp(2.75rem,4.8vw,4.75rem)] leading-[0.95] tracking-[-0.04em] text-[#161412]">
                  <span className="block">{t.line1}</span>
                  <span className="block">
                    {t.line2Start}{" "}
                    <em className="italic font-bold">{t.line2Em}</em>
                    <span className="text-[#B85A3A]">.</span>
                  </span>
                </h1>
              </motion.div>

              {/* Zone 2: Masked Aksara Bali "Ha" (ᬳ) + Baligrafi */}
              <motion.div
                style={{
                  scale: reduce ? 1 : glyphScale,
                  opacity: reduce ? 1 : glyphOpacity,
                  transformOrigin: "50% 50%",
                  willChange: "transform, opacity",
                }}
                className="mx-auto w-[240px] sm:w-[270px] md:w-[350px] lg:w-[410px] xl:w-[440px] aspect-[480/380] pointer-events-none"
              >
                <svg
                  viewBox="0 0 480 380"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label={t.glyphAlt}
                >
                  <defs>
                    <linearGradient id={fallbackId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#DEC08A" />
                      <stop offset="52%" stopColor="#C79E5E" />
                      <stop offset="100%" stopColor="#9C7332" />
                    </linearGradient>

                    <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="380">
                      <rect width="480" height="380" fill="black" />
                      <text {...HA_GLYPH_PROPS} fill="white" stroke="white" strokeWidth={15}>
                        ᬳ
                      </text>
                    </mask>
                  </defs>

                  {/* Outer crisp contour + soft shadow */}
                  <text
                    {...HA_GLYPH_PROPS}
                    fill="#161412"
                    stroke="#161412"
                    strokeWidth={18}
                    style={{ filter: "drop-shadow(0 18px 28px rgba(22, 20, 18, 0.16))" }}
                  >
                    ᬳ
                  </text>

                  {/* Masked Baligrafi artwork + golden fallback */}
                  <g mask={`url(#${maskId})`}>
                    <rect width="480" height="380" fill={`url(#${fallbackId})`} />
                    <motion.g
                      style={{
                        scale: reduce ? 1.1 : photoScale,
                        transformOrigin: "240px 190px",
                        willChange: "transform",
                      }}
                    >
                      <image
                        href="/images/baligrafi.jpg"
                        x="-20"
                        y="-10"
                        width="520"
                        height="400"
                        preserveAspectRatio="xMidYMid slice"
                        style={{ filter: "contrast(1.12) saturate(1.08) brightness(0.96)" }}
                      />
                    </motion.g>
                    <rect width="480" height="380" fill="#161412" fillOpacity="0.08" />
                  </g>
                </svg>
              </motion.div>

              {/* Zone 3: Description + Architectural CTA */}
              <motion.div
                style={{
                  opacity: reduce ? 1 : sideOpacity,
                  x: reduce ? 0 : rightX,
                  willChange: "transform, opacity",
                }}
                className="flex flex-col items-start md:items-end text-left md:text-right"
              >
                <p className="font-hero-display text-[15px] sm:text-[16px] leading-[1.6] text-[#4A443D] max-w-[330px] mb-5 md:mb-6">
                  {t.description}
                </p>
                <button
                  type="button"
                  onClick={onExplore}
                  className="group inline-flex items-stretch bg-[#161412] text-[#F5F2EB] rounded-[4px] overflow-hidden border border-[#161412] transition-colors duration-200 hover:bg-[#24201C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B85A3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F2EB] cursor-pointer"
                >
                  <span className="font-hero-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] px-5 py-3.5 flex items-center">
                    {t.cta}
                  </span>
                  <span className="w-11 bg-[#B85A3A] text-[#F5F2EB] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#9A462A]">
                    <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Minimalist Bottom Scroll Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: reduce ? 1 : sideOpacity }}
          className="relative z-10 pb-5 md:pb-6 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="font-hero-mono text-[10px] uppercase tracking-[0.18em] text-[#59534B]">
            {t.scrollHint}
          </span>
          <div className="relative w-px h-6 bg-[#D4CBB8] overflow-hidden">
            {!reduce && (
              <motion.span
                className="absolute top-0 left-0 w-full h-3 bg-[#B85A3A]"
                animate={{ y: ["-100%", "220%"] }}
                transition={{ duration: 1.7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
