import { describe, expect, it } from "vitest";
import { toggleWorkbenchTile } from "@/components/hero/workbenchData";
import {
  MAX_TRANSLITERATION_LENGTH,
  canAddSyllable,
  composeWord,
  transliterateLatinToBalinese,
  updateSyllable,
  type SyllableInput,
} from "@/lib/balineseEngine";

describe("balineseEngine", () => {
  it("substitutes ra + pepet into Ra Repa (ᬋ) for rega", () => {
    const res = composeWord([
      { wianjanaId: "ra", suaraId: "e_pepet", tengenanId: "none" },
      { wianjanaId: "ga", suaraId: "a", tengenanId: "none" },
    ]);
    expect(res.balineseText).toBe("ᬋᬕ");
    expect(res.latinText.toLowerCase()).toBe("rega");
    expect(res.activeRules.some((r) => r.id === "ra_repa")).toBe(true);
  });

  it("substitutes la + pepet into La Lenga (ᬍ) for lega", () => {
    const res = composeWord([
      { wianjanaId: "la", suaraId: "e_pepet", tengenanId: "none" },
      { wianjanaId: "ga", suaraId: "a", tengenanId: "none" },
    ]);
    expect(res.balineseText).toBe("ᬍᬕ");
    expect(res.latinText.toLowerCase()).toBe("lega");
    expect(res.activeRules.some((r) => r.id === "la_lenga")).toBe(true);
  });

  it("uses single Unicode codepoint U+1B40 (ᭀ) for Taleng Tedong in kopi", () => {
    const res = composeWord([
      { wianjanaId: "ka", suaraId: "o", tengenanId: "none" },
      { wianjanaId: "pa", suaraId: "i", tengenanId: "none" },
    ]);
    expect(res.balineseText).toBe("ᬓᭀᬧᬶ");
    expect(res.balineseText.includes("\u1B40")).toBe(true);
    expect(res.balineseText.includes("\u1B3E\u1B35")).toBe(false);
  });

  it("supports surang (-r) at word-final (pasar) and mid-word (kursi)", () => {
    const pasar = composeWord([
      { wianjanaId: "pa", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "sa", suaraId: "a", tengenanId: "r" },
    ]);
    expect(pasar.balineseText).toBe("ᬧᬲᬃ");
    expect(pasar.latinText.toLowerCase()).toBe("pasar");

    const kursi = composeWord([
      { wianjanaId: "ka", suaraId: "u", tengenanId: "r" },
      { wianjanaId: "sa", suaraId: "i", tengenanId: "none" },
    ]);
    expect(kursi.balineseText).toBe("ᬓᬸᬃᬲᬶ");
    expect(kursi.latinText.toLowerCase()).toBe("kursi");
  });

  it("applies bisah (-h) for sawah", () => {
    const res = composeWord([
      { wianjanaId: "sa", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "wa", suaraId: "a", tengenanId: "h" },
    ]);
    expect(res.balineseText).toBe("ᬲᬯᬄ");
    expect(res.latinText.toLowerCase()).toBe("sawah");
  });

  it("applies adeg-adeg (᭄) for kapal", () => {
    const res = composeWord([
      { wianjanaId: "ka", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "pa", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "la", suaraId: "a", tengenanId: "adeg" },
    ]);
    expect(res.balineseText).toBe("ᬓᬧᬮ᭄");
    expect(res.latinText.toLowerCase()).toBe("kapal");
  });

  it("auto-resets vowel to 'a' when selecting adeg-adeg", () => {
    const initial: SyllableInput[] = [
      { wianjanaId: "ka", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "ta", suaraId: "i", tengenanId: "none" },
    ];
    const { next, notice } = updateSyllable(initial, 1, { tengenanId: "adeg" });
    expect(next[1].suaraId).toBe("a");
    expect(next[1].tengenanId).toBe("adeg");
    expect(notice?.id).toBe("adeg_no_vowel");
  });

  it("prevents adding a syllable after cecek, bisah, or adeg-adeg", () => {
    expect(
      canAddSyllable([{ wianjanaId: "pa", suaraId: "a", tengenanId: "ng" }]).allowed,
    ).toBe(false);
    expect(
      canAddSyllable([{ wianjanaId: "sa", suaraId: "a", tengenanId: "h" }]).allowed,
    ).toBe(false);
    expect(
      canAddSyllable([{ wianjanaId: "la", suaraId: "a", tengenanId: "adeg" }]).allowed,
    ).toBe(false);

    expect(
      canAddSyllable([{ wianjanaId: "ka", suaraId: "u", tengenanId: "r" }]).allowed,
    ).toBe(true);
    expect(
      canAddSyllable([{ wianjanaId: "ba", suaraId: "a", tengenanId: "none" }]).allowed,
    ).toBe(true);
  });
});

