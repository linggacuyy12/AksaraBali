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

const UNICODE_SUARA = {
  ulu: "\u1B36", // ᬶ
  suku: "\u1B38", // ᬸ
  taleng: "\u1B3E", // ᬾ
  talengTedong: "\u1B40", // ᭀ (single mandatory codepoint)
  pepet: "\u1B42", // ᭂ
} as const;

const UNICODE_PUNCTUATION = {
  carikSiki: "\u1B5E", // ᭞ (koma)
  carikKalih: "\u1B5F", // ᭟ (titik)
} as const;

const UNICODE_AKSARA_SUARA = {
  aKara: "\u1B05", // ᬅ
  iKara: "\u1B07", // ᬇ
  uKara: "\u1B09", // ᬉ
  eKara: "\u1B0F", // ᬏ
  oKara: "\u1B11", // ᬑ
} as const;

const UNICODE_SPECIAL = {
  raRepa: "\u1B0B", // ᬋ
  laLenga: "\u1B0D", // ᬍ
  guwungMacelek: "\u1B3A", // ᬺ (conjunct Ra Repa)
  gantunganLaLenga: "\u1B3C", // ᬼ (conjunct La Lenga)
} as const;

const UNICODE_TENGENAN = {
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
    name: "Polos (a)",
    vowel: "a",
    analogyId: "seperti 'a' di mata",
    analogyEn: "like 'a' in palm",
    glyph: "",
    iconKey: "polos",
  },
  {
    id: "i",
    name: "Ulu",
    vowel: "i",
    analogyId: "seperti 'i' di padi",
    analogyEn: "like 'ee' in see",
    glyph: UNICODE_SUARA.ulu,
    iconKey: "ulu",
  },
  {
    id: "u",
    name: "Suku",
    vowel: "u",
    analogyId: "seperti 'u' di guru",
    analogyEn: "like 'oo' in moon",
    glyph: UNICODE_SUARA.suku,
    iconKey: "suku",
  },
  {
    id: "e_taleng",
    name: "Taleng",
    vowel: "é",
    analogyId: "seperti 'é' di saté",
    analogyEn: "like 'é' in café",
    glyph: UNICODE_SUARA.taleng,
    iconKey: "taleng",
  },
  {
    id: "o",
    name: "Taleng Tedong",
    vowel: "o",
    analogyId: "seperti 'o' di kopi",
    analogyEn: "like 'o' in coffee",
    glyph: UNICODE_SUARA.talengTedong,
    iconKey: "taleng_tedong",
  },
  {
    id: "e_pepet",
    name: "Pepet",
    vowel: "e",
    analogyId: "seperti 'e' di peta",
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
    coda: "-",
    positionId: "Huruf terbuka",
    positionEn: "Open syllable",
    glyph: "",
    iconKey: "none",
    endOnly: false,
  },
  {
    id: "r",
    name: "Surang",
    coda: "-r",
    positionId: "Tengah atau akhir",
    positionEn: "Middle or end",
    glyph: UNICODE_TENGENAN.surang,
    iconKey: "surang",
    endOnly: false,
  },
  {
    id: "ng",
    name: "Cecek",
    coda: "-ng",
    positionId: "Khusus akhir kata",
    positionEn: "End only",
    glyph: UNICODE_TENGENAN.cecek,
    iconKey: "cecek",
    endOnly: true,
  },
  {
    id: "h",
    name: "Bisah",
    coda: "-h",
    positionId: "Khusus akhir kata",
    positionEn: "End only",
    glyph: UNICODE_TENGENAN.bisah,
    iconKey: "bisah",
    endOnly: true,
  },
  {
    id: "adeg",
    name: "Adeg-adeg",
    coda: "mati",
    positionId: "Khusus akhir kata",
    positionEn: "End only",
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
    meaningId: "Kopi (tanda o)",
    meaningEn: "Coffee (o mark)",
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
      reasonId: `Supaya tetap gampang dibaca, lab dasar dibatasi maksimal ${MAX_SYLLABLES} suku kata.`,
      reasonEn: `To keep words easy to read, the basic lab allows up to ${MAX_SYLLABLES} syllables.`,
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
      reasonId: `Pada aturan dasar (tanpa huruf gantung), ${label} hanya boleh di akhir kata. Ubah tanda mati suku kata terakhir ke "Tanpa Tengenan" atau "Surang (-r)" terlebih dahulu untuk menambah suku kata.`,
      reasonEn: `In basic rules (without stacked letters), ${label} only goes at the end of a word. Change the last syllable's ending mark to "None" or "Surang (-r)" before adding another syllable.`,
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
        titleId: "Khusus di Akhir Kata",
        titleEn: "End of Word Only",
        messageId:
          "Di aturan dasar (tanpa huruf gantung), cecek (ᬂ), bisah (ᬄ), dan adeg-adeg (᭄) hanya boleh dipasang di suku kata paling akhir. Di tengah kata, hanya surang (ᬃ, -r) yang boleh dipakai.",
        messageEn:
          "Under basic rules (without stacked letters), cecek (ᬂ), bisah (ᬄ), and adeg-adeg (᭄) only go on the last syllable. Mid-word, only surang (ᬃ, -r) is allowed.",
        tone: "rule",
      },
    };
  }

  // Rule: Selecting adeg-adeg forces vowel back to polos 'a' (no vowel modifier allowed)
  if (updated.tengenanId === "adeg" && updated.suaraId !== "a") {
    updated.suaraId = "a";
    notice = {
      id: "adeg_no_vowel",
      titleId: "Adeg-adeg Tidak Pakai Vokal",
      titleEn: "Adeg-adeg Clears Vowel Marks",
      messageId:
        "Huruf yang sudah dimatikan dengan adeg-adeg (᭄) tidak memiliki vokal lagi, sehingga tanda vokalnya otomatis dikembalikan ke polos.",
      messageEn:
        "A letter silenced by adeg-adeg (᭄) has no vowel left, so its vowel mark is reset to plain.",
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
      titleId: "Pakai Tanda Mati Khusus",
      titleEn: "Use the Special Ending Mark",
      messageId: `Untuk bunyi akhir ini, aturan Aksara Bali langsung memakai ${rec}, bukan huruf dasar ditambah adeg-adeg (᭄).`,
      messageEn: `For this ending sound, Balinese script uses ${rec} directly instead of a base letter plus adeg-adeg (᭄).`,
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
          titleId: "Adeg-adeg Tidak Pakai Vokal",
          titleEn: "Adeg-adeg Clears Vowel Marks",
          messageId:
            "Huruf yang dimatikan dengan adeg-adeg (᭄) tidak boleh diberi tanda vokal, sehingga otomatis dikembalikan ke polos.",
          messageEn:
            "A letter silenced with adeg-adeg (᭄) cannot wear a vowel mark, so it resets to plain.",
          tone: "rule",
        });
      }
      resultGlyph = `${w.glyph}${UNICODE_TENGENAN.adegAdeg}`;
      resultLatin = root;
      vowelLabel = "mati";
      if (w.id === "nga" || w.id === "ra" || w.id === "ha") {
        rulesMap.set("prefer_special_tengenan", {
          id: "prefer_special_tengenan",
          titleId: "Pakai Tanda Mati Khusus",
          titleEn: "Use the Special Ending Mark",
          messageId:
            "Untuk bunyi akhir -ng, -r, dan -h langsung pakai cecek (ᬂ), surang (ᬃ), atau bisah (ᬄ), jangan adeg-adeg (᭄).",
          messageEn:
            "For ending -ng, -r, and -h, use cecek (ᬂ), surang (ᬃ), or bisah (ᬄ) instead of adeg-adeg (᭄).",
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
        titleId: "Otomatis Jadi Ra Repa (ᬋ)",
        titleEn: "Switches to Ra Repa (ᬋ)",
        messageId:
          "Huruf ᬭ (ra) tidak boleh diberi pepet (ᭂ), jadi langsung diganti huruf Ra Repa (ᬋ).",
        messageEn:
          "The letter ᬭ (ra) never wears pepet (ᭂ), so it switches to Ra Repa (ᬋ).",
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
        titleId: "Otomatis Jadi La Lenga (ᬍ)",
        titleEn: "Switches to La Lenga (ᬍ)",
        messageId:
          "Huruf ᬮ (la) tidak boleh diberi pepet (ᭂ), jadi langsung diganti huruf La Lenga (ᬍ).",
        messageEn:
          "The letter ᬮ (la) never wears pepet (ᭂ), so it switches to La Lenga (ᬍ).",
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
          titleId: "Taleng Tedong (Tanda 'o')",
          titleEn: "Taleng Tedong ('o' Mark)",
          messageId:
            "Tanda vokal 'o' (ᭀ) ini langsung mengapit sisi kiri dan kanan huruf sekaligus.",
          messageEn:
            "This 'o' vowel mark (ᭀ) wraps around both the left and right sides of the letter at once.",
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
      id: analogyIdParts.length > 0 ? `Suku kata: ${latinParts.join(" · ")} (${analogyIdParts.join(", ")})` : "",
      en: analogyEnParts.length > 0 ? `Syllables: ${latinParts.join(" · ")} (${analogyEnParts.join(", ")})` : "",
    },
    activeRules: Array.from(rulesMap.values()),
  };
}

