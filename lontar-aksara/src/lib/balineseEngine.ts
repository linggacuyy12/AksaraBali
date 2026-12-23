import { WIANJANA_DATA } from "@/data/wianjanaData";
import type { WianjanaChar } from "@/types/curriculum";

export type SuaraId = "a" | "i" | "u" | "e_taleng" | "o" | "e_pepet";
export type TengenanId = "none" | "r" | "ng" | "h" | "adeg";

export interface SyllableInput {
  wianjanaId: string;
  suaraId: SuaraId;
  tengenanId: TengenanId;
}

export interface RuleNotice {
  id:
    | "ra_repa"
    | "la_lenga"
    | "adeg_no_vowel"
    | "tengenan_end_only"
    | "prefer_special_tengenan"
    | "taleng_tedong_single";
  titleId: string;
  titleEn: string;
  messageId: string;
  messageEn: string;
  tone: "rule" | "tip";
}

export interface SyllableBreakdown {
  index: number;
  baseGlyph: string;
  baseLatin: string;
  vowelGlyph: string;
  vowelLabel: string;
  tengenanGlyph: string;
  tengenanLabel: string;
  resultGlyph: string;
  resultLatin: string;
  usedSpecialSubstitute: boolean;
}

export interface ComposedWordResult {
  balineseText: string;
  latinText: string;
  breakdowns: SyllableBreakdown[];
  phoneticGuide: {
    id: string;
    en: string;
  };
  activeRules: RuleNotice[];
}

export interface LabPreset {
  id: string;
  label: string;
  meaningId: string;
  meaningEn: string;
  syllables: SyllableInput[];
}

export const MAX_SYLLABLES = 3;

export const UNICODE_SUARA = {
  ulu: "\u1B36", // ᬶ
  suku: "\u1B38", // ᬸ
  taleng: "\u1B3E", // ᬾ
  talengTedong: "\u1B40", // ᭀ (single mandatory codepoint)
  pepet: "\u1B42", // ᭂ
} as const;

export const UNICODE_SPECIAL = {
  raRepa: "\u1B0B", // ᬋ
  laLenga: "\u1B0D", // ᬍ
  guwungMacelek: "\u1B3A", // ᬺ (conjunct Ra Repa)
  gantunganLaLenga: "\u1B3C", // ᬼ (conjunct La Lenga)
} as const;

export const UNICODE_TENGENAN = {
  cecek: "\u1B02", // ᬂ
  surang: "\u1B03", // ᬃ
  bisah: "\u1B04", // ᬄ
  adegAdeg: "\u1B44", // ᭄
} as const;

export const SUARA_OPTIONS: Array<{
  id: SuaraId;
  name: string;
  vowel: string;
  analogyId: string;
  analogyEn: string;
  glyph: string;
  iconKey: "polos" | "ulu" | "suku" | "taleng" | "taleng_tedong" | "pepet";
}> = [
  {
    id: "a",
    name: "Lagna (Polos)",
    vowel: "a",
    analogyId: "seperti 'a' pada mata",
    analogyEn: "like 'a' in palm",
    glyph: "",
    iconKey: "polos",
  },
  {
    id: "i",
    name: "Ulu",
    vowel: "i",
    analogyId: "seperti 'i' pada padi",
    analogyEn: "like 'ee' in see",
    glyph: UNICODE_SUARA.ulu,
    iconKey: "ulu",
  },
  {
    id: "u",
    name: "Suku",
    vowel: "u",
    analogyId: "seperti 'u' pada guru",
    analogyEn: "like 'oo' in moon",
    glyph: UNICODE_SUARA.suku,
    iconKey: "suku",
  },
  {
    id: "e_taleng",
    name: "Taleng",
    vowel: "é",
    analogyId: "seperti 'é' pada saté",
    analogyEn: "like 'é' in café",
    glyph: UNICODE_SUARA.taleng,
    iconKey: "taleng",
  },
  {
    id: "o",
    name: "Taleng Tedong",
    vowel: "o",
    analogyId: "seperti 'o' pada kopi",
    analogyEn: "like 'o' in coffee",
    glyph: UNICODE_SUARA.talengTedong,
    iconKey: "taleng_tedong",
  },
  {
    id: "e_pepet",
    name: "Pepet",
    vowel: "e",
    analogyId: "seperti 'e' pada peta",
    analogyEn: "like 'a' in about",
    glyph: UNICODE_SUARA.pepet,
    iconKey: "pepet",
  },
];

export const TENGENAN_OPTIONS: Array<{
  id: TengenanId;
  name: string;
  coda: string;
  positionId: string;
  positionEn: string;
  glyph: string;
  iconKey: "none" | "surang" | "cecek" | "bisah" | "adeg_adeg";
  endOnly: boolean;
}> = [
  {
    id: "none",
    name: "Tanpa Tengenan",
    coda: "—",
    positionId: "Suku kata terbuka",
    positionEn: "Open syllable",
    glyph: "",
    iconKey: "none",
    endOnly: false,
  },
  {
    id: "r",
    name: "Surang",
    coda: "-r",
    positionId: "Tengah & Akhir",
    positionEn: "Mid & End",
    glyph: UNICODE_TENGENAN.surang,
    iconKey: "surang",
    endOnly: false,
  },
  {
    id: "ng",
    name: "Cecek",
    coda: "-ng",
    positionId: "Akhir Kata",
    positionEn: "End Only",
    glyph: UNICODE_TENGENAN.cecek,
    iconKey: "cecek",
    endOnly: true,
  },
  {
    id: "h",
    name: "Bisah",
    coda: "-h",
    positionId: "Akhir Kata",
    positionEn: "End Only",
    glyph: UNICODE_TENGENAN.bisah,
    iconKey: "bisah",
    endOnly: true,
  },
  {
    id: "adeg",
    name: "Adeg-adeg",
    coda: "mati",
    positionId: "Akhir Kata",
    positionEn: "End Only",
    glyph: UNICODE_TENGENAN.adegAdeg,
    iconKey: "adeg_adeg",
    endOnly: true,
  },
];