describe("transliterateLatinToBalinese", () => {
  it("transliterates classic Balinese names accurately", () => {
    expect(transliterateLatinToBalinese("Putu").balineseText).toBe("ᬧᬸᬢᬸ");
    expect(transliterateLatinToBalinese("Made").balineseText).toBe("ᬫᬤᬾ");
    expect(transliterateLatinToBalinese("Nyoman").balineseText).toBe("ᬜᭀᬫᬦ᭄");
    expect(transliterateLatinToBalinese("Ketut").balineseText).toBe("ᬓᭂᬢᬸᬢ᭄");
    expect(transliterateLatinToBalinese("Ayu").balineseText).toBe("ᬳᬬᬸ");
  });

  it("handles surang, bisah, cecek, and internal pepet rules", () => {
    expect(transliterateLatinToBalinese("Surya").balineseText).toBe("ᬲᬸᬃᬬ");
    expect(transliterateLatinToBalinese("Luh").balineseText).toBe("ᬮᬸᬄ");
    expect(transliterateLatinToBalinese("Rahajeng").balineseText).toBe("ᬭᬳᬚᭂᬂ");
    expect(transliterateLatinToBalinese("Kerta").balineseText).toBe("ᬓᭂᬃᬢ");
  });

  it("applies Ra Repa and La Lenga for weak re/le syllables", () => {
    expect(transliterateLatinToBalinese("Rega").balineseText).toBe("ᬋᬕ");
    expect(transliterateLatinToBalinese("Lega").balineseText).toBe("ᬍᬕ");
  });

  it("preserves spaceless nyejeh style for multi-word phrases and adapts loan letters", () => {
    const multi = transliterateLatinToBalinese("Putu Ayu");
    expect(multi.balineseText).toBe("ᬧᬸᬢᬸᬳᬬᬸ");
    expect(multi.balineseText.includes(" ")).toBe(false);

    const adapted = transliterateLatinToBalinese("Fani");
    expect(adapted.hasAdaptedLetter).toBe(true);
    expect(adapted.balineseText).toBe("ᬧᬦᬶ");
  });

  it("inserts ya/wa vowel glides after i and u, keeping ha bridge after a", () => {
    expect(transliterateLatinToBalinese("Biu").balineseText).toBe("ᬩᬶᬬᬸ");
    expect(transliterateLatinToBalinese("Dian").balineseText).toBe("ᬤᬶᬬᬦ᭄");
    expect(transliterateLatinToBalinese("Tua").balineseText).toBe("ᬢᬸᬯ");
    expect(transliterateLatinToBalinese("Mai").balineseText).toBe("ᬫᬳᬶ");
  });

  it("uses nga + gantungan (never cecek) for mid-word -ng- and cecek only at word end", () => {
    const lingga = transliterateLatinToBalinese("Lingga");
    expect(lingga.balineseText).toBe("ᬮᬶᬗ᭄ᬕ");
    expect(lingga.balineseText.includes("\u1B02")).toBe(false);

    expect(transliterateLatinToBalinese("Bangku").balineseText).toBe("ᬩᬗ᭄ᬓᬸ");
    expect(transliterateLatinToBalinese("Bangli").balineseText).toBe("ᬩᬗ᭄ᬮᬶ");
    expect(transliterateLatinToBalinese("Klungkung").balineseText).toBe("ᬓ᭄ᬮᬸᬗ᭄ᬓᬸᬂ");
    expect(transliterateLatinToBalinese("Agung Lingga").balineseText).toBe("ᬳᬕᬸᬂᬮᬶᬗ᭄ᬕ");
  });

  it("uses ha + conjunct (never bisah) for mid-word -h- and bisah only at word end", () => {
    const wahyu = transliterateLatinToBalinese("Wahyu");
    expect(wahyu.balineseText).toBe("ᬯᬳ᭄ᬬᬸ");
    expect(wahyu.balineseText.includes("\u1B04")).toBe(false);

    expect(transliterateLatinToBalinese("Cahya").balineseText).toBe("ᬘᬳ᭄ᬬ");
    expect(transliterateLatinToBalinese("Ngurah").balineseText).toBe("ᬗᬸᬭᬄ");
  });

  it("applies talawya nya, guwung, guwung macelek, and general gantungan rules", () => {
    expect(transliterateLatinToBalinese("Banjar").balineseText).toBe("ᬩᬜ᭄ᬚᬃ");
    expect(transliterateLatinToBalinese("Tanjung").balineseText).toBe("ᬢᬜ᭄ᬚᬸᬂ");
    expect(transliterateLatinToBalinese("Panca").balineseText).toBe("ᬧᬜ᭄ᬘ");
    expect(transliterateLatinToBalinese("Bintang").balineseText).toBe("ᬩᬶᬦ᭄ᬢᬂ");
    expect(transliterateLatinToBalinese("Putra").balineseText).toBe("ᬧᬸᬢ᭄ᬭ");
    expect(transliterateLatinToBalinese("Indra").balineseText).toBe("ᬳᬶᬦ᭄ᬤ᭄ᬭ");
    expect(transliterateLatinToBalinese("Kresna").balineseText).toBe("ᬓᬺᬲ᭄ᬦ");
    expect(transliterateLatinToBalinese("Gusti").balineseText).toBe("ᬕᬸᬲ᭄ᬢᬶ");
  });

  it("supports long full Balinese names up to MAX_TRANSLITERATION_LENGTH (48 chars)", () => {
    expect(MAX_TRANSLITERATION_LENGTH).toBe(48);

    const fullName = "I Gusti Ngurah Made Surya Wijaya Putra";
    const res = transliterateLatinToBalinese(fullName);
    expect(res.input).toBe(fullName);
    expect(res.balineseText.includes(" ")).toBe(false);

    const overLimit = "I Gusti Ngurah Made Surya Wijaya Putra Kertanegara";
    expect(transliterateLatinToBalinese(overLimit).input.length).toBe(48);
  });

  it("writes multi-word names in traditional nyejeh style without mid-phrase adeg-adeg", () => {
    const cases: Array<[string, string]> = [
      ["Nyoman Putu", "ᬜᭀᬫᬦ᭄ᬧᬸᬢᬸ"],
      ["Ketut Made", "ᬓᭂᬢᬸᬢ᭄ᬫᬤᬾ"],
      ["Ketut Ayu", "ᬓᭂᬢᬸᬢ᭄ᬳᬬᬸ"],
      ["Anak Agung", "ᬳᬦᬓ᭄ᬳᬕᬸᬂ"],
      ["Wayan Pratama", "ᬯᬬᬦ᭄ᬧ᭄ᬭᬢᬫ"],
      ["Wayan Rega", "ᬯᬬᬦᬺᬕ"],
      ["Ni Putu Citta Nirima Praban", "ᬦᬶᬧᬸᬢᬸᬘᬶᬢ᭄ᬢᬦᬶᬭᬶᬫᬧ᭄ᬭᬩᬦ᭄"],
      ["Ngurah Made", "ᬗᬸᬭᬄᬫᬤᬾ"],
      ["Pasar Badung", "ᬧᬲᬃᬩᬤᬸᬂ"],
    ];

    for (const [input, expected] of cases) {
      const res = transliterateLatinToBalinese(input);
      expect(res.balineseText).toBe(expected);
      expect(res.balineseText.includes(" ")).toBe(false);

      // No non-final token may end with a bare adeg-adeg (U+1B44)
      for (let i = 0; i < res.tokens.length - 1; i++) {
        expect(res.tokens[i].glyph.endsWith("\u1B44")).toBe(false);
      }
    }
  });

  it("converts commas to carik siki (᭞) and periods to carik kalih (᭟) while closing preceding consonants", () => {
    const cases: Array<[string, string]> = [
      ["Putu.", "ᬧᬸᬢᬸ᭟"],
      ["Putu, Made.", "ᬧᬸᬢᬸ᭞ᬫᬤᬾ᭟"],
      ["Nyoman, Putu.", "ᬜᭀᬫᬦ᭄᭞ᬧᬸᬢᬸ᭟"],
      ["Ketut, Ayu.", "ᬓᭂᬢᬸᬢ᭄᭞ᬳᬬᬸ᭟"],
      ["Anak Agung, Ngurah.", "ᬳᬦᬓ᭄ᬳᬕᬸᬂ᭞ᬗᬸᬭᬄ᭟"],
      ["Ni Putu Citta Nirima Praban.", "ᬦᬶᬧᬸᬢᬸᬘᬶᬢ᭄ᬢᬦᬶᬭᬶᬫᬧ᭄ᬭᬩᬦ᭄᭟"],
    ];

    for (const [input, expected] of cases) {
      const res = transliterateLatinToBalinese(input);
      expect(res.balineseText).toBe(expected);
      expect(res.balineseText.includes(" ")).toBe(false);
    }
  });

  it("adapts non-Balinese names according to spoken sound (sakadi ucapan)", () => {
    const cases: Array<[string, string]> = [
      ["Muhammad Rizki Firmansyah", "ᬫᬸᬳᬫᬤ᭄ᬭᬶᬲ᭄ᬓᬶᬧᬶᬃᬫᬦ᭄ᬲᬄ"],
      ["Rizky", "ᬭᬶᬲ᭄ᬓᬶ"],
      ["Azka", "ᬳᬲ᭄ᬓ"],
      ["Hafiz", "ᬳᬧᬶᬲ᭄"],
      ["Aisyah", "ᬳᬳᬶᬲᬄ"],
      ["Syifa", "ᬲᬶᬧ"],
      ["Khalid", "ᬓᬮᬶᬤ᭄"],
      ["Shinta", "ᬲᬶᬦ᭄ᬢ"],
      ["Thomas", "ᬢᭀᬫᬲ᭄"],
      ["Ridho", "ᬭᬶᬤᭀ"],
      ["Sophia", "ᬲᭀᬧᬶᬬ"],
      ["Vicky", "ᬧᬶᬓᬶ"],
      ["Fanny", "ᬧᬦᬶ"],
      ["Raffi", "ᬭᬧᬶ"],
      ["Azzam", "ᬳᬲᬫ᭄"],
      ["Christian", "ᬓ᭄ᬭᬶᬲ᭄ᬢᬶᬬᬦ᭄"],
      ["Achmad", "ᬳᬓ᭄ᬫᬤ᭄"],
      ["Victor", "ᬧᬶᬓ᭄ᬢᭀᬃ"],
      ["Soekarno", "ᬲᬸᬓᬃᬦᭀ"],
      ["Luthfi", "ᬮᬸᬢ᭄ᬧᬶ"],
      ["Azhar", "ᬳᬲ᭄ᬳᬃ"],
    ];

    for (const [input, expected] of cases) {
      const res = transliterateLatinToBalinese(input);
      expect(res.balineseText, `Failed for "${input}"`).toBe(expected);
      expect(res.hasAdaptedLetter, `Expected adapted flag for "${input}"`).toBe(true);
    }
  });

  it("spells abbreviations and initials using Aksara Suara as pronounced", () => {
    const cases: Array<[string, string]> = [
      ["Mr", "ᬏᬫ᭄ᬏᬃ"],
      ["Mr. Lingga", "ᬏᬫ᭄ᬏᬃ᭟ᬮᬶᬗ᭄ᬕ"],
      ["Mr Putu", "ᬏᬫ᭄ᬏᬃᬧᬸᬢᬸ"],
      ["Mrs. Ayu", "ᬏᬫ᭄ᬏᬃᬏᬲ᭄᭟ᬳᬬᬸ"],
      ["Dr. Made", "ᬤᬾᬏᬃ᭟ᬫᬤᬾ"],
      ["Drs. Ketut", "ᬤᬾᬏᬃᬏᬲ᭄᭟ᬓᭂᬢᬸᬢ᭄"],
      ["Dra. Sari", "ᬤᬾᬏᬃᬅ᭟ᬲᬭᬶ"],
      ["Ir. Soekarno", "ᬇᬏᬃ᭟ᬲᬸᬓᬃᬦᭀ"],
      ["Hj. Aisyah", "ᬳᬚᬾ᭟ᬳᬳᬶᬲᬄ"],
      ["A.A. Ngurah", "ᬅ᭟ᬅ᭟ᬗᬸᬭᬄ"],
      ["I.B. Putra", "ᬇ᭟ᬩᬾ᭟ᬧᬸᬢ᭄ᬭ"],
      ["Putu, S.Pd.", "ᬧᬸᬢᬸ᭞ᬏᬲ᭄᭟ᬧᬾᬤᬾ᭟"],
      ["Made, S.H.", "ᬫᬤᬾ᭞ᬏᬲ᭄᭟ᬳ᭟"],
      ["Ayu, S.E.", "ᬳᬬᬸ᭞ᬏᬲ᭄᭟ᬏ᭟"],
      ["SMK", "ᬏᬲ᭄ᬏᬫ᭄ᬓ"],
      ["SMA", "ᬏᬲ᭄ᬏᬫ᭄ᬅ"],
      ["SMP", "ᬏᬲ᭄ᬏᬫ᭄ᬧᬾ"],
      ["SD", "ᬏᬲ᭄ᬤᬾ"],
      ["IDN", "ᬇᬤᬾᬏᬦ᭄"],
      ["NKRI", "ᬏᬦ᭄ᬓᬏᬃᬇ"],
      ["BRI", "ᬩᬾᬏᬃᬇ"],
      ["KTP", "ᬓᬢᬾᬧᬾ"],
      ["PLN", "ᬧᬾᬏᬮ᭄ᬏᬦ᭄"],
      ["Ph.D", "ᬧᬾᬳ᭟ᬤᬾ"],
    ];

    for (const [input, expected] of cases) {
      const res = transliterateLatinToBalinese(input);
      expect(res.balineseText, `Failed for "${input}"`).toBe(expected);
    }

    // Balinese prefix "I" without period stays ᬳᬶ (not Aksara Suara)
    expect(transliterateLatinToBalinese("I Made").balineseText).toBe("ᬳᬶᬫᬤᬾ");
    // All-caps full normal names do not misfire as 2-letter abbreviations
    expect(transliterateLatinToBalinese("NI PUTU CITTA").balineseText).toBe(
      "ᬦᬶᬧᬸᬢᬸᬘᬶᬢ᭄ᬢ",
    );
  });
});

describe("toggleWorkbenchTile", () => {
  it("replaces mutually exclusive suara tiles instead of stacking them", () => {
    const start = ["ba", "la", "ulu"];
    expect(toggleWorkbenchTile(start, "suku")).toEqual(["ba", "la", "suku"]);
    expect(toggleWorkbenchTile(["ba", "la", "suku"], "suku")).toEqual(["ba", "la"]);
  });

  it("caps selected wianjana tiles at MAX_SYLLABLES while allowing toggle-off", () => {
    const full = ["ba", "sa", "ka", "ra"];
    expect(toggleWorkbenchTile(full, "la")).toEqual(full);
    expect(toggleWorkbenchTile(full, "ba")).toEqual(["sa", "ka", "ra"]);
  });
});