/* Latin to Balinese name and phrase transliterator */

export const MAX_TRANSLITERATION_LENGTH = 48;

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
  const rawLetters = rawWord.replace(/[^a-zéè]/g, "");
  if (!rawLetters) {
    return { normalized: "", adapted: false };
  }

  let s = rawLetters;

  // 1. Old Indonesian spelling (Ejaan Lama)
  s = s
    .replace(/oe/g, "u")
    .replace(/dj/g, "j")
    .replace(/tj/g, "c");

  // 2. Spoken loan digraphs (zero lookbehind for older WebKit/iOS compatibility)
  s = s
    .replace(/sy/g, "s")
    .replace(/sh/g, "s")
    .replace(/kh/g, "k")
    .replace(/gh/g, "g")
    .replace(/ph/g, "p")
    .replace(/th/g, "t")
    .replace(/dh/g, "d")
    .replace(/bh/g, "b")
    .replace(/dz/g, "s")
    .replace(/^zh/, "s")
    .replace(/^ts/, "s")
    .replace(/ch(?=$|[^aiueoéèy])/g, "k")
    .replace(/ch/g, "c")
    .replace(/ck/g, "k")
    .replace(/c(?=$|[^aiueoéè])/g, "k");

  // 3. Non-Wianjana single letters mapped to spoken Indonesian/Balinese sounds
  s = s
    .replace(/[fv]/g, "p")
    .replace(/z/g, "s")
    .replace(/q/g, "k")
    .replace(/^x/, "s")
    .replace(/x/g, "ks");

  // 4. Silent double letters (preserve tt for Sanskrit/Balinese Citta/Uttara and ngg for Lingga/Klungkung)
  s = s
    .replace(/([bdfhklmnprsw])\1+/g, "$1")
    .replace(/(n?)g{2,}/g, (_, n: string) => (n ? "ngg" : "g"))
    .replace(/([aiuo])\1+/g, "$1");

  // 5. Vocalic y after consonant when not followed by a vowel (e.g. Rizky -> riski, Fanny -> pani)
  s = s.replace(/([^aiueoéè])y(?=$|[^aiueoéè])/g, "$1i");

  let out = "";
  for (const ch of s) {
    if (isAsciiVowel(ch) || ch in SINGLE_CONSONANT_TO_ID) {
      out += ch;
    }
  }

  return { normalized: out, adapted: out !== rawLetters };
}