export const LAB_PRESETS: LabPreset[] = [
  {
    id: "bali",
    label: "Bali",
    meaningId: "Pulau Bali",
    meaningEn: "Bali island",
    syllables: [
      { wianjanaId: "ba", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "la", suaraId: "i", tengenanId: "none" },
    ],
  },
  {
    id: "kopi",
    label: "Kopi",
    meaningId: "Minuman kopi (U+1B40)",
    meaningEn: "Coffee (single U+1B40)",
    syllables: [
      { wianjanaId: "ka", suaraId: "o", tengenanId: "none" },
      { wianjanaId: "pa", suaraId: "i", tengenanId: "none" },
    ],
  },
  {
    id: "pasar",
    label: "Pasar",
    meaningId: "Pasar (surang -r)",
    meaningEn: "Market (surang -r)",
    syllables: [
      { wianjanaId: "pa", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "sa", suaraId: "a", tengenanId: "r" },
    ],
  },
  {
    id: "rega",
    label: "Rega",
    meaningId: "Harga (Ra Repa ᬋ)",
    meaningEn: "Price (Ra Repa ᬋ)",
    syllables: [
      { wianjanaId: "ra", suaraId: "e_pepet", tengenanId: "none" },
      { wianjanaId: "ga", suaraId: "a", tengenanId: "none" },
    ],
  },
  {
    id: "sawah",
    label: "Sawah",
    meaningId: "Sawah (bisah -h)",
    meaningEn: "Rice field (bisah -h)",
    syllables: [
      { wianjanaId: "sa", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "wa", suaraId: "a", tengenanId: "h" },
    ],
  },
  {
    id: "biu",
    label: "Biu",
    meaningId: "Pisang (sisipan ya)",
    meaningEn: "Banana (ya-glide)",
    syllables: [
      { wianjanaId: "ba", suaraId: "i", tengenanId: "none" },
      { wianjanaId: "ya", suaraId: "u", tengenanId: "none" },
    ],
  },
];

function getWianjana(id: string): WianjanaChar {
  return WIANJANA_DATA.find((c) => c.id === id) ?? WIANJANA_DATA[0];
}

function getConsonantRoot(id: string): string {
  if (id === "ha") return "h";
  if (id.endsWith("a")) return id.slice(0, -1);
  return id;
}

function isEndOnlyTengenan(tengenanId: TengenanId): boolean {
  return tengenanId === "ng" || tengenanId === "h" || tengenanId === "adeg";
}

function getVowelChar(suaraId: SuaraId): string {
  if (suaraId === "i") return "i";
  if (suaraId === "u") return "u";
  if (suaraId === "e_taleng") return "é";
  if (suaraId === "o") return "o";
  if (suaraId === "e_pepet") return "e";
  return "a";
}

function getSuaraGlyph(suaraId: SuaraId): string {
  if (suaraId === "i") return UNICODE_SUARA.ulu;
  if (suaraId === "u") return UNICODE_SUARA.suku;
  if (suaraId === "e_taleng") return UNICODE_SUARA.taleng;
  if (suaraId === "o") return UNICODE_SUARA.talengTedong;
  if (suaraId === "e_pepet") return UNICODE_SUARA.pepet;
  return "";
}

export function canAddSyllable(syllables: SyllableInput[]): {
  allowed: boolean;
  reasonId?: string;
  reasonEn?: string;
} {
  if (syllables.length >= MAX_SYLLABLES) {
    return {
      allowed: false,
      reasonId: `Maksimal ${MAX_SYLLABLES} suku kata pada mode latihan dasar agar bentuk tetap rapi.`,
      reasonEn: `Maximum of ${MAX_SYLLABLES} syllables in basic practice mode to keep words clear.`,
    };
  }
  const last = syllables[syllables.length - 1];
  if (last && isEndOnlyTengenan(last.tengenanId)) {
    const label =
      last.tengenanId === "ng"
        ? "cecek (ᬂ, -ng)"
        : last.tengenanId === "h"
          ? "bisah (ᬄ, -h)"
          : "adeg-adeg (᭄)";
    return {
      allowed: false,
      reasonId: `Pada aturan dasar (tanpa gantungan), ${label} khusus untuk akhir kata. Ubah tengenan suku kata terakhir ke "Tanpa Tengenan" atau "Surang (-r)" untuk menambah suku kata baru.`,
      reasonEn: `In basic rules (without conjuncts), ${label} is reserved for word endings. Switch the last syllable's coda to "None" or "Surang (-r)" before adding another syllable.`,
    };
  }
  return { allowed: true };
}

