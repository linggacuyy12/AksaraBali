import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { WIANJANA_DATA, WIANJANA_ROWS } from "@/data/wianjanaData";
import { cn } from "@/lib/utils";
import type { Chapter2Content, Language, WianjanaChar } from "@/types/curriculum";

interface WianjanaShowcaseProps {
  content: Chapter2Content;
  language: Language;
}

export function WianjanaShowcase({ content, language }: WianjanaShowcaseProps) {
  const { content: fullContent } = useLanguage();
  const [selectedChar, setSelectedChar] = useState<WianjanaChar>(
    () => WIANJANA_DATA[0],
  );

  return (
    <div className="space-y-12">
      {/* Section 1: Tata-Titi (3 Rules) */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
            {content.tataTitiHeading}
          </h3>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {content.tataTitiIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-lontar-border bg-parchment">
          {content.writingRules.map((rule, idx) => (
            <div
              key={rule.id}
              className={cn(
                "p-5 flex flex-col justify-between gap-4",
                idx > 0 && "border-t md:border-t-0 md:border-l border-lontar-border",
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-terracotta-dark">
                    0{idx + 1}
                  </span>
                  {rule.highlightGlyph && (
                    <span
                      className="font-balinese text-2xl text-ink bg-parchment-warm px-2.5 py-0.5 border border-lontar-border rounded-[2px]"
                      lang="ban"
                    >
                      {rule.highlightGlyph}
                    </span>
                  )}
                </div>

                <h4 className="font-display font-semibold text-lg text-ink tracking-[-0.015em] leading-snug">
                  {rule.title}
                </h4>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {rule.description}
                </p>
              </div>

              {rule.example && (
                <div className="pt-3 border-t border-lontar-border space-y-1">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className="font-balinese text-2xl text-ink"
                      lang="ban"
                    >
                      {rule.example.glyph}
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink">
                      = {rule.example.latin}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {rule.example.explanation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Latin vs Balinese Core Mechanism */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
            {content.wianjanaHeading}
          </h3>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {content.wianjanaIntro}
          </p>
        </div>

        <div className="border border-lontar-border bg-parchment-warm/50">
          <div className="px-5 py-3 border-b border-lontar-border flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-ink">
              {content.coreMechanism.title}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-5 space-y-3 border-b md:border-b-0 md:border-r border-lontar-border">
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl px-3 py-1 border border-lontar-border bg-parchment text-ink">
                  m + a
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Latin
                </span>
              </div>
              <p className="text-sm text-ink leading-relaxed">
                {content.coreMechanism.latinComparison}
              </p>
            </div>

            <div className="p-5 space-y-3 bg-parchment">
              <div className="flex items-center gap-3">
                <span
                  className="font-balinese text-3xl px-3 py-0.5 border border-ink bg-ink-deep text-parchment"
                  lang="ban"
                >
                  ᬫ
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-terracotta-dark font-semibold">
                  Aksara Bali · ma
                </span>
              </div>
              <p className="text-sm text-ink leading-relaxed">
                {content.coreMechanism.balineseComparison}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Interactive 18 Wianjana Grid by Memorization Rows */}
      <div className="space-y-5">
        <p className="font-mono text-xs text-ink-muted">
          {fullContent.ui.chapterUi.selectLetterHint}
        </p>

        <div className="space-y-4">
          {WIANJANA_ROWS.map((rowGroup) => (
            <div key={rowGroup.row} className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-terracotta-dark">
                {language === "en" ? rowGroup.labelEn : rowGroup.labelId}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 border-t border-l border-lontar-border">
                {rowGroup.chars.map((char) => {
                  const isSelected = selectedChar.id === char.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => setSelectedChar(char)}
                      aria-pressed={isSelected}
                      className={cn(
                        "border-r border-b border-lontar-border p-3.5 text-left transition-colors cursor-pointer flex items-center justify-between gap-2",
                        isSelected
                          ? "bg-ink-deep text-parchment"
                          : "bg-parchment hover:bg-parchment-warm text-ink",
                      )}
                    >
                      <div className="space-y-0.5">
                        <span
                          className={cn(
                            "font-mono text-[10px] block",
                            isSelected ? "text-gold-light" : "text-ink-muted",
                          )}
                        >
                          {char.order.toString().padStart(2, "0")}
                        </span>
                        <span className="font-mono text-sm font-semibold block">
                          {char.latin}
                        </span>
                      </div>
                      <span
                        className="font-balinese text-3xl sm:text-4xl leading-none"
                        lang="ban"
                      >
                        {char.glyph}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Letter Detail Inspector */}
        <div className="border border-ink bg-parchment-warm/60 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex items-center gap-5">
            <div className="w-24 h-24 border border-lontar-border bg-parchment flex items-center justify-center flex-shrink-0">
              <span
                className="font-balinese text-6xl text-ink leading-none"
                lang="ban"
              >
                {selectedChar.glyph}
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-widest text-terracotta-dark">
                #{selectedChar.order.toString().padStart(2, "0")} · {selectedChar.unicode}
              </span>
              <h4 className="font-display font-bold text-2xl text-ink tracking-[-0.02em]">
                {selectedChar.latin}
              </h4>
              <p className="font-mono text-xs text-ink-muted">
                {selectedChar.rowLabel}
              </p>
            </div>
          </div>

          <div className="md:col-span-5 space-y-2 md:border-l md:border-lontar-border md:pl-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink">
              {fullContent.ui.chapterUi.phoneticLabel}:{" "}
              <span className="font-normal text-ink-muted">
                {language === "en"
                  ? selectedChar.phoneticEn
                  : selectedChar.phoneticId}
              </span>
            </p>
            <p className="text-sm text-ink leading-relaxed">
              {language === "en" ? selectedChar.noteEn : selectedChar.noteId}
            </p>
          </div>

          <div className="md:col-span-3 md:border-l md:border-lontar-border md:pl-6 space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
              {fullContent.ui.chapterUi.exampleLabel}
            </span>
            <p className="font-balinese text-3xl text-ink leading-tight" lang="ban">
              {selectedChar.sampleWord.glyph}
            </p>
            <p className="font-mono text-xs font-semibold text-ink">
              {selectedChar.sampleWord.latin}
            </p>
            <p className="text-xs text-ink-muted">
              {language === "en"
                ? selectedChar.sampleWord.meaningEn
                : selectedChar.sampleWord.meaningId}
            </p>
          </div>
        </div>

        <div className="border border-lontar-border bg-parchment p-4 sm:p-5 space-y-2">
          <p className="font-mono text-xs text-terracotta-dark">
            {content.memorizationTip}
          </p>
          <p className="text-sm text-ink leading-relaxed">
            {content.summaryTakeaway}
          </p>
        </div>
      </div>

      {/* Section 4: Word Dissection Cards (Mata, Ngaba, Kacamata) */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
          {content.examplesHeading}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {content.examples.map((ex) => {
            const parts = ex.breakdown ? ex.breakdown.split(" + ") : [];
            return (
              <div
                key={ex.latin}
                className="border border-lontar-border bg-parchment p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {parts.map((part, pIdx) => (
                    <span key={`${ex.latin}-${pIdx}`} className="inline-flex items-center gap-1.5">
                      <span className="border border-lontar-border bg-parchment-warm/70 px-2 py-1 font-mono text-xs text-ink">
                        {part}
                      </span>
                      {pIdx < parts.length - 1 && (
                        <span className="font-mono text-xs text-ink-muted">+</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-lontar-border flex items-baseline justify-between gap-3">
                  <div>
                    <p
                      className="font-balinese text-3xl text-ink leading-snug"
                      lang="ban"
                    >
                      {ex.glyph}
                    </p>
                    <p className="font-mono text-sm font-semibold text-ink">
                      {ex.latin}
                    </p>
                    {ex.phonetic && (
                      <p className="font-mono text-[11px] text-ink-muted">
                        {ex.phonetic}
                      </p>
                    )}
                  </div>
                  {ex.meaning && (
                    <span className="text-xs text-ink-muted text-right">
                      {ex.meaning}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