function getConjunctLabel(wianjanaId: string): string {
  if (wianjanaId === "ra") return "guwung (-r-)";
  if (wianjanaId === "ya") return "nania (-y-)";
  if (wianjanaId === "wa") return "suku kembung (-w-)";
  if (wianjanaId === "pa") return "gempelan pa";
  if (wianjanaId === "sa") return "gempelan sa";
  return `gantungan ${wianjanaId}`;
}

type ConsonantUnit = { id: string; latin: string };

const JAJAR_SAMBUNG_NOTE_ID =
  "Ditulis dengan pakem Pasang Jajar Sambung (tanpa spasi): huruf mati di akhir kata menyambung ke kata berikutnya memakai gantungan atau gempelan, bukan adeg-adeg di tengah.";
const JAJAR_SAMBUNG_NOTE_EN =
  "Written in Pasang Jajar Sambung style (connected script, no spaces): a closing consonant connects to the next word using gantungan or gempelan instead of a mid-phrase adeg-adeg.";

function transliterateWord(
  word: string,
  incomingCarry: ConsonantUnit[],
  hasNextWord: boolean,
): {
  tokens: TransliterationToken[];
  notesId: Set<string>;
  notesEn: Set<string>;
  trailingCarry: ConsonantUnit[];
} {
  const tokens: TransliterationToken[] = [];
  const notesId = new Set<string>();
  const notesEn = new Set<string>();
  let pendingCarry: ConsonantUnit[] = incomingCarry;
  let trailingCarry: ConsonantUnit[] = [];
  let i = 0;

  const isVowelAt = (idx: number) => isAsciiVowel(word[idx]);

  while (i < word.length) {
    // 1. Vowel-initial or vowel-glide syllable (ya after i, wa after u, ha otherwise)
    if (isVowelAt(i)) {
      const v = word[i];
      const prevChar = i > 0 ? word[i - 1] : undefined;
      const carry = pendingCarry;
      pendingCarry = [];
      let glyphBase = WIANJANA_GLYPH_BY_ID.ha;
      let carrierId = "ha penopang";
      let carrierEn = "ha carrier";

      if (carry.length > 0) {
        const carryPrefixGlyph = carry
          .map((c) => WIANJANA_GLYPH_BY_ID[c.id])
          .join(UNICODE_TENGENAN.adegAdeg);
        glyphBase = `${carryPrefixGlyph}${UNICODE_TENGENAN.adegAdeg}${WIANJANA_GLYPH_BY_ID.ha}`;
        carrierId = "jajar sambung · gantungan ha";
        carrierEn = "jajar sambung · gantungan ha";
        notesId.add(JAJAR_SAMBUNG_NOTE_ID);
        notesEn.add(JAJAR_SAMBUNG_NOTE_EN);
      } else if (prevChar === "i") {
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

      const carrierPrefix =
        carry.length > 0
          ? "jajar sambung · gantungan ha"
          : prevChar === "i"
            ? "ya"
            : prevChar === "u"
              ? "wa"
              : "ha";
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

      const carryLatin = carry.map((c) => c.latin).join("");
      let syllableLatin = carry.length > 0 ? `${carryLatin}·${v}` : v;
      let syllableGlyph = `${glyphBase}${suaraGlyph}`;
      i += 1;

      // Check immediate coda after vowel-initial syllable
      const coda = consumeCoda(word, i, isVowelAt, hasNextWord);
      if (coda) {
        syllableLatin += coda.latin;
        syllableGlyph += coda.glyph;
        if (coda.noteId) notesId.add(coda.noteId);
        if (coda.noteEn) notesEn.add(coda.noteEn);
        ruleId =
          carry.length > 0
            ? `${ruleId} + ${coda.labelId}`
            : coda.labelId;
        ruleEn =
          carry.length > 0
            ? `${ruleEn} + ${coda.labelEn}`
            : coda.labelEn;
        i += coda.step;
      }

      tokens.push({ latin: syllableLatin, glyph: syllableGlyph, ruleId, ruleEn });
      continue;
    }

    // 2. Consonant onset or mid-word cluster (longest-first: ny, ng, then single letter)
    const carry = pendingCarry;
    pendingCarry = [];
    const carryCount = carry.length;
    const carryLatin = carry.map((c) => c.latin).join("");
    const cluster: ConsonantUnit[] = [...carry];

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
    if (carryCount > 0) {
      specificClusterNoteAdded = true;
      notesId.add(JAJAR_SAMBUNG_NOTE_ID);
      notesEn.add(JAJAR_SAMBUNG_NOTE_EN);
    }

    if (cluster.length >= 2) {
      // Intra-word talawya rule: 'n' before 'c' or 'j' uses nya (ᬜ) + gantungan.
      // Start at carryCount so cross-word 'n' + 'c'/'j' keeps na + gantungan.
      for (let k = carryCount; k < cluster.length - 1; k += 1) {
        const nextId = cluster[k + 1].id;
        if (cluster[k].id === "na" && (nextId === "ca" || nextId === "ja")) {
          cluster[k].id = "nya";
          specificClusterNoteAdded = true;
          notesId.add(
            "Huruf 'n' sebelum 'c' atau 'j' dalam Aksara Bali ditulis memakai huruf nya (ᬜ) lalu digantung huruf berikutnya.",
          );
          notesEn.add(
            "In Balinese spelling, 'n' before 'c' or 'j' uses nya (ᬜ) with the next letter hanging below it.",
          );
        }
      }

      const prefixIds = cluster.slice(carryCount, -1).map((c) => c.id);
      if (prefixIds.includes("nga")) {
        specificClusterNoteAdded = true;
        notesId.add(
          "Bunyi -ng- di tengah kata tidak pakai cecek, tapi pakai huruf nga (ᬗ) lalu digantung huruf berikutnya.",
        );
        notesEn.add(
          "Mid-word -ng- never uses cecek. It uses nga (ᬗ) with the next letter hanging underneath.",
        );
      }
      if (prefixIds.includes("ha")) {
        specificClusterNoteAdded = true;
        notesId.add(
          "Bunyi -h- di tengah kata tidak pakai bisah, tapi pakai huruf ha (ᬳ) lalu diikuti huruf gantung.",
        );
        notesEn.add(
          "Mid-word -h- never uses bisah. It uses ha (ᬳ) with the next letter stacked below.",
        );
      }
    }

    // If followed by a vowel, form syllable (+ optional coda)
    if (isVowelAt(i)) {
      const v = word[i];
      const isFinalVowel = i === word.length - 1;
      const isTalengE = v === "é" || v === "è" || (v === "e" && isFinalVowel);
      const isPepetE = v === "e" && !isFinalVowel;

      const localClusterLatin = cluster
        .slice(carryCount)
        .map((c) => c.latin)
        .join("");
      let syllableLatin =
        carryCount > 0
          ? `${carryLatin}·${localClusterLatin}${v}`
          : `${localClusterLatin}${v}`;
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
          ruleId = carryCount > 0 ? "jajar sambung · guwung macelek" : "guwung macelek";
          ruleEn = ruleId;
          notesId.add(
            "Dua huruf mati sebelum 're' lemah memakai tanda Guwung Macelek (ᬓᬺ).",
          );
          notesEn.add(
            "A consonant pair before weak 're' uses Guwung Macelek (ᬓᬺ).",
          );
        } else if (lastItem.id === "la" && isPepetE) {
          syllableGlyph = `${prefixGlyph}${UNICODE_SPECIAL.gantunganLaLenga}`;
          ruleId =
            carryCount > 0
              ? "jajar sambung · gantungan la lenga"
              : "gantungan la lenga";
          ruleEn = ruleId;
          notesId.add(
            "Dua huruf mati sebelum 'le' lemah memakai gantungan La Lenga.",
          );
          notesEn.add(
            "A consonant pair before weak 'le' uses a hanging La Lenga.",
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
          const baseLabel = vowelLabel
            ? `${conjunctParts} + ${vowelLabel}`
            : conjunctParts;
          ruleId = carryCount > 0 ? `jajar sambung · ${baseLabel}` : baseLabel;
          ruleEn = ruleId;

          if (!specificClusterNoteAdded) {
            notesId.add(
              "Dua huruf mati di tengah kata digabung memakai gantungan atau gempelan.",
            );
            notesEn.add(
              "Two consonants together mid-word are stacked using gantungan or gempelan.",
            );
          }
        }
      }

      i += 1;

      const coda = consumeCoda(word, i, isVowelAt, hasNextWord);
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
      if (carryCount === 0 && cluster.length === 1 && cluster[0].id === "nga") {
        tokens.push({
          latin: "ng",
          glyph: UNICODE_TENGENAN.cecek,
          ruleId: "cecek (-ng)",
          ruleEn: "cecek (-ng)",
        });
        notesId.add("Akhiran -ng di ujung kata ditulis dengan cecek.");
        notesEn.add("Word-final -ng is written with cecek.");
      } else if (carryCount === 0 && cluster.length === 1 && cluster[0].id === "ra") {
        tokens.push({
          latin: "r",
          glyph: UNICODE_TENGENAN.surang,
          ruleId: "surang (-r)",
          ruleEn: "surang (-r)",
        });
        notesId.add("Konsonan mati -r ditulis dengan surang.");
        notesEn.add("Silent -r is written with surang.");
      } else if (carryCount === 0 && cluster.length === 1 && cluster[0].id === "ha") {
        tokens.push({
          latin: "h",
          glyph: UNICODE_TENGENAN.bisah,
          ruleId: "bisah (-h)",
          ruleEn: "bisah (-h)",
        });
        notesId.add("Akhiran -h di ujung kata ditulis dengan bisah.");
        notesEn.add("Word-final -h is written with bisah.");
      } else if (hasNextWord) {
        // Nyejeh rule: carry closing consonant(s) into the next word instead of adeg-adeg
        trailingCarry = cluster;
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

  return { tokens, notesId, notesEn, trailingCarry };
}

function consumeCoda(
  word: string,
  index: number,
  isVowelAt: (idx: number) => boolean,
  hasNextWord: boolean,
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

  // In nyejeh style, never emit adeg-adeg when another word follows;
  // let the consonant loop collect it and carry it into the next word.
  if (hasNextWord) {
    return null;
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

const ABBREVIATION_LETTER_MAP: Record<
  string,
  { glyph: string; spoken: string; rule: string }
> = {
  a: { glyph: UNICODE_AKSARA_SUARA.aKara, spoken: "a", rule: "a kara" },
  b: { glyph: "ᬩᬾ", spoken: "bé", rule: "ba + taleng" },
  c: { glyph: "ᬘᬾ", spoken: "cé", rule: "ca + taleng" },
  d: { glyph: "ᬤᬾ", spoken: "dé", rule: "da + taleng" },
  e: { glyph: UNICODE_AKSARA_SUARA.eKara, spoken: "é", rule: "e kara" },
  f: { glyph: `${UNICODE_AKSARA_SUARA.eKara}ᬧ᭄`, spoken: "ep", rule: "e kara + pa mati" },
  g: { glyph: "ᬕᬾ", spoken: "gé", rule: "ga + taleng" },
  h: { glyph: "ᬳ", spoken: "ha", rule: "ha" },
  i: { glyph: UNICODE_AKSARA_SUARA.iKara, spoken: "i", rule: "i kara" },
  j: { glyph: "ᬚᬾ", spoken: "jé", rule: "ja + taleng" },
  k: { glyph: "ᬓ", spoken: "ka", rule: "ka" },
  l: { glyph: `${UNICODE_AKSARA_SUARA.eKara}ᬮ᭄`, spoken: "el", rule: "e kara + la mati" },
  m: { glyph: `${UNICODE_AKSARA_SUARA.eKara}ᬫ᭄`, spoken: "em", rule: "e kara + ma mati" },
  n: { glyph: `${UNICODE_AKSARA_SUARA.eKara}ᬦ᭄`, spoken: "en", rule: "e kara + na mati" },
  o: { glyph: UNICODE_AKSARA_SUARA.oKara, spoken: "o", rule: "o kara" },
  p: { glyph: "ᬧᬾ", spoken: "pé", rule: "pa + taleng" },
  q: { glyph: "ᬓᬶ", spoken: "ki", rule: "ka + ulu" },
  r: { glyph: `${UNICODE_AKSARA_SUARA.eKara}ᬃ`, spoken: "er", rule: "e kara + surang" },
  s: { glyph: `${UNICODE_AKSARA_SUARA.eKara}ᬲ᭄`, spoken: "es", rule: "e kara + sa mati" },
  t: { glyph: "ᬢᬾ", spoken: "té", rule: "ta + taleng" },
  u: { glyph: UNICODE_AKSARA_SUARA.uKara, spoken: "u", rule: "u kara" },
  v: { glyph: "ᬧᬾ", spoken: "pé", rule: "pa + taleng" },
  w: { glyph: "ᬯᬾ", spoken: "wé", rule: "wa + taleng" },
  x: { glyph: `${UNICODE_AKSARA_SUARA.eKara}ᬓ᭄ᬲ᭄`, spoken: "eks", rule: "e kara + ka + sa mati" },
  y: { glyph: "ᬬᬾ", spoken: "yé", rule: "ya + taleng" },
  z: { glyph: "ᬲᬾᬢ᭄", spoken: "set", rule: "sa + taleng + ta mati" },
};

const ALWAYS_ABBREVIATIONS = new Set([
  "ir",
  "dra",
  "sma",
  "bri",
  "bni",
  "bca",
  "bsi",
  "btn",
  "nkri",
  "idn",
  "itb",
  "ugm",
  "dki",
  "rsud",
  "rsia",
  "bumn",
  "bumd",
  "vip",
  "vvip",
  "ceo",
  "cto",
  "cfo",
  "coo",
  "atm",
  "usb",
  "url",
  "pdf",
  "gps",
  "cpu",
  "gpu",
  "asn",
  "pmi",
  "who",
  "usa",
  "html",
  "css",
  "umkm",
  "apbn",
  "apbd",
  "ipb",
  "its",
  "uin",
  "upn",
]);

const UPPER_OR_DOTTED_ABBREVIATIONS = new Set([
  "ui",
  "ri",
  "ai",
  "ac",
  "os",
  "it",
  "ip",
  "id",
  "ud",
  "se",
  "si",
  "ma",
  "uk",
  "eu",
  "un",
  "wa",
  "ig",
  "nu",
  "mu",
]);

const ABBR_NOTE_ID =
  "Singkatan dieja per huruf sesuai ucapannya memakai Aksara Suara (ᬅ, ᬇ, ᬉ, ᬏ, ᬑ), misalnya Mr → ᬏᬫ᭄ᬏᬃ (em-er).";
const ABBR_NOTE_EN =
  "Abbreviations are spelled letter by letter as pronounced using Aksara Suara (ᬅ, ᬇ, ᬉ, ᬏ, ᬑ), e.g. Mr → ᬏᬫ᭄ᬏᬃ (em-er).";

function isAbbreviationPiece(
  rawPiece: string,
  adjacentToPeriod: boolean,
  isEntireInputAllCaps: boolean,
): boolean {
  if (/[éè]/i.test(rawPiece)) return false;
  const lettersOnly = rawPiece.toLowerCase().replace(/[^a-z]/g, "");
  if (lettersOnly.length < 1 || lettersOnly.length > 6) return false;

  // Consonant-only tokens (Mr, Mrs, Dr, Drs, Hj, SMK, SMP, SD, KTP, PLN, Pd, SH, etc.)
  if (!/[aiueo]/.test(lettersOnly)) {
    return true;
  }

  // Single vowel initial adjacent to a period (A., I.B., S.E.) while preserving Balinese "I Made"
  if (lettersOnly.length === 1) {
    return adjacentToPeriod;
  }

  if (ALWAYS_ABBREVIATIONS.has(lettersOnly)) {
    return true;
  }

  if (UPPER_OR_DOTTED_ABBREVIATIONS.has(lettersOnly)) {
    const isAllCapsPiece =
      rawPiece === rawPiece.toUpperCase() && rawPiece !== rawPiece.toLowerCase();
    return adjacentToPeriod || (isAllCapsPiece && !isEntireInputAllCaps);
  }

  return false;
}

function transliterateAbbreviation(rawPiece: string): TransliterationToken[] {
  const lettersOnly = rawPiece.toLowerCase().replace(/[^a-z]/g, "");
  const tokens: TransliterationToken[] = [];
  for (const ch of lettersOnly) {
    const entry = ABBREVIATION_LETTER_MAP[ch];
    if (!entry) continue;
    tokens.push({
      latin: `${ch.toUpperCase()} (${entry.spoken})`,
      glyph: entry.glyph,
      ruleId: `singkatan · ${entry.rule}`,
      ruleEn: `abbr · ${entry.rule}`,
    });
  }
  return tokens;
}

export function transliterateLatinToBalinese(rawInput: string): TransliterationResult {
  const cleanedRaw = rawInput
    .replace(/[-']/g, " ")
    .replace(/\s+/g, " ")
    .trimStart()
    .slice(0, MAX_TRANSLITERATION_LENGTH);

  const trimmedRaw = cleanedRaw.trim();
  if (!trimmedRaw) {
    return {
      input: "",
      balineseText: "",
      tokens: [],
      hasAdaptedLetter: false,
      notesId: [],
      notesEn: [],
    };
  }

  const rawPieces = trimmedRaw.match(/[.,]|[^.,\s]+/g) ?? [];
  const wordPieces = rawPieces.filter((p) => p !== "," && p !== ".");
  const isEntireInputAllCaps =
    wordPieces.length > 1 &&
    wordPieces.every((w) => w === w.toUpperCase() && w !== w.toLowerCase());

  type InputSegment =
    | { kind: "word"; value: string }
    | { kind: "abbr"; value: string }
    | { kind: "comma" }
    | { kind: "period" };

  const segments: InputSegment[] = [];
  let hasAdaptedLetter = false;
  let wordCount = 0;

  for (let i = 0; i < rawPieces.length; i++) {
    const piece = rawPieces[i];
    if (piece === ",") {
      segments.push({ kind: "comma" });
    } else if (piece === ".") {
      segments.push({ kind: "period" });
    } else {
      const adjacentToPeriod =
        rawPieces[i - 1] === "." || rawPieces[i + 1] === ".";
      if (isAbbreviationPiece(piece, adjacentToPeriod, isEntireInputAllCaps)) {
        segments.push({ kind: "abbr", value: piece });
        wordCount += 1;
      } else {
        const { normalized, adapted } = normalizeWordChars(piece.toLowerCase());
        if (adapted) hasAdaptedLetter = true;
        if (normalized) {
          segments.push({ kind: "word", value: normalized });
          wordCount += 1;
        }
      }
    }
  }

  const allTokens: TransliterationToken[] = [];
  const allNotesId = new Set<string>();
  const allNotesEn = new Set<string>();
  let carry: ConsonantUnit[] = [];

  segments.forEach((segment, idx) => {
    if (segment.kind === "comma") {
      carry = [];
      allTokens.push({
        latin: ",",
        glyph: UNICODE_PUNCTUATION.carikSiki,
        ruleId: "carik siki (,)",
        ruleEn: "carik siki (,)",
      });
      allNotesId.add("Tanda koma (,) ditulis memakai carik siki (᭞).");
      allNotesEn.add("Commas (,) are written with carik siki (᭞).");
      return;
    }

    if (segment.kind === "period") {
      carry = [];
      allTokens.push({
        latin: ".",
        glyph: UNICODE_PUNCTUATION.carikKalih,
        ruleId: "carik kalih (.)",
        ruleEn: "carik kalih (.)",
      });
      allNotesId.add("Tanda titik (.) ditulis memakai carik kalih (᭟).");
      allNotesEn.add("Periods (.) are written with carik kalih (᭟).");
      return;
    }

    if (segment.kind === "abbr") {
      carry = [];
      allTokens.push(...transliterateAbbreviation(segment.value));
      allNotesId.add(ABBR_NOTE_ID);
      allNotesEn.add(ABBR_NOTE_EN);
      return;
    }

    const hasNextWord = segments[idx + 1]?.kind === "word";
    const res = transliterateWord(segment.value, carry, hasNextWord);
    allTokens.push(...res.tokens);
    carry = res.trailingCarry;
    res.notesId.forEach((n) => allNotesId.add(n));
    res.notesEn.forEach((n) => allNotesEn.add(n));
  });

  if (wordCount > 1) {
    allNotesId.add(JAJAR_SAMBUNG_NOTE_ID);
    allNotesEn.add(JAJAR_SAMBUNG_NOTE_EN);
  }

  if (hasAdaptedLetter) {
    allNotesId.add("Mengikuti pakem ucap (sakadi ucapan): huruf dan ejaan serapan (mis. z→s, f/v→p, kh/q/ck→k, sh/sy→s, th→t, dh→d, -y→i, huruf kembar) ditulis sesuai bunyi ucapannya.");
    allNotesEn.add("Follows spoken-sound spelling (sakadi ucapan): loan letters and spellings (e.g. z→s, f/v→p, kh/q/ck→k, sh/sy→s, th→t, dh→d, final -y→i, double letters) are written as pronounced.");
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