export function updateSyllable(
  syllables: SyllableInput[],
  index: number,
  patch: Partial<SyllableInput>,
): { next: SyllableInput[]; notice: RuleNotice | null } {
  const current = syllables[index];
  if (!current) return { next: syllables, notice: null };

  const isLast = index === syllables.length - 1;
  let notice: RuleNotice | null = null;
  const updated: SyllableInput = { ...current, ...patch };

  // Rule: End-only tengenan (cecek, bisah, adeg) cannot be placed on non-final syllables
  if (patch.tengenanId && isEndOnlyTengenan(patch.tengenanId) && !isLast) {
    return {
      next: syllables,
      notice: {
        id: "tengenan_end_only",
        titleId: "Tanda Khusus Akhir Kata",
        titleEn: "Word-Final Sign Only",
        messageId:
          "Pada aturan dasar (tanpa gantungan), cecek (ᬂ), bisah (ᬄ), dan adeg-adeg (᭄) hanya boleh dipasang pada suku kata terakhir. Di posisi tengah kata, hanya surang (ᬃ, -r) yang dapat dipakai.",
        messageEn:
          "Under basic rules (without conjuncts), cecek (ᬂ), bisah (ᬄ), and adeg-adeg (᭄) are permitted only on the final syllable. Mid-word, only surang (ᬃ, -r) is allowed.",
        tone: "rule",
      },
    };
  }

  // Rule: Selecting adeg-adeg forces vowel back to polos 'a' (no vowel modifier allowed)
  if (updated.tengenanId === "adeg" && updated.suaraId !== "a") {
    updated.suaraId = "a";
    notice = {
      id: "adeg_no_vowel",
      titleId: "Adeg-adeg Tidak Menerima Vokal",
      titleEn: "Adeg-adeg Clears Vowel Signs",
      messageId:
        "Konsonan mati ber-adeg-adeg (᭄) sudah tidak memiliki vokal, sehingga pengangge suara otomatis dikembalikan ke polos.",
      messageEn:
        "A consonant muted with adeg-adeg (᭄) carries no vowel, so its vowel modifier is automatically reset to unmarked.",
      tone: "rule",
    };
  }

  // Friendly reminder when adeg-adeg is applied to nga/ra/ha
  if (
    !notice &&
    updated.tengenanId === "adeg" &&
    (updated.wianjanaId === "nga" ||
      updated.wianjanaId === "ra" ||
      updated.wianjanaId === "ha")
  ) {
    const rec =
      updated.wianjanaId === "nga"
        ? "cecek (ᬂ)"
        : updated.wianjanaId === "ra"
          ? "surang (ᬃ)"
          : "bisah (ᬄ)";
    notice = {
      id: "prefer_special_tengenan",
      titleId: "Gunakan Tanda Tengenan Khusus",
      titleEn: "Use Dedicated Coda Sign",
      messageId: `Untuk bunyi mati akhir tersebut, aturan Pasang Aksara memakai ${rec} — bukan huruf dasar + adeg-adeg (᭄).`,
      messageEn: `For that closing sound, Balinese Pasang Aksara requires ${rec} instead of a base consonant + adeg-adeg (᭄).`,
      tone: "tip",
    };
  }

  const next = syllables.map((item, i) => (i === index ? updated : item));
  return { next, notice };
}

