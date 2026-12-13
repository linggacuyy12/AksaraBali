import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type { Chapter3Content, Language } from "@/types/curriculum";

interface PenganggeSuaraShowcaseProps {
  content: Chapter3Content;
  language: Language;
}

interface BaseConsonantOption {
  glyph: string;
  root: string;
  label: string;
}

const BASE_CONSONANTS: BaseConsonantOption[] = [
  { glyph: "ᬓ", root: "k", label: "ka" },
  { glyph: "ᬧ", root: "p", label: "pa" },
  { glyph: "ᬲ", root: "s", label: "sa" },
  { glyph: "ᬩ", root: "b", label: "ba" },
  { glyph: "ᬢ", root: "t", label: "ta" },
  { glyph: "ᬫ", root: "m", label: "ma" },
  { glyph: "ᬭ", root: "r", label: "ra" },
  { glyph: "ᬮ", root: "l", label: "la" },
];

const VOWEL_MAP: Record<string, string> = {
  "suara-a": "a",
  ulu: "i",
  suku: "u",
  taleng: "é",
  "taleng-tedong": "o",
  pepet: "e",
};

export function PenganggeSuaraShowcase({
  content,
}: PenganggeSuaraShowcaseProps) {
  const { content: fullContent } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [selectedBase, setSelectedBase] = useState<BaseConsonantOption>(
    () => BASE_CONSONANTS[0],
  );
  const [selectedSignId, setSelectedSignId] = useState<string>(
    () => content.signs[1]?.id ?? content.signs[0].id,
  );

  const activeSign =
    content.signs.find((sign) => sign.id === selectedSignId) ?? content.signs[0];

  const isRaPepet = selectedBase.glyph === "ᬭ" && activeSign.id === "pepet";
  const isLaPepet = selectedBase.glyph === "ᬮ" && activeSign.id === "pepet";
  const triggersSpecialSubstitute = isRaPepet || isLaPepet;

  const combinedGlyph = isRaPepet
    ? content.specialCharactersNote.raRepa.glyph
    : isLaPepet
      ? content.specialCharactersNote.laLenga.glyph
      : activeSign.id === "suara-a"
        ? selectedBase.glyph
        : `${selectedBase.glyph}${activeSign.glyph}`;

  const vowelSound = VOWEL_MAP[activeSign.id] ?? "a";
  const combinedLatin = `${selectedBase.root}${vowelSound}`;

  return (
    <div className="space-y-12">
      {/* Interactive Pengangge Suara Lab */}
      <div className="border border-lontar-border bg-parchment">
        <div className="px-5 py-3.5 border-b border-lontar-border bg-parchment-warm/60 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display font-semibold text-xl text-ink tracking-[-0.02em]">
            {content.signsHeading}
          </h3>
          <span className="text-xs text-ink-muted">
            {fullContent.ui.chapterUi.tapVowelHint}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="lg:col-span-7 p-5 space-y-6 border-b lg:border-b-0 lg:border-r border-lontar-border">
            {/* Base consonant selector */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                {fullContent.ui.chapterUi.baseLetterLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {BASE_CONSONANTS.map((base) => {
                  const isActive = base.glyph === selectedBase.glyph;
                  return (
                    <button
                      key={base.glyph}
                      type="button"
                      onClick={() => setSelectedBase(base)}
                      aria-pressed={isActive}
                      className={cn(
                        "px-3 py-2 border rounded-[2px] flex items-center gap-2 transition-colors cursor-pointer",
                        isActive
                          ? "bg-ink-deep text-parchment border-ink-deep"
                          : "bg-parchment hover:bg-parchment-warm text-ink border-lontar-border",
                      )}
                    >
                      <span className="font-balinese text-2xl leading-none" lang="ban">
                        {base.glyph}
                      </span>
                      <span className="font-mono text-xs">{base.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6 Vowel Sign Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-lontar-border">
              {content.signs.map((sign) => {
                const isActive = sign.id === activeSign.id;
                const buttonGlyph =
                  sign.id === "taleng-tedong"
                    ? "ᬾ…ᬵ (ᭀ)"
                    : sign.id === "suara-a"
                      ? "ᬓ"
                      : `◌${sign.glyph}`;

                return (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => setSelectedSignId(sign.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "border-r border-b border-lontar-border p-3.5 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2",
                      isActive
                        ? "bg-ink-deep text-parchment"
                        : "bg-parchment hover:bg-parchment-warm/70 text-ink",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="font-balinese text-2xl leading-snug"
                        lang="ban"
                      >
                        {buttonGlyph}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold px-1.5 py-0.5 border rounded-[2px]",
                          isActive
                            ? "border-gold/50 text-gold-light"
                            : "border-lontar-border text-terracotta-dark",
                        )}
                      >
                        {VOWEL_MAP[sign.id] ?? sign.sound}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-display font-semibold text-base leading-tight">
                        {sign.name}
                      </p>
                      <p
                        className={cn(
                          "font-mono text-[10px]",
                          isActive ? "text-parchment/75" : "text-ink-muted",
                        )}
                      >
                        {sign.unicode}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Transformation Stage */}
          <div className="lg:col-span-5 p-6 bg-parchment-warm/40 flex flex-col justify-between gap-5">
            <div className="flex flex-col items-center text-center py-4 space-y-3">
              <div className="w-36 h-36 border border-lontar-border bg-parchment flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={combinedGlyph}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.16 }}
                    className="font-balinese text-7xl text-ink leading-none"
                    lang="ban"
                  >
                    {combinedGlyph}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-2xl font-semibold text-terracotta-dark">
                  {combinedLatin}
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  {activeSign.name} · {activeSign.position}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-lontar-border">
              <p className="text-sm text-ink leading-relaxed">
                {activeSign.description}
              </p>

              {triggersSpecialSubstitute && (
                <div className="border-l-2 border-terracotta-dark bg-terracotta-dark/10 p-3 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-terracotta-dark flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-ink leading-relaxed">
                    {fullContent.ui.chapterUi.ruleWarningRaLa}
                  </p>
                </div>
              )}

              {activeSign.examples.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeSign.examples.map((ex) => (
                    <span
                      key={ex.latin}
                      className="inline-flex items-center gap-2 border border-lontar-border bg-parchment px-2.5 py-1 text-xs"
                    >
                      <span className="font-balinese text-lg text-ink" lang="ban">
                        {ex.glyph}
                      </span>
                      <span className="font-mono font-semibold text-ink">
                        {ex.latin}
                      </span>
                      {ex.meaning && (
                        <span className="text-ink-muted">({ex.meaning})</span>
                      )}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Special Characters Block: Ra Repa & La Lenga */}
      <div className="border border-lontar-border bg-parchment-warm/50 p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h4 className="font-display font-semibold text-xl text-ink tracking-[-0.02em]">
            {content.specialCharactersNote.title}
          </h4>
          <p className="text-sm text-ink-muted leading-relaxed">
            {content.specialCharactersNote.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            content.specialCharactersNote.raRepa,
            content.specialCharactersNote.laLenga,
          ].map((special) => (
            <div
              key={special.unicode}
              className="border border-lontar-border bg-parchment p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <span
                  className="font-balinese text-5xl text-ink w-16 h-16 border border-lontar-border bg-parchment-warm/60 flex items-center justify-center"
                  lang="ban"
                >
                  {special.glyph}
                </span>
                <div>
                  <p className="font-display font-semibold text-lg text-ink">{special.name}</p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {special.unicode}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-balinese text-2xl text-ink" lang="ban">
                  {special.example.glyph}
                </p>
                <p className="font-mono text-xs font-semibold text-ink">
                  {special.example.latin}
                </p>
                {special.example.meaning && (
                  <p className="text-[11px] text-ink-muted">
                    {special.example.meaning}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Mandatory Rules */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
          {content.rulesHeading}
        </h3>

        <div className="border-t border-lontar-border">
          {content.rules.map((rule) => (
            <div
              key={rule.number}
              className="py-5 border-b border-lontar-border grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-sm font-semibold text-terracotta-dark">
                  0{rule.number}
                </span>
              </div>

              <div className="md:col-span-11 space-y-3">
                <h4 className="font-display font-semibold text-lg sm:text-xl text-ink tracking-[-0.015em]">
                  {rule.title}
                </h4>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {rule.description}
                </p>

                {rule.bulletPoints && rule.bulletPoints.length > 0 && (
                  <ul className="space-y-1.5 pl-4 border-l border-lontar-border">
                    {rule.bulletPoints.map((point) => (
                      <li
                        key={point}
                        className="text-sm text-ink leading-relaxed"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {rule.examples && rule.examples.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {rule.examples.map((ex) => (
                      <div
                        key={`${rule.number}-${ex.latin}`}
                        className="border border-lontar-border bg-parchment-warm/50 px-3 py-1.5 flex items-center gap-2.5"
                      >
                        <span className="font-balinese text-xl text-ink" lang="ban">
                          {ex.glyph}
                        </span>
                        <span className="font-mono text-xs font-semibold text-ink">
                          {ex.latin}
                        </span>
                        {ex.meaning && (
                          <span className="text-xs text-ink-muted">
                            · {ex.meaning}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 9 Vocabulary Examples Grid */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
          {content.examplesHeading}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-lontar-border">
          {content.examples.map((ex) => (
            <div
              key={ex.latin}
              className="border-r border-b border-lontar-border p-4 bg-parchment flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-mono text-sm font-semibold text-ink">
                  {ex.latin}
                </p>
                {ex.phonetic && (
                  <p className="font-mono text-[11px] text-ink-muted">
                    {ex.phonetic}
                  </p>
                )}
                {ex.meaning && (
                  <p className="text-xs text-ink-muted mt-0.5">{ex.meaning}</p>
                )}
              </div>
              <span className="font-balinese text-3xl text-ink" lang="ban">
                {ex.glyph}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
