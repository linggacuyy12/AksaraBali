import { useState } from "react";
import { AlertTriangle, Plus, RotateCcw, Trash2 } from "lucide-react";
import { PenganggeGlyph } from "@/components/aksara/PenganggeGlyph";
import { useLanguage } from "@/context/LanguageContext";
import { WIANJANA_ROWS } from "@/data/wianjanaData";
import {
  MAX_SYLLABLES,
  SUARA_OPTIONS,
  TENGENAN_OPTIONS,
  canAddSyllable,
  composeWord,
  updateSyllable,
  type RuleNotice,
  type SyllableInput,
} from "@/lib/balineseEngine";
import { cn } from "@/lib/utils";

type AksaraLabMode = "chapter1" | "chapter2" | "chapter3" | "full";

interface AksaraLabBuilderProps {
  mode: AksaraLabMode;
  syllables: SyllableInput[];
  onChange: (next: SyllableInput[]) => void;
}

const DEFAULT_SYLLABLE: SyllableInput = {
  wianjanaId: "ka",
  suaraId: "a",
  tengenanId: "none",
};

export function AksaraLabBuilder({
  mode,
  syllables,
  onChange,
}: AksaraLabBuilderProps) {
  const { language, content } = useLanguage();
  const { labUi } = content.ui;

  const [activeIndex, setActiveIndex] = useState(0);
  const [transientNotice, setTransientNotice] = useState<RuleNotice | null>(null);
  const [addBlockedNotice, setAddBlockedNotice] = useState<{
    id: string;
    en: string;
  } | null>(null);

  const safeIndex = Math.min(activeIndex, Math.max(0, syllables.length - 1));
  const activeSyllable = syllables[safeIndex] ?? DEFAULT_SYLLABLE;
  const result = composeWord(syllables);

  const showSuara = mode === "chapter2" || mode === "chapter3" || mode === "full";
  const showTengenan = mode === "chapter3" || mode === "full";

  const handleSelectWianjana = (wianjanaId: string) => {
    setAddBlockedNotice(null);
    const { next, notice } = updateSyllable(syllables, safeIndex, { wianjanaId });
    setTransientNotice(notice);
    onChange(next);
  };

  const handleSelectSuara = (suaraId: SyllableInput["suaraId"]) => {
    setAddBlockedNotice(null);
    const { next, notice } = updateSyllable(syllables, safeIndex, { suaraId });
    setTransientNotice(notice);
    onChange(next);
  };

  const handleSelectTengenan = (tengenanId: SyllableInput["tengenanId"]) => {
    setAddBlockedNotice(null);
    const { next, notice } = updateSyllable(syllables, safeIndex, { tengenanId });
    setTransientNotice(notice);
    onChange(next);
  };

  const handleAddSyllable = () => {
    const check = canAddSyllable(syllables);
    if (!check.allowed) {
      setAddBlockedNotice({
        id: check.reasonId ?? "",
        en: check.reasonEn ?? "",
      });
      return;
    }
    setAddBlockedNotice(null);
    setTransientNotice(null);
    const next = [...syllables, { ...DEFAULT_SYLLABLE, wianjanaId: "pa" }];
    onChange(next);
    setActiveIndex(next.length - 1);
  };

  const handleRemoveSyllable = (idx: number) => {
    if (syllables.length <= 1) return;
    setAddBlockedNotice(null);
    setTransientNotice(null);
    const next = syllables.filter((_, i) => i !== idx);
    onChange(next);
    const nextActive =
      idx < safeIndex ? safeIndex - 1 : Math.min(safeIndex, next.length - 1);
    setActiveIndex(nextActive);
  };

  const handleReset = () => {
    setAddBlockedNotice(null);
    setTransientNotice(null);
    setActiveIndex(0);
    onChange([{ ...DEFAULT_SYLLABLE }]);
  };

  // Deduplicate transient notice + engine activeRules
  const allNotices: RuleNotice[] = [...result.activeRules];
  if (transientNotice && !allNotices.some((r) => r.id === transientNotice.id)) {
    allNotices.unshift(transientNotice);
  }

  return (
    <div className="border border-line bg-obsidian-surface rounded-[12px] overflow-hidden">
      {/* Live Output Stage: Recessed Obsidian Workbench Well */}
      <div className="grid grid-cols-1 [@media(min-width:640px)_and_(orientation:landscape)]:grid-cols-12 md:grid-cols-12 border-b border-line">
        <div className="[@media(min-width:640px)_and_(orientation:landscape)]:col-span-7 md:col-span-7 p-4 sm:p-8 flex flex-col justify-between gap-6 bg-obsidian text-chalk border-b [@media(min-width:640px)_and_(orientation:landscape)]:border-b-0 [@media(min-width:640px)_and_(orientation:landscape)]:border-r md:border-b-0 md:border-r border-line">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
              {labUi.previewLabel}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-9 px-2 -mr-2 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite hover:text-chalk transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{labUi.clearAll}</span>
            </button>
          </div>

          <div className="py-5 text-center space-y-3">
            <p
              className="font-balinese text-5xl sm:text-7xl text-champagne leading-[1.4] tracking-wide break-words max-w-full"
              lang="ban"
            >
              {result.balineseText}
            </p>
            <p className="font-display font-semibold text-2xl sm:text-4xl text-chalk tracking-tight break-words">
              {result.latinText}
            </p>
            <p className="text-xs sm:text-sm text-graphite max-w-lg mx-auto leading-relaxed">
              <strong className="font-mono text-[11px] uppercase tracking-[0.1em] text-chalk mr-1.5">
                {labUi.phoneticLabel}:
              </strong>
              {language === "en" ? result.phoneticGuide.en : result.phoneticGuide.id}
            </p>
          </div>

          {/* Syllable Slots Strip */}
          <div className="space-y-2.5 pt-4 border-t border-line">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
                {labUi.syllablesLabel} ({syllables.length}/{MAX_SYLLABLES})
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-graphite">
                {labUi.maxSyllablesNote}
              </span>
            </div>

            <div className="flex flex-wrap items-stretch gap-2">
              {result.breakdowns.map((b, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <div
                    key={`slot-${idx}`}
                    className={cn(
                      "inline-flex items-stretch border rounded-[6px] overflow-hidden",
                      isActive
                        ? "border-chalk bg-chalk text-obsidian"
                        : "border-line bg-obsidian-elevated text-chalk",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setAddBlockedNotice(null);
                        setTransientNotice(null);
                      }}
                      className="min-h-11 px-3 py-2 flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="font-mono text-[10px] opacity-70">0{idx + 1}</span>
                      <span className="font-balinese text-2xl leading-none" lang="ban">
                        {b.resultGlyph}
                      </span>
                      <span className="font-mono text-xs font-semibold">
                        {b.resultLatin}
                      </span>
                    </button>
                    {syllables.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSyllable(idx)}
                        aria-label={`${labUi.removeSyllable} 0${idx + 1}`}
                        className={cn(
                          "min-w-10 min-h-11 flex items-center justify-center px-2 border-l transition-colors cursor-pointer",
                          isActive
                            ? "border-obsidian/15 text-obsidian/70 hover:text-obsidian hover:bg-champagne"
                            : "border-line text-graphite hover:text-chalk hover:bg-obsidian-elevated",
                        )}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={handleAddSyllable}
                className="inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 border border-dashed border-champagne/40 rounded-[6px] font-mono text-[11px] uppercase tracking-[0.1em] text-chalk hover:border-champagne hover:bg-tint transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{labUi.addSyllable}</span>
              </button>
            </div>

            {addBlockedNotice && (
              <div
                role="status"
                aria-live="polite"
                className="border-l-2 border-champagne bg-tint p-3 flex items-start gap-2.5 text-xs text-chalk leading-relaxed"
              >
                <AlertTriangle className="w-4 h-4 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
                <p>{language === "en" ? addBlockedNotice.en : addBlockedNotice.id}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Breakdown & Dynamic Rule Notices */}
        <div className="[@media(min-width:640px)_and_(orientation:landscape)]:col-span-5 md:col-span-5 p-4 sm:p-6 flex flex-col justify-between gap-6 bg-obsidian-surface">
          <div className="space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
              {labUi.breakdownLabel}
            </h4>
            <div className="space-y-2">
              {result.breakdowns.map((b, idx) => (
                <div
                  key={`bd-${idx}`}
                  className={cn(
                    "border rounded-[6px] p-3 flex flex-wrap items-center justify-between gap-2 text-xs",
                    idx === safeIndex
                      ? "border-champagne/45 bg-obsidian-elevated"
                      : "border-line bg-obsidian-well",
                  )}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-chalk">
                      <span className="font-balinese text-lg text-champagne" lang="ban">
                        {b.baseGlyph}
                      </span>
                      <span>({b.baseLatin})</span>
                      {b.vowelGlyph && (
                        <>
                          <span className="text-graphite">+</span>
                          <span className="text-champagne font-semibold">
                            {b.vowelLabel}
                          </span>
                        </>
                      )}
                      {b.tengenanGlyph && (
                        <>
                          <span className="text-graphite">+</span>
                          <span className="text-sage-light font-semibold">
                            {b.tengenanLabel}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-graphite font-mono mr-1.5">→</span>
                    <span className="font-balinese text-2xl text-champagne align-middle" lang="ban">
                      {b.resultGlyph}
                    </span>
                    <span className="font-mono text-xs font-semibold text-chalk ml-2">
                      {b.resultLatin}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-line">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
              {labUi.rulesInfoLabel}
            </h4>
            {allNotices.length === 0 ? (
              <p className="text-xs text-graphite leading-relaxed border border-line bg-obsidian-well rounded-[6px] p-3">
                {labUi.noRulesActive}
              </p>
            ) : (
              <div className="space-y-2" aria-live="polite">
                {allNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className={cn(
                      "border-l-2 p-3 space-y-1 rounded-r-[6px]",
                      notice.tone === "rule"
                        ? "border-champagne bg-champagne/[0.08]"
                        : "border-sage-light bg-sage-light/[0.08]",
                    )}
                  >
                    <p
                      className={cn(
                        "font-mono text-[11px] font-semibold uppercase tracking-[0.08em]",
                        notice.tone === "rule" ? "text-champagne" : "text-sage-light",
                      )}
                    >
                      {language === "en" ? notice.titleEn : notice.titleId}
                    </p>
                    <p className="text-xs text-chalk/88 leading-relaxed">
                      {language === "en" ? notice.messageEn : notice.messageId}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="p-3.5 sm:p-6 space-y-6 sm:space-y-8 bg-obsidian-surface">
        {/* 1. Wianjana Selector */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-semibold">
              {labUi.wianjanaPanelTitle} · 0{safeIndex + 1}
            </h4>
          </div>

          <div className="grid grid-cols-3 min-[360px]:grid-cols-6 md:grid-cols-9 border-t border-l border-line">
            {WIANJANA_ROWS.flatMap((row) => row.chars).map((char) => {
              const isSelected = activeSyllable.wianjanaId === char.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => handleSelectWianjana(char.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "border-r border-b border-line min-h-[52px] py-2 px-1 sm:py-2.5 sm:px-2 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer",
                    isSelected
                      ? "bg-chalk text-obsidian"
                      : "bg-obsidian-well hover:bg-obsidian-elevated text-chalk",
                  )}
                >
                  <span
                    className={cn(
                      "font-balinese text-2xl leading-tight",
                      isSelected ? "text-obsidian" : "text-champagne",
                    )}
                    lang="ban"
                  >
                    {char.glyph}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      isSelected ? "text-obsidian font-semibold" : "text-graphite",
                    )}
                  >
                    {char.id === "ha" ? "ha/a" : char.id}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Pengangge Suara Selector (Custom SVG icons) */}
        {showSuara && (
          <div className="space-y-3 pt-4 border-t border-line">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-semibold">
              {labUi.suaraPanelTitle} · 0{safeIndex + 1}
            </h4>
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-6 border-t border-l border-line">
              {SUARA_OPTIONS.map((opt) => {
                const isSelected = activeSyllable.suaraId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectSuara(opt.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "border-r border-b border-line p-2.5 sm:p-3 text-left flex flex-col justify-between gap-2 transition-colors cursor-pointer",
                      isSelected
                        ? "bg-chalk text-obsidian"
                        : "bg-obsidian-well hover:bg-obsidian-elevated text-chalk",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <PenganggeGlyph
                        kind={opt.iconKey}
                        className={cn("w-10 h-10", isSelected ? "text-obsidian" : "text-champagne")}
                      />
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold px-1.5 py-0.5 border rounded-[4px]",
                          isSelected
                            ? "border-obsidian/25 text-obsidian"
                            : "border-line text-champagne",
                        )}
                      >
                        {opt.vowel}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold leading-tight">{opt.name}</p>
                      <p
                        className={cn(
                          "text-[11px] leading-snug mt-0.5",
                          isSelected ? "text-obsidian/75" : "text-graphite",
                        )}
                      >
                        {language === "en" ? opt.analogyEn : opt.analogyId}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. Pengangge Tengenan Selector (Custom SVG icons) */}
        {showTengenan && (
          <div className="space-y-3 pt-4 border-t border-line">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-sage-light font-semibold">
              {labUi.tengenanPanelTitle} · 0{safeIndex + 1}
            </h4>
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border-t border-l border-line">
              {TENGENAN_OPTIONS.map((opt) => {
                const isSelected = activeSyllable.tengenanId === opt.id;
                const isLast = safeIndex === syllables.length - 1;
                const blockedMidWord = opt.endOnly && !isLast;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectTengenan(opt.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "border-r border-b border-line p-2.5 sm:p-3 text-left flex flex-col justify-between gap-2 transition-colors cursor-pointer",
                      isSelected
                        ? "bg-sage-light text-obsidian"
                        : blockedMidWord
                          ? "bg-obsidian text-graphite/70 hover:bg-obsidian-elevated"
                          : "bg-obsidian-well hover:bg-obsidian-elevated text-chalk",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <PenganggeGlyph
                        kind={opt.iconKey}
                        className={cn("w-10 h-10", isSelected ? "text-obsidian" : "text-sage-light")}
                      />
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold px-1.5 py-0.5 border rounded-[4px]",
                          isSelected
                            ? "border-obsidian/25 text-obsidian"
                            : "border-line text-sage-light",
                        )}
                      >
                        {opt.coda}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold leading-tight">{opt.name}</p>
                      <p
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-[0.08em] mt-0.5",
                          isSelected ? "text-obsidian/75" : "text-graphite",
                        )}
                      >
                        {language === "en" ? opt.positionEn : opt.positionId}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