export function composeWord(syllables: SyllableInput[]): ComposedWordResult {
  const safeSyllables = syllables.slice(0, MAX_SYLLABLES);
  const rulesMap = new Map<RuleNotice["id"], RuleNotice>();
  const breakdowns: SyllableBreakdown[] = [];
  const latinParts: string[] = [];
  const analogyIdParts: string[] = [];
  const analogyEnParts: string[] = [];

  safeSyllables.forEach((raw, index) => {
    const w = getWianjana(raw.wianjanaId);
    const isLast = index === safeSyllables.length - 1;
    const effectiveTengenan: TengenanId =
      !isLast && isEndOnlyTengenan(raw.tengenanId) ? "none" : raw.tengenanId;
    const effectiveSuara: SuaraId =
      effectiveTengenan === "adeg" ? "a" : raw.suaraId;

    const root = getConsonantRoot(w.id);
    const baseRootLatin = index === 0 && w.id === "ha" ? "" : root;

    let resultGlyph = w.glyph;
    let resultLatin = "";
    let vowelGlyph = "";
    let vowelLabel = "polos (a)";
    let usedSpecialSubstitute = false;

    if (effectiveTengenan === "adeg") {
      if (raw.suaraId !== "a") {
        rulesMap.set("adeg_no_vowel", {
          id: "adeg_no_vowel",
          titleId: "Adeg-adeg Tidak Menerima Vokal",
          titleEn: "Adeg-adeg Clears Vowel Signs",
          messageId:
            "Konsonan mati ber-adeg-adeg (᭄) tidak boleh dipasangi pengangge suara, sehingga vokal otomatis kembali ke polos.",
          messageEn:
            "A consonant closed with adeg-adeg (᭄) cannot hold a vowel sign, so the vowel resets to unmarked.",
          tone: "rule",
        });
      }
      resultGlyph = `${w.glyph}${UNICODE_TENGENAN.adegAdeg}`;
      resultLatin = root;
      vowelLabel = "mati";
      if (w.id === "nga" || w.id === "ra" || w.id === "ha") {
        rulesMap.set("prefer_special_tengenan", {
          id: "prefer_special_tengenan",
          titleId: "Gunakan Tengenan Khusus",
          titleEn: "Use Dedicated Coda Sign",
          messageId:
            "Untuk bunyi akhir -ng, -r, dan -h gunakan cecek (ᬂ), surang (ᬃ), atau bisah (ᬄ) alih-alih adeg-adeg (᭄).",
          messageEn:
            "For closing -ng, -r, and -h, use cecek (ᬂ), surang (ᬃ), or bisah (ᬄ) instead of adeg-adeg (᭄).",
          tone: "tip",
        });
      }
    } else if (w.id === "ra" && effectiveSuara === "e_pepet") {
      usedSpecialSubstitute = true;
      vowelGlyph = UNICODE_SUARA.pepet;
      vowelLabel = "pepet → ᬋ";
      resultGlyph = UNICODE_SPECIAL.raRepa;
      resultLatin = "re";
      rulesMap.set("ra_repa", {
        id: "ra_repa",
        titleId: "Substitusi Wajib: Ra Repa (ᬋ)",
        titleEn: "Mandatory Substitute: Ra Repa (ᬋ)",
        messageId:
          "Huruf ᬭ (ra) tidak boleh diberi pepet (ᭂ), sehingga otomatis diganti dengan huruf khusus Ra Repa (ᬋ).",
        messageEn:
          "The letter ᬭ (ra) may never wear pepet (ᭂ), so it automatically becomes Ra Repa (ᬋ).",
        tone: "rule",
      });
    } else if (w.id === "la" && effectiveSuara === "e_pepet") {
      usedSpecialSubstitute = true;
      vowelGlyph = UNICODE_SUARA.pepet;
      vowelLabel = "pepet → ᬍ";
      resultGlyph = UNICODE_SPECIAL.laLenga;
      resultLatin = "le";
      rulesMap.set("la_lenga", {
        id: "la_lenga",
        titleId: "Substitusi Wajib: La Lenga (ᬍ)",
        titleEn: "Mandatory Substitute: La Lenga (ᬍ)",
        messageId:
          "Huruf ᬮ (la) tidak boleh diberi pepet (ᭂ), sehingga otomatis diganti dengan huruf khusus La Lenga (ᬍ).",
        messageEn:
          "The letter ᬮ (la) may never wear pepet (ᭂ), so it automatically becomes La Lenga (ᬍ).",
        tone: "rule",
      });
    } else {
      vowelGlyph = getSuaraGlyph(effectiveSuara);
      const vowelChar = getVowelChar(effectiveSuara);
      vowelLabel =
        effectiveSuara === "a" ? "polos (a)" : vowelChar;
      resultGlyph = `${w.glyph}${vowelGlyph}`;
      resultLatin = `${baseRootLatin}${vowelChar}`;

      if (effectiveSuara === "o") {
        rulesMap.set("taleng_tedong_single", {
          id: "taleng_tedong_single",
          titleId: "Taleng Tedong Satu Kode (U+1B40)",
          titleEn: "Single-Codepoint Taleng Tedong (U+1B40)",
          messageId:
            "Bunyi 'o' memakai satu kode Unicode standar ᭀ (U+1B40) agar tampilan akurat di seluruh peramban.",
          messageEn:
            "The 'o' sound uses the single Unicode standard codepoint ᭀ (U+1B40) for reliable rendering across browsers.",
          tone: "tip",
        });
      }
    }

    let tengenanGlyph = "";
    let tengenanLabel = "";
    if (effectiveTengenan === "r") {
      tengenanGlyph = UNICODE_TENGENAN.surang;
      tengenanLabel = "surang (-r)";
      resultGlyph = `${resultGlyph}${tengenanGlyph}`;
      resultLatin = `${resultLatin}r`;
    } else if (effectiveTengenan === "ng") {
      tengenanGlyph = UNICODE_TENGENAN.cecek;
      tengenanLabel = "cecek (-ng)";
      resultGlyph = `${resultGlyph}${tengenanGlyph}`;
      resultLatin = `${resultLatin}ng`;
    } else if (effectiveTengenan === "h") {
      tengenanGlyph = UNICODE_TENGENAN.bisah;
      tengenanLabel = "bisah (-h)";
      resultGlyph = `${resultGlyph}${tengenanGlyph}`;
      resultLatin = `${resultLatin}h`;
    } else if (effectiveTengenan === "adeg") {
      tengenanGlyph = UNICODE_TENGENAN.adegAdeg;
      tengenanLabel = "adeg-adeg";
    }

    breakdowns.push({
      index,
      baseGlyph: w.glyph,
      baseLatin: w.id === "ha" ? "ha/a" : w.id,
      vowelGlyph,
      vowelLabel,
      tengenanGlyph,
      tengenanLabel,
      resultGlyph,
      resultLatin,
      usedSpecialSubstitute,
    });

    latinParts.push(resultLatin);

    const suaraMeta = SUARA_OPTIONS.find((s) => s.id === effectiveSuara);
    if (effectiveTengenan === "adeg") {
      analogyIdParts.push(`${resultLatin} mati`);
      analogyEnParts.push(`silent ${resultLatin}`);
    } else if (effectiveSuara === "e_taleng" || effectiveSuara === "e_pepet") {
      analogyIdParts.push(
        effectiveSuara === "e_taleng"
          ? `'é' seperti saté`
          : `'e' seperti peta`,
      );
      analogyEnParts.push(
        effectiveSuara === "e_taleng"
          ? `'é' as in café`
          : `'e' as in about`,
      );
    } else if (suaraMeta) {
      analogyIdParts.push(`${resultLatin} (${suaraMeta.vowel})`);
      analogyEnParts.push(`${resultLatin} (${suaraMeta.vowel})`);
    }
  });

  const joinedLatin = latinParts.join("");
  const formattedLatin =
    joinedLatin.length > 0
      ? joinedLatin.charAt(0).toUpperCase() + joinedLatin.slice(1)
      : "";

  return {
    balineseText: breakdowns.map((b) => b.resultGlyph).join(""),
    latinText: formattedLatin,
    breakdowns,
    phoneticGuide: {
      id: analogyIdParts.length > 0 ? `Suku kata: ${latinParts.join(" · ")} — ${analogyIdParts.join(", ")}` : "",
      en: analogyEnParts.length > 0 ? `Syllables: ${latinParts.join(" · ")} — ${analogyEnParts.join(", ")}` : "",
    },
    activeRules: Array.from(rulesMap.values()),
  };
}

