import { PenganggeGlyph } from "@/components/aksara/PenganggeGlyph";
import { WIANJANA_ROWS } from "@/data/wianjanaData";
import type {
  Language,
  SuaraChapterContent,
  TengenanChapterContent,
  WianjanaChapterContent,
} from "@/types/curriculum";

function suaraIconKey(id: string): "polos" | "ulu" | "suku" | "taleng" | "taleng_tedong" | "pepet" {
  if (id === "i") return "ulu";
  if (id === "u") return "suku";
  if (id === "e_taleng") return "taleng";
  if (id === "o") return "taleng_tedong";
  if (id === "e_pepet") return "pepet";
  return "polos";
}

function tengenanIconKey(id: string): "surang" | "cecek" | "bisah" | "adeg_adeg" {
  if (id === "ng") return "cecek";
  if (id === "h") return "bisah";
  if (id === "adeg") return "adeg_adeg";
  return "surang";
}

export function WianjanaBlocks({
  chapter,
  language,
}: {
  chapter: WianjanaChapterContent;
  language: Language;
}) {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">{chapter.tataTitiHeading}</h2>
          <p className="text-sm sm:text-base text-graphite">{chapter.tataTitiIntro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-line bg-obsidian-surface rounded-[10px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-line">
          {chapter.writingRules.map((rule, idx) => (
            <div
              key={rule.id}
              className="p-4 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-champagne font-semibold">
                    0{idx + 1}
                  </span>
                  {rule.highlightGlyph && (
                    <span
                      className="font-balinese text-2xl text-champagne bg-obsidian-well px-2.5 py-0.5 border border-line rounded-[4px]"
                      lang="ban"
                    >
                      {rule.highlightGlyph}
                    </span>
                  )}
                </div>
                <h3 className="font-display font-semibold text-xl sm:text-2xl text-chalk leading-snug">
                  {rule.title}
                </h3>
                <p className="text-sm text-graphite leading-relaxed">{rule.description}</p>
              </div>
              {rule.example && (
                <div className="pt-3 border-t border-line">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-balinese text-2xl text-champagne" lang="ban">
                      {rule.example.glyph}
                    </span>
                    <span className="font-mono text-xs font-semibold text-chalk">
                      = {rule.example.latin}
                    </span>
                  </div>
                  <p className="text-xs text-graphite mt-0.5">{rule.example.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="border border-line bg-obsidian-surface rounded-[10px] overflow-hidden">
        <div className="px-5 py-3 border-b border-line bg-obsidian-elevated">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-chalk">
            {chapter.coreMechanism.title}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-6 space-y-2.5 border-b md:border-b-0 md:border-r border-line">
            <span className="inline-block font-mono text-xl px-3 py-1 border border-line bg-obsidian-well text-chalk rounded-[4px]">
              m + a
            </span>
            <p className="text-sm text-chalk/88 leading-relaxed">{chapter.coreMechanism.latinComparison}</p>
          </div>
          <div className="p-6 space-y-2.5 bg-obsidian-well">
            <span
              className="inline-block font-balinese text-2xl px-3 py-0.5 bg-chalk text-obsidian rounded-[4px]"
              lang="ban"
            >
              ᬫ
            </span>
            <p className="text-sm text-chalk/88 leading-relaxed">{chapter.coreMechanism.balineseComparison}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">{chapter.wianjanaHeading}</h2>
        <div className="space-y-4">
          {WIANJANA_ROWS.map((row) => (
            <div key={row.row} className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne font-medium">
                {language === "en" ? row.labelEn : row.labelId}
              </p>
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border-t border-l border-line">
                {row.chars.map((char) => (
                  <div
                    key={char.id}
                    className="border-r border-b border-line bg-obsidian-surface p-3.5 flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold text-chalk block">
                        {char.latin}
                      </span>
                      <span className="text-[11px] text-graphite block leading-snug">
                        {language === "en" ? char.analogyEn : char.analogyId}
                      </span>
                    </div>
                    <span className="font-balinese text-3xl text-champagne shrink-0" lang="ban">
                      {char.glyph}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SuaraBlocks({ chapter }: { chapter: SuaraChapterContent }) {
  return (
    <div className="space-y-12">
      <div className="space-y-3 max-w-3xl">
        <h2 className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">{chapter.introHeading}</h2>
        {chapter.introParagraphs.map((p, idx) => (
          <p key={idx} className="text-base text-chalk/88 leading-relaxed">{p}</p>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="font-display font-semibold text-xl sm:text-2xl leading-snug text-chalk">{chapter.signsHeading}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
          {chapter.signs.map((sign) => (
            <div key={sign.id} className="border-r border-b border-line bg-obsidian-surface p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <PenganggeGlyph kind={suaraIconKey(sign.id)} className="w-12 h-12 text-champagne" />
                <span className="font-mono text-xs font-semibold px-2 py-0.5 border border-line bg-obsidian-well text-champagne rounded-[4px]">
                  {sign.sound}
                </span>
              </div>
              <div>
                <h4 className="font-display font-semibold text-xl sm:text-2xl text-chalk leading-snug">{sign.name}</h4>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-graphite mt-0.5">
                  {sign.unicode} · {sign.position}
                </p>
              </div>
              <p className="text-sm text-graphite leading-relaxed">{sign.description}</p>
              <div className="pt-2 border-t border-line flex items-baseline gap-2.5">
                <span className="font-balinese text-2xl text-champagne" lang="ban">
                  {sign.sampleOnKa.glyph}
                </span>
                <span className="font-mono text-xs font-semibold text-chalk">
                  = {sign.sampleOnKa.latin}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Special Characters Ra Repa & La Lenga */}
      <div className="border border-line bg-obsidian-elevated rounded-[10px] p-4 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="font-display font-semibold text-xl sm:text-2xl leading-snug text-chalk">{chapter.specialCharactersNote.title}</h3>
          <p className="text-sm text-graphite leading-relaxed">{chapter.specialCharactersNote.description}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[chapter.specialCharactersNote.raRepa, chapter.specialCharactersNote.laLenga].map((sp) => (
            <div key={sp.unicode} className="border border-line bg-obsidian-well rounded-[8px] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className="font-balinese text-4xl sm:text-5xl text-champagne w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-obsidian border border-line rounded-[6px] flex items-center justify-center"
                  lang="ban"
                >
                  {sp.glyph}
                </span>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-lg sm:text-2xl text-chalk leading-tight">{sp.name}</p>
                  <p className="font-mono text-[11px] text-graphite mt-1">{sp.unicode}</p>
                </div>
              </div>
              <div className="text-right ml-auto">
                <span className="font-balinese text-2xl text-champagne block" lang="ban">{sp.example.glyph}</span>
                <span className="font-mono text-xs font-semibold text-chalk">{sp.example.latin}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl leading-snug text-chalk">{chapter.rulesHeading}</h3>
        <div className="divide-y divide-line border-y border-line">
          {chapter.rules.map((r) => (
            <div key={r.number} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3">
              <span className="md:col-span-1 font-mono text-xs font-semibold text-champagne">
                0{r.number}
              </span>
              <div className="md:col-span-11 space-y-1.5">
                <h4 className="font-semibold text-base text-chalk">{r.title}</h4>
                <p className="text-sm text-graphite leading-relaxed">{r.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TengenanBlocks({ chapter }: { chapter: TengenanChapterContent }) {
  return (
    <div className="space-y-12">
      <div className="space-y-3 max-w-3xl">
        <h2 className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-chalk">{chapter.introHeading}</h2>
        {chapter.introParagraphs.map((p, idx) => (
          <p key={idx} className="text-base text-chalk/88 leading-relaxed">{p}</p>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border border-line bg-obsidian-surface rounded-[10px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-line">
        {chapter.generalRules.map((rule, idx) => (
          <div key={rule.id} className="p-4 sm:p-6 space-y-3">
            <span className="font-mono text-xs font-semibold text-sage-light">0{idx + 1}</span>
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-chalk leading-snug">{rule.title}</h3>
            <p className="text-sm text-graphite leading-relaxed">{rule.description}</p>
            {rule.example && (
              <div className="pt-3 border-t border-line">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-balinese text-2xl text-champagne" lang="ban">{rule.example.glyph}</span>
                  <span className="font-mono text-xs font-semibold text-chalk">= {rule.example.latin}</span>
                </div>
                <p className="text-xs text-graphite mt-1">{rule.example.explanation}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="font-display font-semibold text-xl sm:text-2xl leading-snug text-chalk">{chapter.signsHeading}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
          {chapter.signs.map((sign) => (
            <div key={sign.id} className="border-r border-b border-line bg-obsidian-surface p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <PenganggeGlyph kind={tengenanIconKey(sign.id)} className="w-12 h-12 text-sage-light" />
                <span className="font-mono text-xs font-semibold px-2 py-0.5 border border-line bg-obsidian-well text-sage-light rounded-[4px]">
                  {sign.sound}
                </span>
              </div>
              <div>
                <h4 className="font-display font-semibold text-xl sm:text-2xl text-chalk leading-snug">{sign.name}</h4>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-champagne mt-0.5">
                  {sign.position}
                </p>
              </div>
              <p className="text-sm text-graphite leading-relaxed">{sign.description}</p>
              <div className="pt-2 border-t border-line flex items-baseline gap-2">
                <span className="font-balinese text-2xl text-champagne" lang="ban">
                  {sign.sampleOnKa.glyph}
                </span>
                <span className="font-mono text-xs font-semibold text-chalk">
                  = {sign.sampleOnKa.latin}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-l-2 border-champagne bg-obsidian-surface rounded-r-[8px] p-4 text-sm text-chalk/88 leading-relaxed">
        {chapter.beginnerScopeNote}
      </div>
    </div>
  );
}
