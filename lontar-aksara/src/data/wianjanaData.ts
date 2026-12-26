import type { WianjanaChar, WianjanaRow } from "@/types/curriculum";

export const WIANJANA_DATA: WianjanaChar[] = [
  // Baris 1: Ha - Na - Ca - Ra - Ka
  {
    id: "ha",
    order: 1,
    glyph: "ᬳ",
    unicode: "U+1B33",
    latin: "ha / a",
    phoneticId: "Bunyi 'ha' atau 'a' saja di awal kata",
    phoneticEn: "Sounds like 'ha', or just 'a' at the start of a word",
    analogyId: "seperti 'ha' di hari, atau 'a' di awal kata",
    analogyEn: "like 'ha' in harbor, or soft 'a'",
    row: 1,
    rowLabel: "Ha - Ka",
    noteId:
      "Di awal kata sering dibaca 'a' saja (contohnya 'aku'). Di tengah kata, huruf ini juga dipakai jadi jembatan supaya dua tanda vokal tidak bertumpuk (contoh: 'mai' ditulis ᬫᬳᬶ).",
    noteEn:
      "At the start of a word, people often say it simply as 'a'. In the middle, it separates 'a' from another vowel so marks do not stack (for example, 'mai' becomes ᬫᬳᬶ).",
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
    phoneticId: "Bunyi 'na', langsung lengkap dengan vokal 'a'",
    phoneticEn: "Sounds like 'na' in nap, with 'a' built in",
    analogyId: "seperti 'na' di nasi",
    analogyEn: "like 'na' in nap",
    row: 1,
    rowLabel: "Ha - Ka",
    noteId:
      "Sama seperti huruf 'n' biasa, tapi langsung berbunyi 'na' tanpa perlu ditambah huruf vokal lain.",
    noteEn:
      "Just like an everyday 'n' plus 'a', pronounced 'na' as one full syllable.",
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
    phoneticId: "Bunyi 'ca' seperti di kata cahaya",
    phoneticEn: "Sounds like 'cha' in chart (never 'ka' or 'sa')",
    analogyId: "seperti 'ca' di cahaya",
    analogyEn: "like 'cha' in charm",
    row: 1,
    rowLabel: "Ha - Ka",
    noteId:
      "Selalu dibaca tegas seperti 'c' dalam bahasa Indonesia (cari, kaca), bukan 'k' atau 's' seperti dalam bahasa Inggris.",
    noteEn:
      "Always pronounced like 'ch' in 'chair' plus 'a', never like soft 's' or hard 'k'.",
    sampleWord: {
      glyph: "ᬯᬘᬦ",
      latin: "wacana",
      meaningId: "bacaan / wacana",
      meaningEn: "reading / text",
    },
  },
  {
    id: "ra",
    order: 4,
    glyph: "ᬭ",
    unicode: "U+1B2D",
    latin: "ra",
    phoneticId: "Bunyi 'ra' dengan getaran lidah ringan",
    phoneticEn: "Sounds like a lightly rolled 'ra' in drama",
    analogyId: "seperti 'ra' di rasa",
    analogyEn: "like rolled 'ra' in drama",
    row: 1,
    rowLabel: "Ha - Ka",
    noteId:
      "Ingat, huruf ᬭ tidak boleh dipasangi pepet (ᭂ). Kalau mau menulis bunyi 're' yang lemah, langsung ganti ke Ra Repa (ᬋ).",
    noteEn:
      "Remember: ᬭ never wears pepet (ᭂ). For weak 're', switch to Ra Repa (ᬋ).",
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
    phoneticId: "Bunyi 'ka' seperti di kata kaca",
    phoneticEn: "Sounds like 'ka' in karma",
    analogyId: "seperti 'ka' di kaca",
    analogyEn: "like 'ka' in karma",
    row: 1,
    rowLabel: "Ha - Ka",
    noteId:
      "Salah satu huruf yang paling sering muncul, termasuk kalau berdiri sendiri sebagai kata 'ka' (ke) dalam bahasa Bali.",
    noteEn:
      "One of the most common letters. On its own, it is also the Balinese word 'ka' (to).",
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
    phoneticId: "Bunyi 'da' yang jelas",
    phoneticEn: "Sounds like 'da' in dance",
    analogyId: "seperti 'da' di dada",
    analogyEn: "like 'da' in dance",
    row: 2,
    rowLabel: "Da - La",
    noteId:
      "Bunyinya sama dengan 'da' biasa. Bagian bawahnya membulat agar mudah digores di atas daun lontar tanpa merobek serat daun.",
    noteEn:
      "Plain 'da' sound. Its rounded bottom made it easier to carve on palm leaves without tearing them.",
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
    phoneticId: "Bunyi 'ta' yang tegas",
    phoneticEn: "Sounds like soft 'ta' in pasta",
    analogyId: "seperti 'ta' di taman",
    analogyEn: "like soft 'ta' in pasta",
    row: 2,
    rowLabel: "Da - La",
    noteId:
      "Begitu ditulis polos, ᬢ sudah dibaca 'ta'. Kalau mau jadi 't' mati di akhir kata (seperti di 'sakit'), tambahkan adeg-adeg (᭄).",
    noteEn:
      "On its own, ᬢ reads 'ta', not bare 't'. Add adeg-adeg (᭄) to make a silent ending 't' like in 'sakit'.",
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
    phoneticId: "Bunyi 'sa' biasa seperti di kata satu",
    phoneticEn: "Sounds like 'sa' in salsa",
    analogyId: "seperti 'sa' di satu",
    analogyEn: "like 'sa' in salsa",
    row: 2,
    rowLabel: "Da - La",
    noteId:
      "Ini huruf 'sa' yang paling umum dipakai untuk kata bahasa Bali sehari-hari.",
    noteEn:
      "The everyday 'sa' letter you will see across most Balinese words.",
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
    phoneticId: "Bunyi 'wa' seperti di kata warna",
    phoneticEn: "Sounds like 'wa' in water",
    analogyId: "seperti 'wa' di warna",
    analogyEn: "like 'wa' in water",
    row: 2,
    rowLabel: "Da - La",
    noteId:
      "Selain berbunyi 'wa', huruf ini juga jadi penyambung setelah vokal 'u' supaya tanda vokal tidak bertumpuk (contoh: 'tua' jadi ᬢᬸᬯ 'tuwa').",
    noteEn:
      "Besides 'wa', it helps split vowels after 'u' so marks do not stack (for example, 'tua' becomes ᬢᬸᬯ 'tuwa').",
    sampleWord: {
      glyph: "ᬯᬘᬦ",
      latin: "wacana",
      meaningId: "wacana",
      meaningEn: "text / reading",
    },
  },
  {
    id: "la",
    order: 10,
    glyph: "ᬮ",
    unicode: "U+1B2E",
    latin: "la",
    phoneticId: "Bunyi 'la' seperti di kata lampu",
    phoneticEn: "Sounds like 'la' in lantern",
    analogyId: "seperti 'la' di lampu",
    analogyEn: "like 'la' in lantern",
    row: 2,
    rowLabel: "Da - La",
    noteId:
      "Sama seperti ᬭ (ra), huruf ᬮ tidak boleh diberi pepet (ᭂ). Untuk bunyi 'le' yang lemah, pakai La Lenga (ᬍ).",
    noteEn:
      "Just like ᬭ (ra), ᬮ never wears pepet (ᭂ). For weak 'le', switch to La Lenga (ᬍ).",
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
    phoneticId: "Bunyi 'ma' seperti di kata mata",
    phoneticEn: "Sounds like 'ma' in mango",
    analogyId: "seperti 'ma' di mata",
    analogyEn: "like 'ma' in mango",
    row: 3,
    rowLabel: "Ma - Nga",
    noteId:
      "Beda dari huruf Latin 'm' yang belum berbunyi, ᬫ langsung terbaca utuh 'ma'.",
    noteEn:
      "Unlike Latin 'm' on its own, ᬫ is already the full syllable 'ma'.",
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
    phoneticId: "Bunyi 'ga' keras seperti di kata gajah",
    phoneticEn: "Hard 'ga' as in garden (never 'ja')",
    analogyId: "seperti 'ga' di gajah",
    analogyEn: "like hard 'ga' in garden",
    row: 3,
    rowLabel: "Ma - Nga",
    noteId:
      "Selalu dibaca 'g' keras seperti 'gajah', tidak pernah dibaca 'j' seperti huruf 'g' di kata Inggris 'gem'.",
    noteEn:
      "Always a hard 'g' like in 'go' or 'garden', never soft like the 'g' in 'gem'.",
    sampleWord: {
      glyph: "ᬕᬕᬄ",
      latin: "gagah",
      meaningId: "gagah",
      meaningEn: "strong / sturdy",
    },
  },
  {
    id: "ba",
    order: 13,
    glyph: "ᬩ",
    unicode: "U+1B29",
    latin: "ba",
    phoneticId: "Bunyi 'ba' seperti di kata Bali",
    phoneticEn: "Sounds like 'ba' in Bali",
    analogyId: "seperti 'ba' di Bali",
    analogyEn: "like 'ba' in Bali",
    row: 3,
    rowLabel: "Ma - Nga",
    noteId:
      "Bentuknya mirip ᬫ (ma) dan ᬗ (nga), namun ᬩ punya ciri lekukan terbuka di sisi kanan.",
    noteEn:
      "Looks close to ᬫ (ma) at first glance, so spot ᬩ by its open curve on the right side.",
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
    phoneticId: "Bunyi 'nga' seperti di kata ngopi",
    phoneticEn: "Sounds like 'ng-ah' in sing-along (no hard 'g')",
    analogyId: "seperti 'nga' di ngarai",
    analogyEn: "like 'nga' in sing-along",
    row: 3,
    rowLabel: "Ma - Nga",
    noteId:
      "Satu huruf ini mewakili bunyi 'nga' di awal atau tengah kata. Kalau mau menulis '-ng' mati di akhir kata, jangan pakai ᬗ᭄, pakai cecek (ᬂ).",
    noteEn:
      "A single letter for 'nga' at the start or middle of a word. For '-ng' at the very end, use cecek (ᬂ), not ᬗ᭄.",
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
    phoneticId: "Bunyi 'pa' seperti di kata padi",
    phoneticEn: "Sounds like 'pa' in palm",
    analogyId: "seperti 'pa' di padi",
    analogyEn: "like 'pa' in palm",
    row: 4,
    rowLabel: "Pa - Nya",
    noteId:
      "Bentuknya sederhana dan mudah dikenali. Sering muncul pada kata umum seperti 'pasar' (ᬧᬲᬃ) dan 'padi' (ᬧᬤᬶ).",
    noteEn:
      "Simple shape that is easy to spot in everyday words like 'pasar' (ᬧᬲᬃ) and 'padi' (ᬧᬤᬶ).",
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
    phoneticId: "Bunyi 'ja' seperti di kata jalan",
    phoneticEn: "Sounds like 'ja' in jar",
    analogyId: "seperti 'ja' di jalan",
    analogyEn: "like 'ja' in jasmine",
    row: 4,
    rowLabel: "Pa - Nya",
    noteId:
      "Ciri khasnya ada tiga lengkungan ke atas yang rapi. Cara bacanya persis 'ja' pada kata 'jalan'.",
    noteEn:
      "Spot it by its three upward loops. Sounds just like 'ja' in 'jar'.",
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
    phoneticId: "Bunyi 'ya' seperti di kata yakin",
    phoneticEn: "Sounds like 'ya' in yard",
    analogyId: "seperti 'ya' di yakin",
    analogyEn: "like 'ya' in yard",
    row: 4,
    rowLabel: "Pa - Nya",
    noteId:
      "Selain berbunyi 'ya', huruf ini dipakai memisahkan dua vokal setelah 'i' supaya tanda vokal tidak bertumpuk (contoh: 'biu' jadi ᬩᬶᬬᬸ 'biyu').",
    noteEn:
      "Also works as a bridge after 'i' when two vowels meet (for example, 'biu' becomes ᬩᬶᬬᬸ 'biyu').",
    sampleWord: {
      glyph: "ᬓᬬ",
      latin: "kaya",
      meaningId: "kaya / tenaga",
      meaningEn: "wealth / strength",
    },
  },
  {
    id: "nya",
    order: 18,
    glyph: "ᬜ",
    unicode: "U+1B1C",
    latin: "nya",
    phoneticId: "Bunyi 'nya' seperti di kata nyanyi",
    phoneticEn: "Sounds like 'nya' in canyon",
    analogyId: "seperti 'nya' di nyanyi",
    analogyEn: "like 'nya' in canyon",
    row: 4,
    rowLabel: "Pa - Nya",
    noteId:
      "Ini huruf terakhir dari 18 huruf dasar Wianjana. Satu huruf ini langsung mewakili gabungan bunyi 'ny' dan 'a'.",
    noteEn:
      "The 18th and last base Wianjana letter. One symbol stands for both 'ny' and 'a'.",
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
    labelId: "Baris 1 · Ha - Na - Ca - Ra - Ka",
    labelEn: "Row 1 · Ha - Na - Ca - Ra - Ka",
    chars: WIANJANA_DATA.filter((item) => item.row === 1),
  },
  {
    row: 2,
    labelId: "Baris 2 · Da - Ta - Sa - Wa - La",
    labelEn: "Row 2 · Da - Ta - Sa - Wa - La",
    chars: WIANJANA_DATA.filter((item) => item.row === 2),
  },
  {
    row: 3,
    labelId: "Baris 3 · Ma - Ga - Ba - Nga",
    labelEn: "Row 3 · Ma - Ga - Ba - Nga",
    chars: WIANJANA_DATA.filter((item) => item.row === 3),
  },
  {
    row: 4,
    labelId: "Baris 4 · Pa - Ja - Ya - Nya",
    labelEn: "Row 4 · Pa - Ja - Ya - Nya",
    chars: WIANJANA_DATA.filter((item) => item.row === 4),
  },
];