/* ---------- Latin → Balinese Name & Phrase Transliterator ---------- */

export const MAX_TRANSLITERATION_LENGTH = 28;

export interface TransliterationToken {
  latin: string;
  glyph: string;
  ruleId?: string;
  ruleEn?: string;
  isSpace?: boolean;
}

export interface TransliterationResult {
  input: string;
  balineseText: string;
  tokens: TransliterationToken[];
  hasAdaptedLetter: boolean;
  notesId: string[];
  notesEn: string[];
}

const SINGLE_CONSONANT_TO_ID: Record<string, string> = {
  h: "ha",
  n: "na",
  c: "ca",
  r: "ra",
  k: "ka",
  d: "da",
  t: "ta",
  s: "sa",
  w: "wa",
  l: "la",
  m: "ma",
  g: "ga",
  b: "ba",
  p: "pa",
  j: "ja",
  y: "ya",
};

const WIANJANA_GLYPH_BY_ID: Record<string, string> = Object.fromEntries(
  WIANJANA_DATA.map((item) => [item.id, item.glyph]),
);

function isAsciiVowel(ch: string | undefined): boolean {
  return ch === "a" || ch === "i" || ch === "u" || ch === "e" || ch === "é" || ch === "è" || ch === "o";
}

function normalizeWordChars(rawWord: string): {
  normalized: string;
  adapted: boolean;
} {
  let adapted = false;
  let out = "";
  for (const ch of rawWord) {
    if (ch === "f" || ch === "v") {
      out += "p";
      adapted = true;
    } else if (ch === "z") {
      out += "j";
      adapted = true;
    } else if (ch === "q") {
      out += "k";
      adapted = true;
    } else if (ch === "x") {
      out += "ks";
      adapted = true;
    } else if (
      isAsciiVowel(ch) ||
      ch in SINGLE_CONSONANT_TO_ID
    ) {
      out += ch;
    }
  }
  return { normalized: out, adapted };
}

function getConjunctLabel(wianjanaId: string): string {
  if (wianjanaId === "ra") return "guwung (-r-)";
  if (wianjanaId === "ya") return "nania (-y-)";
  if (wianjanaId === "wa") return "suku kembung (-w-)";
  if (wianjanaId === "pa") return "gempelan pa";
  if (wianjanaId === "sa") return "gempelan sa";
  return `gantungan ${wianjanaId}`;
}

