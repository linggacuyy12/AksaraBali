import type { WianjanaChar, WianjanaRow } from "@/types/curriculum";

export const WIANJANA_DATA: WianjanaChar[] = [
  // Baris 1: Ha - Na - Ca - Ra - Ka
  {
    id: "ha",
    order: 1,
    glyph: "ᬳ",
    unicode: "U+1B33",
    latin: "ha / a",
    phoneticId: "[ha] atau [a] halus (sering berbunyi 'a' di awal kata)",
    phoneticEn: "[ha] or glottal [a] (often silent 'h' at word start)",
    analogyId: "seperti 'ha' pada hari, atau 'a' di awal kata",
    analogyEn: "like 'ha' in harbor, or soft 'a' at word start",
    row: 1,
    rowLabel: "Ha – Ka",
    noteId:
      "Di awal kata masyarakat Bali sering melafalkannya sebagai 'a' (contoh: 'aku'), sedangkan di tengah berfungsi menopang dua vokal agar pengangge suara tidak menumpuk (contoh: 'mai' ditulis 'mahi' ᬫᬳᬶ).",
    noteEn:
      "At the start of a word, it is often pronounced simply as 'a'; mid-word, it acts as a vowel bridge between 'a' and another vowel (e.g., 'mai' → ᬫᬳᬶ 'mahi').",
    sampleWord: {
      glyph: "ᬳᬦ",
      latin: "hana / ana",
      meaningId: "ada",
      meaningEn: "there is / exist",
    },
  },
  {
    id: "na",
    order: 2,
    glyph: "ᬦ",
    unicode: "U+1B26",
    latin: "na",
    phoneticId: "[na] konsonan nasal + vokal inheren 'a'",
    phoneticEn: "[na] like 'n' in 'nah' with inherent 'a'",
    analogyId: "seperti 'na' pada nasi",
    analogyEn: "like 'na' in nap",
    row: 1,
    rowLabel: "Ha – Ka",
    noteId:
      "Bunyi 'n' yang diucapkan dengan ujung lidah menyentuh pangkal gigi atas, otomatis berbunyi 'na' tanpa tambahan tanda vokal.",
    noteEn:
      "Dental-alveolar nasal 'n' carrying the built-in 'a' vowel—pronounced 'na' as a complete syllable.",
    sampleWord: {
      glyph: "ᬦᬫ",
      latin: "nama",
      meaningId: "nama",
      meaningEn: "name",
    },
  },
  {
    id: "ca",
    order: 3,
    glyph: "ᬘ",
    unicode: "U+1B18",
    latin: "ca",
    phoneticId: "[tʃa] seperti 'ca' pada cahaya",
    phoneticEn: "[tʃa] like 'cha' in 'chart' (never 'ka' or 'sa')",
    analogyId: "seperti 'ca' pada cahaya",
    analogyEn: "like 'cha' in charm",
    row: 1,
    rowLabel: "Ha – Ka",
    noteId:
      "Selalu dilafalkan tajam seperti 'c' bahasa Indonesia ('cari', 'kaca'), bukan seperti bunyi 'k' atau 's' dalam bahasa Inggris.",
    noteEn:
      "Always pronounced like English 'ch' in 'chair' plus 'a' ('cha'), never soft 's' or hard 'k'.",
    sampleWord: {
      glyph: "ᬯᬘᬦ",
      latin: "wacana",
      meaningId: "wacana / bacaan",
      meaningEn: "discourse / text",
    },
  },
  {
    id: "ra",
    order: 4,
    glyph: "ᬭ",
    unicode: "U+1B2D",
    latin: "ra",
    phoneticId: "[ra] getar lidah ringan + vokal 'a'",
    phoneticEn: "[ra] lightly rolled 'r' + 'a' (like Spanish 'ra')",
    analogyId: "seperti 'ra' pada rasa",
    analogyEn: "like rolled 'ra' in drama",
    row: 1,
    rowLabel: "Ha – Ka",
    noteId:
      "Huruf ᬭ tidak boleh diberi tanda pepet (ᭂ). Untuk bunyi 're' lemah, gunakan huruf khusus ra repa (ᬋ).",
    noteEn:
      "Cannot take the pepet (ᭂ) sign. For the weak schwa 're' sound, Balinese orthography requires ra repa (ᬋ).",
    sampleWord: {
      glyph: "ᬭᬲ",
      latin: "rasa",
      meaningId: "rasa",
      meaningEn: "taste / feeling",
    },
  },
  {
    id: "ka",
    order: 5,
    glyph: "ᬓ",
    unicode: "U+1B13",
    latin: "ka",
    phoneticId: "[ka] konsonan velar tak bersuara + 'a'",
    phoneticEn: "[ka] crisp unaspirated 'k' + 'a' (as in 'karma')",
    analogyId: "seperti 'ka' pada kaca",
    analogyEn: "like 'ka' in karma",
    row: 1,
    rowLabel: "Ha – Ka",
    noteId:
      "Dilafalkan mantap tanpa letupan napas berlebih, menjadi salah satu aksara paling sering dipakai sebagai pangkal kata depan 'ka' (ke).",
    noteEn:
      "Clean, unaspirated 'ka'; also commonly stands alone as the Balinese preposition 'ka' (to).",
    sampleWord: {
      glyph: "ᬓᬘᬫᬢ",
      latin: "kacamata",
      meaningId: "kacamata",
      meaningEn: "eyeglasses",
    },
  },

  // Baris 2: Da - Ta - Sa - Wa - La
  {
    id: "da",
    order: 6,
    glyph: "ᬤ",
    unicode: "U+1B24",
    latin: "da",
    phoneticId: "[da] konsonan bersuara + vokal 'a'",
    phoneticEn: "[da] voiced dental-alveolar 'd' + 'a'",
    analogyId: "seperti 'da' pada dada",
    analogyEn: "like 'da' in dance",
    row: 2,
    rowLabel: "Da – La",
    noteId:
      "Bunyi 'da' yang tegas; bentuk lengkungnya pada bagian bawah tetap membulat agar nyaman digores di atas daun lontar.",
    noteEn:
      "Voiced 'da'; its rounded lower loops reflect centuries of stylus writing on dried palm leaves.",
    sampleWord: {
      glyph: "ᬤᬤ",
      latin: "dada",
      meaningId: "dada",
      meaningEn: "chest",
    },
  },
  {
    id: "ta",
    order: 7,
    glyph: "ᬢ",
    unicode: "U+1B22",
    latin: "ta",
    phoneticId: "[ta] konsonan dental tak bersuara + 'a'",
    phoneticEn: "[ta] crisp unaspirated dental 't' + 'a'",
    analogyId: "seperti 'ta' pada taman",
    analogyEn: "like soft 'ta' in pasta",
    row: 2,
    rowLabel: "Da – La",
    noteId:
      "Satu aksara ᬢ sudah utuh dibaca 'ta', bukan huruf mati 't'. Untuk menjadi 't' mati di akhir kata, perlu ditempeli adeg-adeg (᭄).",
    noteEn:
      "Reads automatically as 'ta', not bare 't'. Only becomes silent-vowel 't' when paired with adeg-adeg (᭄).",
    sampleWord: {
      glyph: "ᬫᬢ",
      latin: "mata",
      meaningId: "mata",
      meaningEn: "eye",
    },
  },
  {
    id: "sa",
    order: 8,
    glyph: "ᬲ",
    unicode: "U+1B32",
    latin: "sa",
    phoneticId: "[sa] bunyi desis 's' + vokal 'a'",
    phoneticEn: "[sa] voiceless 's' in 'sun' + 'a'",
    analogyId: "seperti 'sa' pada satu",
    analogyEn: "like 'sa' in salsa",
    row: 2,
    rowLabel: "Da – La",
    noteId:
      "Merupakan huruf 'sa danti' (sa biasa) untuk kata-kata bahasa Bali sehari-hari maupun serapan umum.",
    noteEn:
      "Standard dental 'sa' used across everyday Balinese vocabulary and basic writing.",
    sampleWord: {
      glyph: "ᬲᬢᬾ",
      latin: "saté",
      meaningId: "sate",
      meaningEn: "satay skewers",
    },
  },
  {
    id: "wa",
    order: 9,
    glyph: "ᬯ",
    unicode: "U+1B2F",
    latin: "wa",
    phoneticId: "[wa] hampiran bibir + vokal 'a'",
    phoneticEn: "[wa] rounded 'w' as in 'water' + 'a'",
    analogyId: "seperti 'wa' pada warna",
    analogyEn: "like 'wa' in water",
    row: 2,
    rowLabel: "Da – La",
    noteId:
      "Selain menjadi suku kata 'wa', aksara ini juga dipakai sebagai penyambung luncuran bunyi setelah vokal 'u' (contoh: 'tua' → ᬢᬸᬯ 'tuwa').",
    noteEn:
      "Beyond 'wa', it serves as the glide consonant after 'u' so vocal signs never stack (e.g., 'tua' → ᬢᬸᬯ 'tuwa').",
    sampleWord: {
      glyph: "ᬯᬘᬦ",
      latin: "wacana",
      meaningId: "wacana",
      meaningEn: "discourse",
    },
  },
  {
    id: "la",
    order: 10,
    glyph: "ᬮ",
    unicode: "U+1B2E",
    latin: "la",
    phoneticId: "[la] konsonan lateral + vokal 'a'",
    phoneticEn: "[la] clear 'l' as in 'lotus' + 'a'",
    analogyId: "seperti 'la' pada lampu",
    analogyEn: "like 'la' in lantern",
    row: 2,
    rowLabel: "Da – La",
    noteId:
      "Sama seperti ᬭ (ra), huruf ᬮ dilarang diberi tanda pepet (ᭂ). Bunyi 'le' lemah wajib memakai huruf la lenga (ᬍ).",
    noteEn:
      "Like ᬭ (ra), ᬮ may never wear pepet (ᭂ); weak 'le' uses the dedicated character la lenga (ᬍ).",
    sampleWord: {
      glyph: "ᬮᬶᬫ",
      latin: "lima",
      meaningId: "lima / tangan",
      meaningEn: "five / hand",
    },
  },

  // Baris 3: Ma - Ga - Ba - Nga
  {
    id: "ma",
    order: 11,
    glyph: "ᬫ",
    unicode: "U+1B2B",
    latin: "ma",
    phoneticId: "[ma] konsonan nasal dwibibir + vokal 'a'",
    phoneticEn: "[ma] bilabial 'm' as in 'mama' + 'a'",
    analogyId: "seperti 'ma' pada mata",
    analogyEn: "like 'ma' in mango",
    row: 3,
    rowLabel: "Ma – Nga",
    noteId:
      "Berbeda dari huruf Latin 'm' yang mati, ᬫ sudah utuh berbunyi suku kata 'ma'.",
    noteEn:
      "Unlike Latin 'm' which is soundless without a vowel, ᬫ already embodies the full syllable 'ma'.",
    sampleWord: {
      glyph: "ᬫᬢ",
      latin: "mata",
      meaningId: "mata",
      meaningEn: "eye",
    },
  },
  {
    id: "ga",
    order: 12,
    glyph: "ᬕ",
    unicode: "U+1B15",
    latin: "ga",
    phoneticId: "[ga] bunyi keras 'g' seperti gajah + 'a'",
    phoneticEn: "[ga] hard 'g' as in 'garden' + 'a' (never 'ja')",
    analogyId: "seperti 'ga' pada gajah",
    analogyEn: "like hard 'ga' in garden",
    row: 3,
    rowLabel: "Ma – Nga",
    noteId:
      "Selalu berbunyi 'g' keras dan bersuara, tidak pernah berbunyi 'j' seperti huruf 'g' pada kata Inggris 'gem'.",
    noteEn:
      "Always a hard 'g' as in 'go' or 'garden'—never soft like the 'g' in 'gem'.",
    sampleWord: {
      glyph: "ᬕᬕᬄ",
      latin: "gagah",
      meaningId: "gagah",
      meaningEn: "gallant / sturdy",
    },
  },
  {
    id: "ba",
    order: 13,
    glyph: "ᬩ",
    unicode: "U+1B29",
    latin: "ba",
    phoneticId: "[ba] konsonan dwibibir bersuara + vokal 'a'",
    phoneticEn: "[ba] voiced 'b' as in 'Bali' + 'a'",
    analogyId: "seperti 'ba' pada Bali",
    analogyEn: "like 'ba' in Bali",
    row: 3,
    rowLabel: "Ma – Nga",
    noteId:
      "Perhatikan kemiripan siluet lengkung dengan ᬫ (ma) dan ᬗ (nga), namun ᬩ memiliki lekukan khas di sisi kanan.",
    noteEn:
      "Shares rounded Balinese palm-leaf strokes with ᬫ (ma), distinguished by its open right curve.",
    sampleWord: {
      glyph: "ᬩᬧ",
      latin: "bapa",
      meaningId: "ayah / bapak",
      meaningEn: "father",
    },
  },
  {
    id: "nga",
    order: 14,
    glyph: "ᬗ",
    unicode: "U+1B17",
    latin: "nga",
    phoneticId: "[ŋa] bunyi sengau 'ng' seperti ngopi + 'a'",
    phoneticEn: "[ŋa] nasal 'ng' as in 'singer' + 'a' (no hard 'g')",
    analogyId: "seperti 'nga' pada ngarai",
    analogyEn: "like 'nga' in sing-along",
    row: 3,
    rowLabel: "Ma – Nga",
    noteId:
      "Satu huruf tunggal untuk bunyi sengau 'nga' di awal atau tengah kata. Untuk bunyi mati '-ng' di akhir kata, jangan pakai ᬗ᭄ melainkan tanda cecek (ᬂ).",
    noteEn:
      "Pronounced like 'ng-ah' in 'sing-along' (never with a hard 'g' like 'finger'). For a final '-ng' coda, use cecek (ᬂ), not ᬗ᭄.",
    sampleWord: {
      glyph: "ᬗᬩ",
      latin: "ngaba",
      meaningId: "membawa",
      meaningEn: "to bring / carry",
    },
  },

  // Baris 4: Pa - Ja - Ya - Nya
  {
    id: "pa",
    order: 15,
    glyph: "ᬧ",
    unicode: "U+1B27",
    latin: "pa",
    phoneticId: "[pa] konsonan dwibibir tak bersuara + 'a'",
    phoneticEn: "[pa] crisp unaspirated 'p' as in 'palm' + 'a'",
    analogyId: "seperti 'pa' pada padi",
    analogyEn: "like 'pa' in palm",
    row: 4,
    rowLabel: "Pa – Nya",
    noteId:
      "Bentuk dasarnya sangat bersih dan sering muncul pada kata umum Bali seperti 'pasar' (ᬧᬲᬃ) dan 'padi' (ᬧᬤᬶ).",
    noteEn:
      "Clean, recognizable stroke appearing in everyday Balinese words like 'pasar' (ᬧᬲᬃ) and 'padi' (ᬧᬤᬶ).",
    sampleWord: {
      glyph: "ᬧᬤᬶ",
      latin: "padi",
      meaningId: "padi",
      meaningEn: "rice paddy",
    },
  },
  {
    id: "ja",
    order: 16,
    glyph: "ᬚ",
    unicode: "U+1B1A",
    latin: "ja",
    phoneticId: "[dʒa] seperti 'ja' pada jalan",
    phoneticEn: "[dʒa] like 'ja' in 'jar'",
    analogyId: "seperti 'ja' pada jalan",
    analogyEn: "like 'ja' in jasmine",
    row: 4,
    rowLabel: "Pa – Nya",
    noteId:
      "Memiliki tiga lengkungan ke atas yang ritmis, dilafalkan lembut dan jelas seperti 'j' pada 'jalan'.",
    noteEn:
      "Features three rhythmic upward curves; pronounced clearly like 'j' in 'jar'.",
    sampleWord: {
      glyph: "ᬚᬮ",
      latin: "jala",
      meaningId: "jala / jaring",
      meaningEn: "fishing net",
    },
  },
  {
    id: "ya",
    order: 17,
    glyph: "ᬬ",
    unicode: "U+1B2C",
    latin: "ya",
    phoneticId: "[ja] semivokal palatal + vokal 'a'",
    phoneticEn: "[ja] 'ya' as in 'yard'",
    analogyId: "seperti 'ya' pada yakin",
    analogyEn: "like 'ya' in yard",
    row: 4,
    rowLabel: "Pa – Nya",
    noteId:
      "Selain berbunyi 'ya', huruf ini wajib disisipkan saat vokal 'i' bertemu vokal lain agar dua pengangge suara tidak menumpuk (contoh: 'biu' → ᬩᬶᬬᬸ 'biyu').",
    noteEn:
      "Also acts as the glide consonant after 'i' when two vowels meet (e.g., 'biu' → ᬩᬶᬬᬸ 'biyu').",
    sampleWord: {
      glyph: "ᬓᬬ",
      latin: "kaya",
      meaningId: "kaya / daya",
      meaningEn: "wealth / strength",
    },
  },
  {
    id: "nya",
    order: 18,
    glyph: "ᬜ",
    unicode: "U+1B1C",
    latin: "nya",
    phoneticId: "[ɲa] bunyi sengau palatal 'ny' seperti nyanyi + 'a'",
    phoneticEn: "[ɲa] palatal 'ny' as in 'canyon' or Spanish 'ñ' + 'a'",
    analogyId: "seperti 'nya' pada nyanyi",
    analogyEn: "like 'nya' in canyon",
    row: 4,
    rowLabel: "Pa – Nya",
    noteId:
      "Aksara penutup dari 18 Wianjana dasar. Satu simbol tunggal mewakili bunyi gabungan 'ny' + 'a'.",
    noteEn:
      "The 18th and final foundational Wianjana consonant—a single character expressing 'ny' + 'a' (as in 'canyon').",
    sampleWord: {
      glyph: "ᬜᬫ",
      latin: "nyama",
      meaningId: "saudara / kerabat",
      meaningEn: "sibling / kin",
    },
  },
];

export const WIANJANA_ROWS: Array<{
  row: WianjanaRow;
  labelId: string;
  labelEn: string;
  chars: WianjanaChar[];
}> = [
  {
    row: 1,
    labelId: "Baris 1 · Ha – Na – Ca – Ra – Ka",
    labelEn: "Row 1 · Ha – Na – Ca – Ra – Ka",
    chars: WIANJANA_DATA.filter((item) => item.row === 1),
  },
  {
    row: 2,
    labelId: "Baris 2 · Da – Ta – Sa – Wa – La",
    labelEn: "Row 2 · Da – Ta – Sa – Wa – La",
    chars: WIANJANA_DATA.filter((item) => item.row === 2),
  },
  {
    row: 3,
    labelId: "Baris 3 · Ma – Ga – Ba – Nga",
    labelEn: "Row 3 · Ma – Ga – Ba – Nga",
    chars: WIANJANA_DATA.filter((item) => item.row === 3),
  },
  {
    row: 4,
    labelId: "Baris 4 · Pa – Ja – Ya – Nya",
    labelEn: "Row 4 · Pa – Ja – Ya – Nya",
    chars: WIANJANA_DATA.filter((item) => item.row === 4),
  },
];
