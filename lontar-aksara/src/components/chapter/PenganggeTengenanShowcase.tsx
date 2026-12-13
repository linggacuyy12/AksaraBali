import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type { Chapter4Content, Language } from "@/types/curriculum";

interface PenganggeTengenanShowcaseProps {
  content: Chapter4Content;
  language: Language;
}

const TENGENAN_DEMO_MAP: Record<
  string,
  { glyph: string; latin: string; baseNote: string }
> = {
  cecek: {
    glyph: "ᬧᬲᬂ",
    latin: "pasang",
    baseNote: "ᬧ (pa) + ᬲ (sa) + ᬂ (cecek -ng)",
  },
  surang: {
    glyph: "ᬧᬲᬃ",
    latin: "pasar",
    baseNote: "ᬧ (pa) + ᬲ (sa) + ᬃ (surang -r)",
  },
  bisah: {
    glyph: "ᬧᬲᬄ",
    latin: "pasah",
    baseNote: "ᬧ (pa) + ᬲ (sa) + ᬄ (bisah -h)",
  },
  "adeg-adeg": {
    glyph: "ᬧᬲᬓ᭄",
    latin: "pasak",
    baseNote: "ᬧ (pa) + ᬲ (sa) + ᬓ (ka) + ᭄ (adeg-adeg)",
  },
};

export function PenganggeTengenanShowcase({
  content,
}: PenganggeTengenanShowcaseProps) {
  const { content: fullContent } = useLanguage();
  const [selectedSignId, setSelectedSignId] = useState<string>(
    () => content.signs[0].id,
  );

  const activeSign =
    content.signs.find((sign) => sign.id === selectedSignId) ?? content.signs[0];
  const demo = TENGENAN_DEMO_MAP[activeSign.id] ?? TENGENAN_DEMO_MAP.surang;

  return (
    <div className="space-y-12">
      {/* Two General Rules */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
          {content.generalRulesHeading}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-lontar-border bg-parchment">
          {content.generalRules.map((rule, idx) => (
            <div
              key={rule.id}
              className={cn(
                "p-5 space-y-3 flex flex-col justify-between",
                idx > 0 && "border-t md:border-t-0 md:border-l border-lontar-border",
              )}
            >
              <div className="space-y-2.5">
                <span className="font-mono text-xs font-semibold text-terracotta-dark">
                  0{idx + 1}
                </span>
                <h4 className="font-display font-semibold text-lg text-ink tracking-[-0.015em]">{rule.title}</h4>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {rule.description}
                </p>
              </div>

              {rule.example && (
                <div className="pt-3 border-t border-lontar-border flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-semibold text-ink">
                      {rule.example.latin}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {rule.example.explanation}
                    </p>
                  </div>
                  <span className="font-balinese text-3xl text-ink" lang="ban">
                    {rule.example.glyph}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 4 Pengangge Tengenan Cards + Live Syllable Closure Demo */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
            {content.signsHeading}
          </h3>
          <span className="text-xs text-ink-muted">
            {fullContent.ui.chapterUi.tapTengenanHint}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-lontar-border">
          {content.signs.map((sign) => {
            const isSelected = sign.id === activeSign.id;
            const isFlexible = sign.id === "surang";

            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => setSelectedSignId(sign.id)}
                aria-pressed={isSelected}
                className={cn(
                  "border-r border-b border-lontar-border p-4 text-left transition-colors cursor-pointer flex flex-col justify-between gap-3",
                  isSelected
                    ? "bg-ink-deep text-parchment"
                    : "bg-parchment hover:bg-parchment-warm/70 text-ink",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-balinese text-4xl leading-tight" lang="ban">
                    {sign.sampleOnKa.glyph}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border rounded-[2px]",
                      isFlexible
                        ? isSelected
                          ? "border-gold/60 text-gold-light"
                          : "border-forest text-forest"
                        : isSelected
                          ? "border-gold/60 text-gold-light"
                          : "border-terracotta-dark text-terracotta-dark",
                    )}
                  >
                    {isFlexible
                      ? fullContent.ui.chapterUi.positionMiddleAndEnd
                      : fullContent.ui.chapterUi.positionEndOnly}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display font-semibold text-xl">{sign.name}</p>
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold",
                        isSelected ? "text-gold-light" : "text-terracotta-dark",
                      )}
                    >
                      {sign.sound}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "text-xs leading-relaxed",
                      isSelected ? "text-parchment/85" : "text-ink-muted",
                    )}
                  >
                    {sign.description}
                  </p>
                </div>

                <p
                  className={cn(
                    "font-mono text-[10px] pt-2 border-t",
                    isSelected
                      ? "border-parchment/20 text-parchment/75"
                      : "border-lontar-border text-ink-muted",
                  )}
                >
                  {sign.unicode} · {sign.position}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Tengenan Demo Panel */}
        <div className="border border-ink bg-parchment-warm/50 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex items-center gap-4">
            <div className="px-4 py-3 border border-lontar-border bg-parchment text-center">
              <span className="font-balinese text-4xl text-ink block" lang="ban">
                ᬧᬲ
              </span>
              <span className="font-mono text-xs text-ink-muted">pasa</span>
            </div>
            <span className="font-mono text-lg text-ink-muted">→</span>
            <div className="px-5 py-3 border border-ink bg-parchment text-center">
              <span className="font-balinese text-5xl text-ink block" lang="ban">
                {demo.glyph}
              </span>
              <span className="font-mono text-sm font-semibold text-terracotta-dark">
                {demo.latin}
              </span>
            </div>
          </div>

          <div className="md:col-span-7 md:border-l md:border-lontar-border md:pl-6 space-y-2.5">
            <p className="font-mono text-xs text-ink">{demo.baseNote}</p>
            <div className="flex flex-wrap gap-2">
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
          </div>
        </div>
      </div>

      {/* Per-Sign Detailed Rules */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
          {content.perSignRulesHeading}
        </h3>

        <div className="border-t border-lontar-border">
          {content.perSignRules.map((rule) => (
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

                {rule.examples && rule.examples.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {rule.examples.map((ex) => (
                      <span
                        key={`${rule.number}-${ex.latin}`}
                        className="border border-lontar-border bg-parchment-warm/50 px-3 py-1.5 inline-flex items-center gap-2"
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
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Essential Tengenan Words */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-[-0.02em]">
          {content.examplesHeading}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-lontar-border">
          {content.examples.map((ex) => (
            <div
              key={ex.latin}
              className="border-r border-b border-lontar-border p-4 bg-parchment flex flex-col justify-between gap-2"
            >
              <span className="font-balinese text-3xl text-ink" lang="ban">
                {ex.glyph}
              </span>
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