function transliterateWord(word: string): {
  tokens: TransliterationToken[];
  notesId: Set<string>;
  notesEn: Set<string>;
} {
  const tokens: TransliterationToken[] = [];
  const notesId = new Set<string>();
  const notesEn = new Set<string>();
  let i = 0;

  const isVowelAt = (idx: number) => isAsciiVowel(word[idx]);

  while (i < word.length) {
    // 1. Vowel-initial or vowel-glide syllable (ya after i, wa after u, ha otherwise)
    if (isVowelAt(i)) {
      const v = word[i];
      const prevChar = i > 0 ? word[i - 1] : undefined;
      let glyphBase = WIANJANA_GLYPH_BY_ID.ha;
      let carrierId = "ha penopang";
      let carrierEn = "ha carrier";

      if (prevChar === "i") {
        glyphBase = WIANJANA_GLYPH_BY_ID.ya;
        carrierId = "sisipan ya";
        carrierEn = "ya-glide";
        notesId.add("Pertemuan vokal setelah 'i' disisipi aksara ya (ᬬ) agar tanda vokal tidak menumpuk.");
        notesEn.add("Vowels following 'i' insert ya (ᬬ) so vowel signs never stack.");
      } else if (prevChar === "u") {
        glyphBase = WIANJANA_GLYPH_BY_ID.wa;
        carrierId = "sisipan wa";
        carrierEn = "wa-glide";
        notesId.add("Pertemuan vokal setelah 'u' disisipi aksara wa (ᬯ) agar tanda vokal tidak menumpuk.");
        notesEn.add("Vowels following 'u' insert wa (ᬯ) so vowel signs never stack.");
      }

      const carrierPrefix = prevChar === "i" ? "ya" : prevChar === "u" ? "wa" : "ha";
      let suaraGlyph = "";
      let ruleId: string | undefined = carrierId;
      let ruleEn: string | undefined = carrierEn;

      if (v === "i") {
        suaraGlyph = UNICODE_SUARA.ulu;
        ruleId = `${carrierPrefix} + ulu`;
        ruleEn = `${carrierPrefix} + ulu`;
      } else if (v === "u") {
        suaraGlyph = UNICODE_SUARA.suku;
        ruleId = `${carrierPrefix} + suku`;
        ruleEn = `${carrierPrefix} + suku`;
      } else if (v === "o") {
        suaraGlyph = UNICODE_SUARA.talengTedong;
        ruleId = `${carrierPrefix} + taleng tedong`;
        ruleEn = `${carrierPrefix} + taleng tedong`;
      } else if (v === "é" || v === "è" || (v === "e" && i === word.length - 1)) {
        suaraGlyph = UNICODE_SUARA.taleng;
        ruleId = `${carrierPrefix} + taleng`;
        ruleEn = `${carrierPrefix} + taleng`;
      } else if (v === "e") {
        suaraGlyph = UNICODE_SUARA.pepet;
        ruleId = `${carrierPrefix} + pepet`;
        ruleEn = `${carrierPrefix} + pepet`;
      }

      let syllableLatin = v;
      let syllableGlyph = `${glyphBase}${suaraGlyph}`;
      i += 1;

      // Check immediate coda after vowel-initial syllable
      const coda = consumeCoda(word, i, isVowelAt);
      if (coda) {
        syllableLatin += coda.latin;
        syllableGlyph += coda.glyph;
        if (coda.noteId) notesId.add(coda.noteId);
        if (coda.noteEn) notesEn.add(coda.noteEn);
        ruleId = coda.labelId;
        ruleEn = coda.labelEn;
        i += coda.step;
      }

      tokens.push({ latin: syllableLatin, glyph: syllableGlyph, ruleId, ruleEn });
      continue;
    }

    // 2. Consonant onset or mid-word cluster (longest-first: ny, ng, then single letter)
    const cluster: Array<{ id: string; latin: string }> = [];
    while (i < word.length && !isVowelAt(i)) {
      const pair = word.slice(i, i + 2);
      if (pair === "ny") {
        cluster.push({ id: "nya", latin: "ny" });
        i += 2;
      } else if (pair === "ng") {
        cluster.push({ id: "nga", latin: "ng" });
        i += 2;
      } else if (word[i] in SINGLE_CONSONANT_TO_ID) {
        cluster.push({ id: SINGLE_CONSONANT_TO_ID[word[i]], latin: word[i] });
        i += 1;
      } else {
        i += 1;
      }
    }

    if (cluster.length === 0) {
      continue;
    }

    let specificClusterNoteAdded = false;
    if (cluster.length >= 2) {
      // Talawya homorganic nasal rule: 'n' before 'c' or 'j' uses nya (ᬜ) + gantungan
      for (let k = 0; k < cluster.length - 1; k += 1) {
        const nextId = cluster[k + 1].id;
        if (cluster[k].id === "na" && (nextId === "ca" || nextId === "ja")) {
          cluster[k].id = "nya";
          specificClusterNoteAdded = true;
          notesId.add(
            "Huruf 'n' sebelum 'c'/'j' mengikuti kaidah warga talawya memakai aksara nya (ᬜ) + gantungan.",
          );
          notesEn.add(
            "In Balinese orthography, 'n' before 'c'/'j' uses nya (ᬜ) with a subjoined conjunct.",
          );
        }
      }

      const prefixIds = cluster.slice(0, -1).map((c) => c.id);
      if (prefixIds.includes("nga")) {
        specificClusterNoteAdded = true;
        notesId.add(
          "Bunyi -ng- di tengah kata tidak memakai cecek, melainkan aksara nga (ᬗ) diikuti gantungan huruf berikutnya.",
        );
        notesEn.add(
          "Mid-word -ng- never uses cecek; it uses nga (ᬗ) with the following consonant hanging as a gantungan.",
        );
      }
      if (prefixIds.includes("ha")) {
        specificClusterNoteAdded = true;
        notesId.add(
          "Bunyi -h- di tengah kata tidak memakai bisah, melainkan aksara ha (ᬳ) diikuti gantungan huruf berikutnya.",
        );
        notesEn.add(
          "Mid-word -h- never uses bisah; it uses ha (ᬳ) followed by a conjunct.",
        );
      }
    }

    // If followed by a vowel, form syllable (+ optional coda)
    if (isVowelAt(i)) {
      const v = word[i];
      const isFinalVowel = i === word.length - 1;
      const isTalengE = v === "é" || v === "è" || (v === "e" && isFinalVowel);
      const isPepetE = v === "e" && !isFinalVowel;

      const clusterLatin = cluster.map((c) => c.latin).join("");
      let syllableLatin = `${clusterLatin}${v}`;
      let syllableGlyph = "";
      let ruleId: string | undefined;
      let ruleEn: string | undefined;

      if (cluster.length === 1) {
        const onsetId = cluster[0].id;
        const baseGlyph = WIANJANA_GLYPH_BY_ID[onsetId];
        syllableGlyph = baseGlyph;

        if (onsetId === "ra" && isPepetE) {
          syllableGlyph = UNICODE_SPECIAL.raRepa;
          ruleId = "ra repa";
          ruleEn = "ra repa";
          notesId.add("Suku kata 're' lemah otomatis memakai Ra Repa (ᬋ).");
          notesEn.add("Weak 're' automatically switches to Ra Repa (ᬋ).");
        } else if (onsetId === "la" && isPepetE) {
          syllableGlyph = UNICODE_SPECIAL.laLenga;
          ruleId = "la lenga";
          ruleEn = "la lenga";
          notesId.add("Suku kata 'le' lemah otomatis memakai La Lenga (ᬍ).");
          notesEn.add("Weak 'le' automatically switches to La Lenga (ᬍ).");
        } else if (v === "i") {
          syllableGlyph = `${baseGlyph}${UNICODE_SUARA.ulu}`;
          ruleId = "ulu (i)";
          ruleEn = "ulu (i)";
        } else if (v === "u") {
          syllableGlyph = `${baseGlyph}${UNICODE_SUARA.suku}`;
          ruleId = "suku (u)";
          ruleEn = "suku (u)";
        } else if (v === "o") {
          syllableGlyph = `${baseGlyph}${UNICODE_SUARA.talengTedong}`;
          ruleId = "taleng tedong (o)";
          ruleEn = "taleng tedong (o)";
        } else if (isTalengE) {
          syllableGlyph = `${baseGlyph}${UNICODE_SUARA.taleng}`;
          ruleId = "taleng (é)";
          ruleEn = "taleng (é)";
        } else if (isPepetE) {
          syllableGlyph = `${baseGlyph}${UNICODE_SUARA.pepet}`;
          ruleId = "pepet (e)";
          ruleEn = "pepet (e)";
        }
      } else {
        const lastItem = cluster[cluster.length - 1];
        const prefixGlyph = cluster
          .slice(0, -1)
          .map((c) => WIANJANA_GLYPH_BY_ID[c.id])
          .join(UNICODE_TENGENAN.adegAdeg);

        if (lastItem.id === "ra" && isPepetE) {
          syllableGlyph = `${prefixGlyph}${UNICODE_SPECIAL.guwungMacelek}`;
          ruleId = "guwung macelek";
          ruleEn = "guwung macelek";
          notesId.add(
            "Gugus konsonan diikuti 're' lemah memakai Guwung Macelek (ᬓᬺ).",
          );
          notesEn.add(
            "Consonant clusters before weak 're' use Guwung Macelek (ᬓᬺ).",
          );
        } else if (lastItem.id === "la" && isPepetE) {
          syllableGlyph = `${prefixGlyph}${UNICODE_SPECIAL.gantunganLaLenga}`;
          ruleId = "gantungan la lenga";
          ruleEn = "gantungan la lenga";
          notesId.add(
            "Gugus konsonan diikuti 'le' lemah memakai gantungan La Lenga.",
          );
          notesEn.add(
            "Consonant clusters before weak 'le' use subjoined La Lenga.",
          );
        } else {
          const baseClusterGlyph = cluster
            .map((c) => WIANJANA_GLYPH_BY_ID[c.id])
            .join(UNICODE_TENGENAN.adegAdeg);

          let vowelGlyph = "";
          let vowelLabel = "";
          if (v === "i") {
            vowelGlyph = UNICODE_SUARA.ulu;
            vowelLabel = "ulu (i)";
          } else if (v === "u") {
            vowelGlyph = UNICODE_SUARA.suku;
            vowelLabel = "suku (u)";
          } else if (v === "o") {
            vowelGlyph = UNICODE_SUARA.talengTedong;
            vowelLabel = "taleng tedong (o)";
          } else if (isTalengE) {
            vowelGlyph = UNICODE_SUARA.taleng;
            vowelLabel = "taleng (é)";
          } else if (isPepetE) {
            vowelGlyph = UNICODE_SUARA.pepet;
            vowelLabel = "pepet (e)";
          }

          syllableGlyph = `${baseClusterGlyph}${vowelGlyph}`;
          const conjunctParts = cluster
            .slice(1)
            .map((c) => getConjunctLabel(c.id))
            .join(" + ");
          ruleId = vowelLabel ? `${conjunctParts} + ${vowelLabel}` : conjunctParts;
          ruleEn = ruleId;

          if (!specificClusterNoteAdded) {
            notesId.add(
              "Gugus konsonan di tengah kata dirangkai memakai gantungan/gempelan.",
            );
            notesEn.add(
              "Mid-word consonant clusters are joined using gantungan/gempelan.",
            );
          }
        }
      }

      i += 1;

      const coda = consumeCoda(word, i, isVowelAt);
      if (coda) {
        syllableLatin += coda.latin;
        syllableGlyph += coda.glyph;
        if (coda.noteId) notesId.add(coda.noteId);
        if (coda.noteEn) notesEn.add(coda.noteEn);
        ruleId = ruleId ? `${ruleId} + ${coda.labelId}` : coda.labelId;
        ruleEn = ruleEn ? `${ruleEn} + ${coda.labelEn}` : coda.labelEn;
        i += coda.step;
      }

      tokens.push({ latin: syllableLatin, glyph: syllableGlyph, ruleId, ruleEn });
    } else {
      // End-of-word bare consonant(s)
      if (cluster.length === 1 && cluster[0].id === "nga") {
        tokens.push({
          latin: "ng",
          glyph: UNICODE_TENGENAN.cecek,
          ruleId: "cecek (-ng)",
          ruleEn: "cecek (-ng)",
        });
        notesId.add("Akhiran -ng di ujung kata ditulis dengan cecek.");
        notesEn.add("Word-final -ng is written with cecek.");
      } else if (cluster.length === 1 && cluster[0].id === "ra") {
        tokens.push({
          latin: "r",
          glyph: UNICODE_TENGENAN.surang,
          ruleId: "surang (-r)",
          ruleEn: "surang (-r)",
        });
        notesId.add("Konsonan mati -r ditulis dengan surang.");
        notesEn.add("Silent -r is written with surang.");
      } else if (cluster.length === 1 && cluster[0].id === "ha") {
        tokens.push({
          latin: "h",
          glyph: UNICODE_TENGENAN.bisah,
          ruleId: "bisah (-h)",
          ruleEn: "bisah (-h)",
        });
        notesId.add("Akhiran -h di ujung kata ditulis dengan bisah.");
        notesEn.add("Word-final -h is written with bisah.");
      } else {
        const bareLatin = cluster.map((c) => c.latin).join("");
        const bareGlyph = `${cluster
          .map((c) => WIANJANA_GLYPH_BY_ID[c.id])
          .join(UNICODE_TENGENAN.adegAdeg)}${UNICODE_TENGENAN.adegAdeg}`;
        tokens.push({
          latin: bareLatin,
          glyph: bareGlyph,
          ruleId: "adeg-adeg",
          ruleEn: "adeg-adeg",
        });
        notesId.add("Konsonan mati di akhir kata ditutup adeg-adeg.");
        notesEn.add("Final closing consonant uses adeg-adeg.");
      }
    }
  }

  return { tokens, notesId, notesEn };
}

