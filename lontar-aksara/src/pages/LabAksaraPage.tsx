import { useState } from "react";
import { ArrowLeft, Info } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { AksaraLabBuilder } from "@/components/aksara/AksaraLabBuilder";
import { useLanguage } from "@/context/LanguageContext";
import { LAB_PRESETS, type SyllableInput } from "@/lib/balineseEngine";

interface LabLocationState {
  initialSyllables?: SyllableInput[];
}

export function LabAksaraPage() {
  const { language, content } = useLanguage();
  const { labUi } = content.ui;
  const location = useLocation();

  const [builderKey, setBuilderKey] = useState(0);
  const [syllables, setSyllables] = useState<SyllableInput[]>(() => {
    const state = location.state as LabLocationState | null;
    if (state?.initialSyllables && state.initialSyllables.length > 0) {
      return state.initialSyllables.map((s) => ({ ...s }));
    }
    return LAB_PRESETS[1].syllables.map((s) => ({ ...s }));
  });

  const applyPreset = (presetSyllables: SyllableInput[]) => {
    setSyllables(presetSyllables.map((s) => ({ ...s })));
    setBuilderKey((prev) => prev + 1);
  };

  return (
    <main
      id="main-content"
      className="flex-1 -mt-16 pt-22 sm:pt-28 pb-24 sm:pb-20 text-chalk nv-page-canvas relative"
    >
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-6xl mx-auto"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-4 pb-8 border-b border-line">
          <Link
            to="/"
            state={{ scrollTo: "peta-lontar" }}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-graphite hover:text-chalk transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{content.ui.chapterUi.backToMap}</span>
          </Link>

          <div className="space-y-2.5 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-champagne font-medium">
              {labUi.pageEyebrow}
            </p>
            <h1 className="font-display font-semibold text-[1.75rem] sm:text-4xl md:text-5xl text-chalk tracking-[-0.032em] leading-[1.08]">
              {labUi.pageTitle}
            </h1>
            <p className="text-[15px] sm:text-base text-graphite leading-[1.68]">
              {labUi.pageSubtitle}
            </p>
          </div>
        </div>

        {/* Preset Word Buttons */}
        <div className="space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
            {labUi.presetsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {LAB_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.syllables)}
                className="min-h-11 px-3.5 py-2 border border-line bg-obsidian-surface text-chalk hover:bg-chalk hover:text-obsidian hover:border-chalk rounded-[6px] text-left transition-colors cursor-pointer"
              >
                <span className="font-mono text-xs font-semibold block">
                  {preset.label}
                </span>
                <span className="text-[11px] opacity-75 block">
                  {language === "en" ? preset.meaningEn : preset.meaningId}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Full Mode Guided Syllable Builder */}
        <AksaraLabBuilder
          key={builderKey}
          mode="full"
          syllables={syllables}
          onChange={setSyllables}
        />

        {/* Beginner Scope Notice */}
        <div className="border border-line bg-obsidian-surface rounded-[10px] p-5 flex items-start gap-3">
          <Info className="w-4 h-4 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-chalk">
              {labUi.scopeTitle}
            </h2>
            <p className="text-sm text-graphite leading-relaxed">
              {labUi.scopeBody}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