function consumeCoda(
  word: string,
  index: number,
  isVowelAt: (idx: number) => boolean,
): {
  latin: string;
  glyph: string;
  step: number;
  labelId: string;
  labelEn: string;
  noteId?: string;
  noteEn?: string;
} | null {
  if (index >= word.length) return null;

  // 'ng' strictly at word end -> cecek (mid-word -ng- must use nga + gantungan)
  if (word.slice(index, index + 2) === "ng" && index + 2 === word.length) {
    return {
      latin: "ng",
      glyph: UNICODE_TENGENAN.cecek,
      step: 2,
      labelId: "cecek (-ng)",
      labelEn: "cecek (-ng)",
      noteId: "Akhiran -ng di ujung kata ditulis dengan cecek.",
      noteEn: "Word-final -ng is written with cecek.",
    };
  }

  // 'r' not followed by vowel -> surang (works mid-word like Surya/Kerta and word-final like Pasar)
  if (word[index] === "r" && !isVowelAt(index + 1)) {
    return {
      latin: "r",
      glyph: UNICODE_TENGENAN.surang,
      step: 1,
      labelId: "surang (-r)",
      labelEn: "surang (-r)",
      noteId: "Konsonan mati -r ditulis dengan surang.",
      noteEn: "Silent -r is written with surang.",
    };
  }

  // 'h' strictly at word end -> bisah (mid-word -h- must use ha + conjunct)
  if (word[index] === "h" && index + 1 === word.length) {
    return {
      latin: "h",
      glyph: UNICODE_TENGENAN.bisah,
      step: 1,
      labelId: "bisah (-h)",
      labelEn: "bisah (-h)",
      noteId: "Akhiran -h di ujung kata ditulis dengan bisah.",
      noteEn: "Word-final -h is written with bisah.",
    };
  }

  // Word-final 'ny' -> nya + adeg-adeg
  if (word.slice(index) === "ny") {
    return {
      latin: "ny",
      glyph: `${WIANJANA_GLYPH_BY_ID.nya}${UNICODE_TENGENAN.adegAdeg}`,
      step: 2,
      labelId: "adeg-adeg",
      labelEn: "adeg-adeg",
      noteId: "Konsonan mati di akhir kata ditutup adeg-adeg.",
      noteEn: "Final closing consonant uses adeg-adeg.",
    };
  }

  // Word-final single consonant -> Wianjana + adeg-adeg
  if (index === word.length - 1 && word[index] in SINGLE_CONSONANT_TO_ID) {
    const id = SINGLE_CONSONANT_TO_ID[word[index]];
    return {
      latin: word[index],
      glyph: `${WIANJANA_GLYPH_BY_ID[id]}${UNICODE_TENGENAN.adegAdeg}`,
      step: 1,
      labelId: "adeg-adeg",
      labelEn: "adeg-adeg",
      noteId: "Konsonan mati di akhir kata ditutup adeg-adeg.",
      noteEn: "Final closing consonant uses adeg-adeg.",
    };
  }

  return null;
}

export function transliterateLatinToBalinese(rawInput: string): TransliterationResult {
  const cleaned = rawInput
    .toLowerCase()
    .replace(/[-']/g, " ")
    .replace(/\s+/g, " ")
    .trimStart()
    .slice(0, MAX_TRANSLITERATION_LENGTH);

  const trimmed = cleaned.trim();
  if (!trimmed) {
    return {
      input: "",
      balineseText: "",
      tokens: [],
      hasAdaptedLetter: false,
      notesId: [],
      notesEn: [],
    };
  }

  const words = trimmed.split(" ").filter(Boolean);
  const allTokens: TransliterationToken[] = [];
  const allNotesId = new Set<string>();
  const allNotesEn = new Set<string>();
  let hasAdaptedLetter = false;

  words.forEach((word, wIdx) => {
    const { normalized, adapted } = normalizeWordChars(word);
    if (adapted) hasAdaptedLetter = true;
    if (!normalized) return;

    if (allTokens.length > 0 && wIdx > 0) {
      allTokens.push({ latin: " ", glyph: " ", isSpace: true });
    }

    const res = transliterateWord(normalized);
    allTokens.push(...res.tokens);
    res.notesId.forEach((n) => allNotesId.add(n));
    res.notesEn.forEach((n) => allNotesEn.add(n));
  });

  if (hasAdaptedLetter) {
    allNotesId.add("Huruf serapan (f/v, q, x, z) diselaraskan ke bunyi Wianjana terdekat (p, k, ks, j).");
    allNotesEn.add("Loan letters (f/v, q, x, z) are mapped to the closest Wianjana sounds (p, k, ks, j).");
  }

  return {
    input: rawInput.slice(0, MAX_TRANSLITERATION_LENGTH),
    balineseText: allTokens.map((t) => t.glyph).join(""),
    tokens: allTokens,
    hasAdaptedLetter,
    notesId: Array.from(allNotesId),
    notesEn: Array.from(allNotesEn),
  };
}
