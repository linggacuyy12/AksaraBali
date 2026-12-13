import type { CurriculumContent } from "@/types/curriculum";

export const enContent: CurriculumContent = {
  language: "en",
  ui: {
    brand: {
      name: "Navaksara",
      tagline: "Modern Balinese Heritage",
      competitionContext: "IDN Bogor International Web Competition",
    },
    nav: {
      home: "Home",
      lontarMap: "Lontar Map",
      finalExam: "Lontar Exam",
      progressLabel: "Mastery Progress",
      languageLabel: "Language",
    },
    hero: {
      eyebrow: "Interactive Balinese Script Platform",
      headline: "Read a Thousand Years of Living Palm-Leaf Heritage",
      subheadline:
        "Discover Balinese script from 8th-century clay stupikas to modern public signage—mastering its 18 Wianjana syllables, vocal modifiers, and coda signs with clear phonetic guides and zero locked chapters.",
      ctaPrimary: "Explore the Lontar",
      ctaSecondary: "Jump to Final Exam",
      openAccessNote:
        "No sign-in & zero paywalls or locks — all 5 Lontar blades are open from the very first click.",
    },
    levelSelector: {
      heading: "Choose Your Learning Vantage Point",
      subheading:
        "Every chapter remains open at all times. Pick your background to highlight the Lontar blades tailored to your pace.",
      options: {
        beginner: {
          title: "Beginner",
          badge: "Start at the Roots",
          description:
            "New to Balinese script and eager to explore its cultural story, syllable logic, and 18 foundational letters from scratch.",
          recommendation: "Recommended starting point: Blades 01, 02 & 03",
        },
        intermediate: {
          title: "Intermediate",
          badge: "Refine Vowels & Codas",
          description:
            "Already familiar with Ha–Na–Ca–Ra–Ka and ready to master vocal diacritics and silent-ending rules.",
          recommendation: "Recommended focus: Blades 03 & 04",
        },
        explorer: {
          title: "Quick Practice",
          badge: "Open Access / Judges",
          description:
            "Reviewing the complete curriculum at a glance or testing your ability to read real Balinese street and temple signs right away.",
          recommendation: "Recommended direct test: Blade 05 (Lontar Exam)",
        },
      },
    },
    lontarMap: {
      heading: "The Hanging Lontar Map",
      subheading:
        "Five palm-leaf manuscript blades bound by traditional cord—guiding you from a millennium of script evolution to reading real-world Balinese sentences.",
      desktopHint:
        "Gently hover or drag any lontar blade and the Pis Bolong to feel their natural poise.",
      mobileHint:
        "Scroll smoothly or tap any blade to open its chapter directly.",
      statusCompleted: "Completed",
      statusOpen: "Open",
      recommendedTag: "Recommended for you",
      minutesUnit: "min",
      openBladeAction: "Open Blade",
    },
    chapterUi: {
      backToMap: "Back to Lontar Map",
      nextChapter: "Continue to Next Chapter",
      prevChapter: "Previous Chapter",
      goToFinalQuiz: "Proceed to Lontar Exam (Blade 05)",
      markCompleted: "Mark Chapter Complete",
      completedBadge: "Chapter Completed",
      phoneticLabel: "Pronunciation Guide",
      exampleLabel: "Examples",
      ruleLabel: "Rule",
      publicSignLabel: "Everyday Balinese Signage",
      chapterIndicator: "Blade",
      coreMaterialHeading: "Core Material",
      implementationHeading: "Real-World Public Signage",
      positionMiddleAndEnd: "Mid-Word & Word-Final",
      positionEndOnly: "Word-Final Only",
      tapVowelHint: "Select any vowel modifier below to reshape the base letter's sound live.",
      tapTengenanHint: "Select a tengenan sign below to see how it closes a syllable.",
      baseLetterLabel: "Base Consonant",
      selectLetterHint: "Select any letter to inspect its phonetics, Unicode codepoint, and sample word.",
      ruleWarningRaLa: "Mandatory Rule: ᬭ (ra) and ᬮ (la) may never wear pepet (ᭂ), so they automatically switch to the dedicated glyph shown above.",
    },
    quizUi: {
      questionOf: "Question",
      checkAnswer: "Check Answer",
      nextQuestion: "Next Question",
      finishQuiz: "Complete Quiz",
      retryQuiz: "Retake Quiz",
      inputPlaceholder: "Type the Latin reading (phonetic spelling)...",
      correctFeedback: "Spot on!",
      incorrectFeedback: "Not quite — here is why:",
      hintLabel: "Phonetic Hint",
      scoreLabel: "Score",
      chapterCompletedToast:
        "Chapter marked complete and saved automatically in your browser.",
      chapterQuizDoneHeading: "Chapter Quiz Complete",
      wrongReviewHeading: "Questions to Review",
      yourAnswerLabel: "Your Answer",
      correctAnswerLabel: "Correct Answer",
      noMistakes: "Flawless! You answered every question on the Lontar Exam correctly.",
      totalScoreLabel: "Final Score",
      emptyAnswerWarning: "Please type your answer before checking.",
    },
    examUi: {
      startExam: "Begin Lontar Exam",
      examInProgress:
        "Exam Mode Active — Wianjana reference & outer navigation are tucked away to keep you focused.",
      diagnosticHeading: "Chapter-by-Chapter Mastery Diagnostic",
      diagnosticSubheading:
        "See how you performed across Chapters 1 through 4 and jump straight back to any chapter you would like to sharpen.",
      masteryBadge: "Mastered",
      needsReviewBadge: "Review Suggested",
      reviewChapterAction: "Review Chapter",
      retakeExam: "Retake Lontar Exam",
      backToLontar: "Return to Lontar Map",
      exitExam: "Exit Exam",
    },
    floatingWianjana: {
      buttonLabel: "WIANJANA",
      panelTitle: "18 Aksara Wianjana Reference",
      panelSubtitle: "Each base letter naturally carries an inherent 'a' vowel (Ha–Na–Ca–Ra–Ka to Nya).",
      closeLabel: "Close Wianjana panel",
      lockedLabel: "Locked during exam",
    },
    footer: {
      credit:
        "Navaksara · Modern Balinese Heritage Platform for the IDN Bogor International Web Competition.",
      storageNote:
        "Your language choice, level preference, chapter progress, and quiz scores are stored locally in localStorage.",
    },
  },
  blades: [
    {
      id: 1,
      number: "01",
      slug: "/chapter/1",
      title: "Origins & Living Heritage",
      subtitle: "Over 1,000 years from clay stupikas to digital Unicode",
      estimatedMinutes: 5,
      recommendedFor: ["beginner"],
      badgeLabel: "Blade 01 · History & Culture",
      shortDescription:
        "Explore Balinese script's sacred and everyday roles plus 5 historical eras—from 8th-century Pejeng stupikas to Bali Governor Regulation No. 80/2018.",
    },
    {
      id: 2,
      number: "02",
      slug: "/chapter/2",
      title: "Writing Rules & 18 Wianjana",
      subtitle: "Inherent 'a' syllables, flowing text, and the Ha–Nya frame",
      estimatedMinutes: 7,
      recommendedFor: ["beginner"],
      badgeLabel: "Blade 02 · Core Syllables",
      shortDescription:
        "Learn why one character equals one syllable, how carik siki & carik kalih replace commas and periods, and explore all 18 Wianjana letters.",
    },
    {
      id: 3,
      number: "03",
      slug: "/chapter/3",
      title: "Pengangge Suara (Vowel Modifiers)",
      subtitle: "Reshaping inherent 'a' into i, u, é, o, and schwa e",
      estimatedMinutes: 8,
      recommendedFor: ["beginner", "intermediate"],
      badgeLabel: "Blade 03 · Vowel Dress",
      shortDescription:
        "Master ulu, suku, taleng, taleng tedong, pepet, the special ra repa & la lenga characters, and 4 essential vowel rules.",
    },
    {
      id: 4,
      number: "04",
      slug: "/chapter/4",
      title: "Pengangge Tengenan (Silent Codas)",
      subtitle: "Closing syllables with -ng, -r, -h, and adeg-adeg",
      estimatedMinutes: 8,
      recommendedFor: ["intermediate"],
      badgeLabel: "Blade 04 · Final Consonants",
      shortDescription:
        "Discover when to apply cecek, surang, bisah, and adeg-adeg—plus strict placement rules for middle versus word-final positions.",
    },
    {
      id: 5,
      number: "05",
      slug: "/final-quiz",
      title: "The Lontar Exam",
      subtitle: "Comprehensive assessment across Chapters 1–4 & Balinese signage",
      estimatedMinutes: 6,
      recommendedFor: ["explorer"],
      badgeLabel: "Blade 05 · Final Mastery",
      shortDescription:
        "Ten mixed questions spanning history, orthography, sentence reading, and real public signs in Bali with per-chapter diagnostics.",
    },
  ],
  chapter1: {
    id: 1,
    title: "Origins & Living Heritage of Balinese Script",
    subtitle: "From 8th-Century Clay Seals to Modern Street Signs & Unicode",
    introHeading: "More Than Just an Alphabet",
    introParagraphs: [
      "In Bali, writing is never merely a practical tool for recording speech. Balinese script (Aksara Bali) carries a living duality: it serves everyday civic life—letters, folk tales, customary village law—and sacred ritual life, preserving mantras and ceremonial texts.",
      "Its rhythm is equally distinctive: it is an abugida (syllabic script) where every base letter already carries an inherent 'a' vowel (pronounced like 'ah' in 'father', as in ha, na, ca). Small signs placed above, below, beside, or around a letter shift that sound into i, u, é, o, or e, or silence the vowel completely.",
    ],
    dualRoles: {
      secularTitle: "Everyday Civic Role",
      secularDescription:
        "Used for correspondence, classic literature, village charters (awig-awig), and today's bilingual street, school, and market signage across Bali.",
      sacredTitle: "Sacred & Ceremonial Role",
      sacredDescription:
        "Reserved for sacred mantras, prayers, traditional healing manuscripts (lontar usada), and spiritual symbols in Balinese Hindu rituals.",
    },
    historyHeading: "Five Eras Across a Millennium",
    historyIntro:
      "As a living heritage, Aksara Bali has continually 'changed vessels' over more than a thousand years—beginning as stamped clay seals and carved royal stone edicts, softening into curved incisions on dried palm leaves, entering Dutch-era metal type, and finally becoming binary Unicode characters on your screen.",
    eras: [
      {
        id: "era-1",
        period: "8th Century CE",
        title: "First Footprints in Clay Seals",
        summary:
          "Balinese script descends from ancient Indian scripts (Pallava and Pre-Nagari). Surprisingly, the earliest surviving writing in Bali is not a grand royal monument, but tiny clay votive seals (stupikas) found in Pejeng, Gianyar, stamped with Buddhist mantras.",
        keyArtifact: "Pejeng Clay Stupikas, Gianyar",
        significance:
          "Marks the earliest physical evidence of Indic-derived writing traditions taking root on the island of Bali.",
      },
      {
        id: "era-2",
        period: "9th–10th Century CE",
        title: "Old Balinese Born in Stone",
        summary:
          "Old Balinese script emerged from Early Kawi. Its oldest dated stone inscription is the Sukawana A I Inscription (882 CE). Soon after came the famed Blanjong Pillar (913/914 CE) in Sanur, crafted with a remarkable cross-script technique: Old Balinese language written in Pre-Nagari script, paired with Sanskrit written in Old Balinese script.",
        keyArtifact: "Sukawana A I (882 CE) & Blanjong Pillar (913/914 CE)",
        significance:
          "Demonstrates confident bilingual literacy in stone and establishes the earliest dated corpus of Balinese script.",
      },
      {
        id: "era-3",
        period: "11th–15th Century CE",
        title: "Curving Rounder on Lontar Palm Leaves",
        summary:
          "As scribes shifted from chiseling stone to incising dried lontar palm leaves during the Late Kawi and Majapahit eras, angular strokes evolved into graceful loops and rounded arches. Those curves were not purely decorative—sharp straight cuts would split the fragile palm-leaf fibers beneath the small iron stylus (pengrupak).",
        keyArtifact: "Lontar Palm-Leaf Manuscripts & Pengrupak Stylus",
        significance:
          "Explains the iconic flowing, rounded geometry of Aksara Bali as a direct marriage of tool, leaf fiber, and artistry.",
      },
      {
        id: "era-4",
        period: "1874–1928",
        title: "Dutch Colonial Era: Printed, Preserved, Yet Displaced",
        summary:
          "Colonial contact brought a paradox. On one hand, Balinese script entered movable metal type—notably in H.N. van der Tuuk's monumental 1897 dictionary—and thousands of fragile lontar manuscripts were rescued through the founding of the Gedong Kirtya library in Singaraja (1928). On the other hand, Dutch-introduced modern schooling gradually shifted daily literacy toward the Latin alphabet.",
        keyArtifact: "Van der Tuuk Dictionary (1897) & Gedong Kirtya Library (1928)",
        significance:
          "Safeguarded classical palm-leaf literature even as Latin script became dominant in formal education.",
      },
      {
        id: "era-5",
        period: "1957–Present",
        title: "Modern Standardization, Unicode & Public Space",
        summary:
          "To keep pace with contemporary life, Balinese spelling standards (Pasang Aksara) have been refined regularly through the Pasamuhan Agung Bahasa Bali assemblies (1957–2023). Pioneered digitally by the Bali Simbar font (1996), the script joined international Unicode 5.0 in 2006 and is now mandated on street signs, schools, offices, and public venues under Bali Governor Regulation No. 80 of 2018.",
        keyArtifact:
          "Pasamuhan Agung (1957–2023), Bali Simbar (1996), Unicode 5.0 (2006), Bali Gov. Reg. No. 80/2018",
        significance:
          "Secures Balinese script's digital future and restores its visual presence across Bali's modern cityscape.",
      },
    ],
    publicSignsHeading: "Spot It Across Modern Bali",
    publicSignsIntro:
      "Thanks to Bali Governor Regulation No. 80 of 2018, Aksara Bali sits proudly at the top of school signboards, government offices, traditional markets, temples, and shopping centers across the island.",
    publicExamples: [
      {
        id: "sign-1",
        title: "Traditional Market Signboard",
        location: "Denpasar, Bali",
        balineseText: "ᬧᬲᬃ ᬩᬤᬸᬂ",
        latinText: "Pasar Badung",
        context: "Denpasar's iconic central market",
        note: "Phonetic guide: [pah-sar bah-dung]. Uses surang (-r) on 'Pasar' and suku (-u) + cecek (-ng) on 'Badung'.",
      },
      {
        id: "sign-2",
        title: "Sacred Temple Complex Sign",
        location: "Karangasem, Bali",
        balineseText: "ᬧᬸᬭ ᬩᭂᬲᬓᬶᬄ",
        latinText: "Pura Besakih",
        context: "Temple gateway & cultural heritage landmark",
        note: "Phonetic guide: [poo-rah buh-sah-kih]. Features pepet (schwa 'e') and final bisah (-h).",
      },
      {
        id: "sign-3",
        title: "Public Civic Facility Sign",
        location: "Hospitals, Schools & Public Halls",
        balineseText: "ᬭᬸᬫᬄ ᬲᬓᬶᬢ᭄",
        latinText: "Rumah Sakit",
        context: "Public health & civic signage across Bali",
        note: "Phonetic guide: [roo-mah sah-kit]. Pairs bisah (-h) with adeg-adeg (᭄) silencing the final 't'.",
      },
      {
        id: "sign-4",
        title: "Elementary School Entrance Sign",
        location: "Balinese Public Schools",
        balineseText: "ᬲᭂᬓᭀᬮᬄ ᬤᬲᬃ",
        latinText: "Sekolah Dasar",
        context: "School gate nameplate under Bali Gov. Reg. No. 80/2018",
        note: "Phonetic guide: [suh-koh-lah dah-sar]. Combines pepet ('se-'), taleng tedong ('-ko-'), bisah (-h), and surang (-r).",
      },
      {
        id: "sign-5",
        title: "Main Street Nameplate",
        location: "Denpasar, Bali",
        balineseText: "ᬚᬮᬦ᭄ ᬕᬚᬄ ᬫᬤ",
        latinText: "Jalan Gajah Mada",
        context: "Downtown arterial street & heritage commercial corridor",
        note: "Phonetic guide: [jah-lahn gah-jah mah-duh]. Places adeg-adeg (᭄) on standalone 'Jalan' and bisah (-h) on 'Gajah'.",
      },
    ],
    quizHeading: "Heritage Checkpoint Quiz",
    quizIntro:
      "Check your grasp of Balinese script's thousand-year journey with 3 quick questions to mark Chapter 1 complete.",
    quiz: [
      {
        id: "ch1-q1",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "The earliest physical evidence of writing discovered in Bali (8th century CE) was not a grand royal decree, but...",
        options: [
          "A Late Kawi palm-leaf manuscript from Majapahit",
          "Small clay votive seals (stupikas) in Pejeng, Gianyar stamped with Buddhist mantras",
          "A metal-type printed dictionary compiled by H.N. van der Tuuk",
          "A bilingual stone pillar in Sanur using cross-script engraving",
        ],
        correctIndex: 1,
        explanation:
          "Bali's oldest surviving script artifacts are 8th-century CE clay stupikas from Pejeng, Gianyar, bearing Buddhist mantras derived from ancient Indian Pallava and Pre-Nagari scripts.",
      },
      {
        id: "ch1-q2",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Why did Balinese letterforms evolve from rigid angular strokes into rounded, curving shapes between the 11th and 15th centuries?",
        options: [
          "To fit European movable metal printing presses",
          "To imitate Chinese brush calligraphy",
          "So the small engraving knife (pengrupak) would not tear the fibers of dried lontar palm leaves",
          "To render cleanly at low screen resolutions in Bali Simbar",
        ],
        correctIndex: 2,
        explanation:
          "Writing on dried lontar leaves with a sharp pengrupak stylus meant straight angular cuts easily split the leaf grain—so scribes perfected fluid, rounded curves.",
      },
      {
        id: "ch1-q3",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Which pairing represents the international digital standard and the regional policy that put Aksara Bali back on public signs across the island?",
        options: [
          "Gedong Kirtya (1928) and the Sukawana A I Inscription (882 CE)",
          "Unicode 5.0 (2006) and Bali Governor Regulation No. 80 of 2018",
          "The Blanjong Pillar (913 CE) and Van der Tuuk's Dictionary (1897)",
          "Pasamuhan Agung (1957) and the Pejeng Stupikas (8th century CE)",
        ],
        correctIndex: 1,
        explanation:
          "Following Bali Simbar (1996), Balinese entered Unicode 5.0 in 2006 for global digital support, and Bali Governor Regulation No. 80/2018 mandated its display on public signage.",
      },
    ],
  },
  chapter2: {
    id: 2,
    title: "Writing Rules & the 18 Wianjana",
    subtitle: "Core Syllable Mechanics & the Ha–Nya Consonant Frame",
    tataTitiHeading: "Tata-Titi: Three Essential Writing Rules",
    tataTitiIntro:
      "Before memorizing individual glyphs, internalize these three structural rules so the logic of Balinese script clicks immediately.",
    writingRules: [
      {
        id: "tata-1",
        title: "Every Base Wianjana Carries an Inherent 'a'",
        description:
          "Each unadorned consonant letter already equals one full syllable ending in 'a' (pronounced like 'ah' in 'father'). For example, 'ᬢ' is read 'ta', never just a bare 't' sound.",
        highlightGlyph: "ᬢ",
        highlightLabel: "Read 'ta' [tah], not bare 't'",
        example: {
          glyph: "ᬫᬢ",
          latin: "mata",
          explanation: "Two glyphs: ᬫ (ma) + ᬢ (ta) → read directly as 'mata' [mah-tah] ('eye').",
        },
      },
      {
        id: "tata-2",
        title: "Flowing Left-to-Right Without Word Spaces",
        description:
          "Traditional Balinese script flows continuously from left to right with no spaces between words (scriptio continua). However, temporary word spaces are welcome as a training aid while you build reading fluency.",
        example: {
          glyph: "ᬗᬩ",
          latin: "ngaba",
          explanation: "Written seamlessly side by side: ᬗ (nga) + ᬩ (ba) → 'ngaba' [ngah-bah] ('to bring').",
        },
      },
      {
        id: "tata-3",
        title: "Punctuation: Carik Siki (᭞) & Carik Kalih (᭟)",
        description:
          "Balinese does not use Latin commas or periods. Instead, use a single stroke carik siki (᭞) for a comma or brief pause, and a double stroke carik kalih (᭟) to close a sentence.",
        highlightGlyph: "᭞  ᭟",
        highlightLabel: "Carik siki (comma) · Carik kalih (period)",
        example: {
          glyph: "ᬓᬘᬫᬢ᭟",
          latin: "kacamata.",
          explanation: "Closed cleanly with carik kalih (᭟) at the end of the word/sentence.",
        },
      },
    ],
    wianjanaHeading: "The 18 Aksara Wianjana",
    wianjanaIntro:
      "Aksara Wianjana are the consonant characters of Balinese script. Think of them as the architectural timber frame of a Balinese pavilion: before you add any vowel modifiers (pengangge suara) or vowel-silencers (pengangge tengenan), every word starts right here.",
    coreMechanism: {
      title: "How It Works: Latin Letters vs. Balinese Syllables",
      latinComparison:
        "In the Latin alphabet, 'm' is only a voiceless consonant cluster—you must append the vowel 'a' to pronounce 'ma'.",
      balineseComparison:
        "In Aksara Bali, every Wianjana character inherently carries the vowel 'a'—so ha, na, ca, ra, ka, da, and the rest are ready to speak as complete syllables.",
    },
    memorizationTip:
      "Memory cadence: recite the 18 letters in their four classic poetic rows — Ha-Na-Ca-Ra-Ka · Da-Ta-Sa-Wa-La · Ma-Ga-Ba-Nga · Pa-Ja-Ya-Nya.",
    summaryTakeaway:
      "In short, Aksara Wianjana are the foundational syllable-building blocks of Balinese script—the sturdy frame you later dress with vowel signs or final consonant markers.",
    examplesHeading: "Pure Wianjana Words in Action",
    examples: [
      {
        glyph: "ᬫᬢ",
        latin: "Mata",
        phonetic: "[mah-tah]",
        breakdown: "ᬫ (ma) + ᬢ (ta)",
        meaning: "eye",
      },
      {
        glyph: "ᬗᬩ",
        latin: "Ngaba",
        phonetic: "[ngah-bah] ('ng' as in 'sing')",
        breakdown: "ᬗ (nga) + ᬩ (ba)",
        meaning: "to bring / carry",
      },
      {
        glyph: "ᬓᬘᬫᬢ",
        latin: "Kacamata",
        phonetic: "[kah-chah-mah-tah] ('c' as 'ch' in 'chair')",
        breakdown: "ᬓ (ka) + ᬘ (ca) + ᬫ (ma) + ᬢ (ta)",
        meaning: "eyeglasses",
      },
    ],
    quizHeading: "Wianjana Reading Practice",
    quizIntro:
      "Read each pure Wianjana sequence and type its Latin transliteration. Remember: every bare letter ends in 'a'!",
    quiz: [
      {
        id: "ch2-q1",
        type: "reading",
        chapterId: 2,
        prompt: "Read the combination of these two Wianjana syllables:",
        balinesePrompt: "ᬜ + ᬫ",
        correctAnswer: "Nyama",
        acceptedAnswers: ["nyama"],
        meaning: "sibling / relative (Balinese)",
        phoneticGuide: "[nyah-mah] — 'ny' like 'canyon'",
        hint: "ᬜ is the 18th letter (nya), paired with ᬫ (ma).",
        explanation:
          "ᬜ sounds like 'nya' (as in 'canyon' + a) and ᬫ sounds like 'ma', reading together as 'nyama' (kin / sibling).",
      },
      {
        id: "ch2-q2",
        type: "reading",
        chapterId: 2,
        prompt: "Read the combination of these two Wianjana syllables:",
        balinesePrompt: "ᬗ + ᬘ",
        correctAnswer: "Ngaca",
        acceptedAnswers: ["ngaca"],
        meaning: "to look in a mirror",
        phoneticGuide: "[ngah-chah] — 'ng' as in 'singer', 'c' as 'ch' in 'chair'",
        hint: "ᬗ is nasal 'nga', and ᬘ is 'ca' (pronounced 'cha').",
        explanation:
          "ᬗ (nga) + ᬘ (ca) blends directly into 'ngaca' ('to gaze in a mirror').",
      },
      {
        id: "ch2-q3",
        type: "reading",
        chapterId: 2,
        prompt: "Read this three-syllable Wianjana word:",
        balinesePrompt: "ᬯ + ᬘ + ᬦ",
        correctAnswer: "Wacana",
        acceptedAnswers: ["wacana"],
        meaning: "discourse / text",
        phoneticGuide: "[wah-chah-nah]",
        hint: "Read left to right: wa + ca + na.",
        explanation:
          "ᬯ (wa) + ᬘ (ca) + ᬦ (na) reads effortlessly as 'wacana' because each glyph carries its inherent 'a'.",
      },
    ],
  },
  chapter3: {
    id: 3,
    title: "Pengangge Suara (Vowel Modifiers)",
    subtitle: "Dressing Inherent 'a' into i, u, é, o, and Schwa e",
    introHeading: "What Are Pengangge Suara?",
    introParagraphs: [
      "Pengangge Suara are vocal diacritics attached to a Wianjana character. Literally meaning 'attire' or 'dress', pengangge clothe a bare letter (aksara lagna, which naturally says 'a') so its vowel transforms into i, u, é, e, or o.",
    ],
    signsHeading: "Six Vowel Sounds & Their Signs",
    signs: [
      {
        id: "suara-a",
        name: "Aksara Lagna (Bare Letter)",
        sound: "a [ah]",
        glyph: "ᬓ",
        unicode: "Unmarked",
        position: "No modifier needed",
        description: "A plain Wianjana letter naturally carries the open 'a' vowel as in 'father'.",
        sampleOnKa: { glyph: "ᬓ", latin: "ka" },
        examples: [{ glyph: "ᬫᬢ", latin: "mata", phonetic: "[mah-tah]", meaning: "eye" }],
      },
      {
        id: "ulu",
        name: "Ulu",
        sound: "i [ee]",
        glyph: "ᬶ",
        unicode: "U+1B36",
        position: "Small arc above the letter",
        description: "Changes inherent 'a' into a bright 'i' (like 'ee' in 'see', e.g., 'padi').",
        sampleOnKa: { glyph: "ᬓᬶ", latin: "ki" },
        examples: [{ glyph: "ᬧᬤᬶ᭟", latin: "Padi.", phonetic: "[pah-dee]", meaning: "rice paddy" }],
      },
      {
        id: "suku",
        name: "Suku",
        sound: "u [oo]",
        glyph: "ᬸ",
        unicode: "U+1B38",
        position: "Hook extending below the letter",
        description: "Changes inherent 'a' into a rounded 'u' (like 'oo' in 'moon', e.g., 'guru').",
        sampleOnKa: { glyph: "ᬓᬸ", latin: "ku" },
        examples: [{ glyph: "ᬕᬸᬭᬸ᭟", latin: "Guru.", phonetic: "[goo-roo]", meaning: "teacher" }],
      },
      {
        id: "taleng",
        name: "Taleng",
        sound: "é [ay / eh]",
        glyph: "ᬾ",
        unicode: "U+1B3E",
        position: "Precedes the letter on the left",
        description: "Turns 'a' into a crisp, front 'é' (like 'é' in 'café' or 'ay' in 'say', e.g., 'saté').",
        sampleOnKa: { glyph: "ᬓᬾ", latin: "ké" },
        examples: [{ glyph: "ᬲᬢᬾ᭟", latin: "Saté.", phonetic: "[sah-tay]", meaning: "satay" }],
      },
      {
        id: "taleng-tedong",
        name: "Taleng Tedong",
        sound: "o [oh]",
        glyph: "ᭀ",
        unicode: "U+1B40",
        position: "Frames both left & right sides",
        description: "Pairs taleng on the left with tedong on the right to produce a rounded 'o' (as in 'kopi').",
        sampleOnKa: { glyph: "ᬓᭀ", latin: "ko" },
        examples: [{ glyph: "ᬓᭀᬧᬶ᭟", latin: "Kopi.", phonetic: "[koh-pee]", meaning: "coffee" }],
      },
      {
        id: "pepet",
        name: "Pepet",
        sound: "e (schwa 'uh')",
        glyph: "ᭂ",
        unicode: "U+1B42",
        position: "Curled loop above the letter",
        description: "Produces the relaxed central schwa 'e' (like 'a' in 'about' or 'e' in 'taken', e.g., 'meli').",
        sampleOnKa: { glyph: "ᬓᭂ", latin: "ke" },
        examples: [{ glyph: "ᬫᭂᬮᬶ᭟", latin: "Meli.", phonetic: "[muh-lee]", meaning: "to buy" }],
      },
    ],
    specialCharactersNote: {
      title: "Mandatory Substitutes for Weak 're' and 'le'",
      description:
        "Under Balinese spelling rules (Pasang Aksara), ᬭ (ra) and ᬮ (la) may NEVER take the pepet (ᭂ) sign. Each has a dedicated standalone character instead.",
      raRepa: {
        glyph: "ᬋ",
        name: "Ra Repa",
        unicode: "U+1B0B",
        example: { glyph: "ᬋᬕ᭟", latin: "Rega.", phonetic: "[ruh-gah]", meaning: "price" },
      },
      laLenga: {
        glyph: "ᬍ",
        name: "La Lenga",
        unicode: "U+1B0D",
        example: { glyph: "ᬍᬕ᭟", latin: "Lega.", phonetic: "[luh-gah]", meaning: "relieved / glad" },
      },
    },
    rulesHeading: "Four Essential Rules for Vowel Modifiers",
    rules: [
      {
        number: 1,
        title: "No Pepet Allowed on Ra (ᬭ) or La (ᬮ)",
        description:
          "Never place pepet (ᭂ) above ᬭ or ᬮ. Switch directly to their dedicated schwa characters:",
        bulletPoints: [
          "Weak 're' [ruh] must be written with ra repa (ᬋ) — e.g., rega (ᬋᬕ, 'price').",
          "Weak 'le' [luh] must be written with la lenga (ᬍ) — e.g., lega (ᬍᬕ, 'glad') or legu (ᬍᬕᬸ, 'mosquito').",
        ],
        examples: [
          { glyph: "ᬋᬕ", latin: "rega", phonetic: "[ruh-gah]", meaning: "price" },
          { glyph: "ᬍᬕ", latin: "lega", phonetic: "[luh-gah]", meaning: "glad / willing" },
        ],
      },
      {
        number: 2,
        title: "Keep Open Word-Final 'a' Unmarked Even When Spoken Like 'uh'",
        description:
          "In natural spoken Balinese, open words like bapa, lima, teka, and sega often soften at the end toward an 'uh' sound (bape, lime, teke, sege). Still, their final syllable MUST remain unmarked (lagna) without pepet!",
        examples: [
          { glyph: "ᬮᬶᬫ", latin: "lima (spoken 'lime')", phonetic: "[lee-muh]", meaning: "five / hand" },
          { glyph: "ᬢᭂᬓ", latin: "teka (spoken 'teke')", phonetic: "[tuh-kuh]", meaning: "to arrive" },
          { glyph: "ᬲᭂᬕ", latin: "sega (spoken 'sege')", phonetic: "[suh-guh]", meaning: "cooked rice" },
        ],
      },
      {
        number: 3,
        title: "Tell Taleng (é) Apart from Pepet (e) by Mouth Shape",
        description:
          "In romanized Balinese, accented 'é' maps to taleng (ᬾ), while plain 'e' maps to pepet (ᭂ). When reading unaccented text, listen to your mouth: in 'gedé' ('big'), 'ge-' is relaxed and central [guh] → pepet (ᬕᭂ), whereas '-dé' is bright and tense [day] → taleng (ᬤᬾ).",
        examples: [
          {
            glyph: "ᬕᭂᬤᬾ",
            latin: "gedé",
            phonetic: "[guh-day]",
            breakdown: "ᬕᭂ (ge pepet) + ᬤᬾ (dé taleng)",
            meaning: "big / large",
          },
        ],
      },
      {
        number: 4,
        title: "Never Stack Two Vowel Modifiers on One Consonant",
        description:
          "When two vowels meet inside a single word, insert a glide consonant between them so vocal signs never pile up on one glyph:",
        bulletPoints: [
          "i + another vowel → insert ya (ᬬ): biu ('banana') is written ᬩᬶᬬᬸ (biyu).",
          "u + another vowel → insert wa (ᬯ): tua ('old') is written ᬢᬸᬯ (tuwa).",
          "a + another vowel → typically bridged with ha (ᬳ): mai ('come here') is written ᬫᬳᬶ (mahi).",
        ],
        examples: [
          { glyph: "ᬩᬶᬬᬸ", latin: "biu (biyu)", phonetic: "[bee-yoo]", meaning: "banana" },
          { glyph: "ᬢᬸᬯ", latin: "tua (tuwa)", phonetic: "[too-wah]", meaning: "old" },
          { glyph: "ᬫᬳᬶ", latin: "mai (mahi)", phonetic: "[mah-hee]", meaning: "come here" },
        ],
      },
    ],
    examplesHeading: "Vocabulary Examples with Pengangge Suara",
    examples: [
      { glyph: "ᬧᬤᬶ᭟", latin: "Padi.", phonetic: "[pah-dee]", meaning: "rice paddy" },
      { glyph: "ᬕᬸᬭᬸ᭟", latin: "Guru.", phonetic: "[goo-roo]", meaning: "teacher" },
      { glyph: "ᬲᬢᬾ᭟", latin: "Sate.", phonetic: "[sah-tay]", meaning: "satay" },
      { glyph: "ᬓᭀᬧᬶ᭟", latin: "Kopi.", phonetic: "[koh-pee]", meaning: "coffee" },
      { glyph: "ᬫᭂᬮᬶ᭟", latin: "Meli.", phonetic: "[muh-lee]", meaning: "to buy" },
      { glyph: "ᬋᬕ᭟", latin: "Rega.", phonetic: "[ruh-gah]", meaning: "price" },
      { glyph: "ᬍᬕᬸ᭟", latin: "Legu.", phonetic: "[luh-goo]", meaning: "mosquito" },
      { glyph: "ᬲᬶᬬᬸ᭟", latin: "Siu.", phonetic: "[see-yoo]", meaning: "one thousand (ya-glide)" },
      { glyph: "ᬤᬸᬯᬾ᭟", latin: "Dué.", phonetic: "[doo-way]", meaning: "to own / possess (wa-glide)" },
    ],
    quizHeading: "Pengangge Suara Quiz",
    quizIntro:
      "Put the four vowel rules to work across 5 questions—mixing rule checks and full Balinese sentence reading.",
    quiz: [
      {
        id: "ch3-q1",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "The Balinese word 'gedé' (big) combines two distinct 'e' sounds: relaxed 'ge-' [guh] and crisp '-dé' [day]. Which spelling is correct?",
        options: ["ᬕᬾᬤᬾ", "ᬕᭂᬤᭂ", "ᬕᬾᬤᭂ", "ᬕᭂᬤᬾ"],
        correctIndex: 3,
        explanation:
          "The relaxed first syllable 'ge-' takes pepet (ᬕᭂ), while the crisp second syllable '-dé' takes taleng (ᬤᬾ) → ᬕᭂᬤᬾ.",
      },
      {
        id: "ch3-q2",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Because Balinese orthography forbids adding pepet (ᭂ) to ᬭ (ra) and ᬮ (la), weak 're' and 'le' are written using...",
        options: [
          "Taleng (ᬾ) and pepet (ᭂ)",
          "Ra repa (ᬋ) and la lenga (ᬍ)",
          "Ulu (ᬶ) and suku (ᬸ)",
          "Taleng (ᬾ) and ulu (ᬶ)",
        ],
        correctIndex: 1,
        explanation:
          "Balinese provides two dedicated characters for weak 're' and 'le': ra repa (ᬋ) and la lenga (ᬍ).",
      },
      {
        id: "ch3-q3",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "To keep two vowel modifiers from stacking when two vowels meet in one word, which glide consonants are inserted after 'i' and after 'u' respectively?",
        options: [
          "ᬳ (ha) and ᬭ (ra)",
          "ᬮ (la) and ᬳ (ha)",
          "ᬬ (ya) and ᬯ (wa)",
          "ᬓ (ka) and ᬦ (na)",
        ],
        correctIndex: 2,
        explanation:
          "Vowels following 'i' bridge with ya (ᬬ), while vowels following 'u' bridge with wa (ᬯ)—seen in biu (ᬩᬶᬬᬸ) and tua (ᬢᬸᬯ).",
      },
      {
        id: "ch3-q4",
        type: "reading",
        chapterId: 3,
        prompt: "Transliterate this vowel-modified Balinese sentence into Latin script:",
        balinesePrompt: "ᬳᬶᬩᬸ ᬫᭂᬮᬶ ᬩᬶᬬᬸ᭟",
        correctAnswer: "Ibu meli biu.",
        acceptedAnswers: ["ibu meli biu", "ibu meli biu.", "ibu meli biyu", "ibu meli biyu."],
        meaning: "Mother buys bananas.",
        phoneticGuide: "[ee-boo muh-lee bee-yoo]",
        hint: "Watch the pepet on ᬫᭂ (me) and the ya-glide (ᬬ) inside the last word.",
        explanation:
          "ᬳᬶᬩᬸ = Ibu ('Mother'), ᬫᭂᬮᬶ = meli ('buys'), and ᬩᬶᬬᬸ = biu/biyu ('banana'), closed by carik kalih (᭟).",
      },
      {
        id: "ch3-q5",
        type: "reading",
        chapterId: 3,
        prompt: "Transliterate this vowel-modified Balinese sentence into Latin script:",
        balinesePrompt: "ᬲᭀᬭᬾ ᬩᬧ ᬫᭂᬮᬶ ᬮᬾᬮᬾ᭟",
        correctAnswer: "Soré bapa meli lélé.",
        acceptedAnswers: [
          "sore bapa meli lele",
          "sore bapa meli lele.",
          "soré bapa meli lélé",
          "soré bapa meli lélé.",
        ],
        meaning: "In the afternoon, father buys catfish.",
        phoneticGuide: "[soh-ray bah-puh muh-lee lay-lay]",
        hint: "Notice taleng tedong (o) + taleng (é) on the first word, while 'bapa' stays unmarked at the end.",
        explanation:
          "ᬲᭀᬭᬾ = Soré ('afternoon'), ᬩᬧ = bapa ('father'), ᬫᭂᬮᬶ = meli ('buys'), and ᬮᬾᬮᬾ = lélé ('catfish').",
      },
    ],
  },
  chapter4: {
    id: 4,
    title: "Pengangge Tengenan (Silent Codas)",
    subtitle: "Closing Syllables with Cecek, Surang, Bisah, and Adeg-adeg",
    introHeading: "How Pengangge Tengenan Work",
    introParagraphs: [
      "Pengangge Tengenan are coda signs that strip away the inherent 'a' vowel of a Wianjana character, leaving a closed consonant sound at the end of a syllable (such as -ng, -r, -h, -k, -n, or -t).",
      "While Pengangge Suara reshape 'a' into i, u, é, e, or o, Pengangge Tengenan mute the vowel altogether.",
    ],
    generalRulesHeading: "Two Golden Rules Before Adding a Tengenan",
    generalRules: [
      {
        id: "teng-gen-1",
        title: "Identify the Final Consonant Type First",
        description:
          "If the closing sound is -ng, -r, or -h, NEVER write ᬗ, ᬭ, or ᬳ with an adeg-adeg. Attach cecek (ᬂ) for -ng, surang (ᬃ) for -r, or bisah (ᬄ) for -h directly onto the preceding syllable. For any other final consonant (-k, -l, -n, -t, -s, etc.), write that Wianjana letter and append adeg-adeg (᭄).",
        example: {
          glyph: "ᬓᬧᬮ᭄",
          latin: "kapal",
          explanation: "ᬓ (ka) + ᬧ (pa) + ᬮ (la) + ᭄ (adeg-adeg) → kapal [kah-pahl] ('ship').",
        },
      },
      {
        id: "teng-gen-2",
        title: "Never Attach Vowel Signs to a Letter Bearing Adeg-adeg",
        description:
          "A consonant carrying adeg-adeg (᭄) has its vowel completely silenced, so it can never wear ulu, suku, taleng, or pepet. In 'sakit' (ᬲᬓᬶᬢ᭄, 'sick'), ulu (ᬶ) belongs on ᬓ ('ki'), while adeg-adeg sits on plain ᬢ ('t').",
        highlightGlyph: "ᬲᬓᬶᬢ᭄",
        highlightLabel: "sakit (ulu on ᬓ, adeg-adeg on plain ᬢ)",
        example: {
          glyph: "ᬲᬓᬶᬢ᭄",
          latin: "sakit",
          explanation: "ᬲ (sa) + ᬓᬶ (ki) + ᬢ᭄ (silent-vowel t) → sakit [sah-kit].",
        },
      },
    ],
    signsHeading: "The 4 Pengangge Tengenan Signs",
    signs: [
      {
        id: "surang",
        name: "Surang",
        sound: "-r",
        glyph: "ᬃ",
        unicode: "U+1B03",
        position: "Curved hook above the syllable",
        description: "Adds a closing '-r' sound. Uniquely flexible: valid both mid-word and at word ends.",
        sampleOnKa: { glyph: "ᬓᬃ", latin: "kar" },
        examples: [
          { glyph: "ᬧᬲᬃ", latin: "pasar", phonetic: "[pah-sar]", meaning: "market" },
          { glyph: "ᬓᬸᬃᬲᬶ", latin: "kursi", phonetic: "[koor-see]", meaning: "chair" },
        ],
      },
      {
        id: "cecek",
        name: "Cecek",
        sound: "-ng",
        glyph: "ᬂ",
        unicode: "U+1B02",
        position: "Small dot above right of the syllable",
        description: "Adds nasal '-ng' (as in 'sing') strictly at the end of a word. Never valid mid-word.",
        sampleOnKa: { glyph: "ᬓᬂ", latin: "kang" },
        examples: [
          { glyph: "ᬩᬯᬂ", latin: "bawang", phonetic: "[bah-wahng]", meaning: "shallot / garlic" },
          { glyph: "ᬕᭂᬤᬂ", latin: "gedang", phonetic: "[guh-dahng]", meaning: "papaya" },
        ],
      },
      {
        id: "bisah",
        name: "Bisah",
        sound: "-h",
        glyph: "ᬄ",
        unicode: "U+1B04",
        position: "Stacked double circle to the right",
        description: "Adds a soft breathy '-h' strictly at the end of a word. Never valid mid-word.",
        sampleOnKa: { glyph: "ᬓᬄ", latin: "kah" },
        examples: [
          { glyph: "ᬳᬸᬫᬄ", latin: "umah", phonetic: "[oo-mah]", meaning: "house" },
          { glyph: "ᬲᬯᬄ", latin: "sawah", phonetic: "[sah-wah]", meaning: "rice field" },
        ],
      },
      {
        id: "adeg-adeg",
        name: "Adeg-adeg",
        sound: "Vowel-killer (-k, -l, -n, -t, -s, etc.)",
        glyph: "᭄",
        unicode: "U+1B44",
        position: "Trailing sign on the right",
        description: "Silences inherent 'a' on final consonants other than -ng, -r, -h. Used at standalone word ends or clause boundaries.",
        sampleOnKa: { glyph: "ᬓ᭄", latin: "k" },
        examples: [
          { glyph: "ᬧᬦᬓ᭄", latin: "panak", phonetic: "[pah-nahk]", meaning: "child" },
          { glyph: "ᬩᭂᬘᬶᬓ᭄", latin: "becik", phonetic: "[buh-chik]", meaning: "good / fine" },
        ],
      },
    ],
    perSignRulesHeading: "Detailed Placement Rules by Sign",
    perSignRules: [
      {
        number: 1,
        title: "Surang (ᬃ) — Allowed Mid-Word and Word-Final",
        description:
          "Surang is the most versatile tengenan: use it freely both at the end of a word and in the middle of a word.",
        examples: [
          { glyph: "ᬧᬲᬃ", latin: "pasar", phonetic: "[pah-sar]", meaning: "market (word-final)" },
          { glyph: "ᬤᬫᬃ", latin: "damar", phonetic: "[dah-mar]", meaning: "lamp (word-final)" },
          { glyph: "ᬓᬸᬃᬲᬶ", latin: "kursi", phonetic: "[koor-see]", meaning: "chair (mid-word)" },
          { glyph: "ᬕᬃᬧᬸ", latin: "garpu", phonetic: "[gar-poo]", meaning: "fork (mid-word)" },
          { glyph: "ᬯᬃᬕ", latin: "warga", phonetic: "[war-gah]", meaning: "citizen / resident (mid-word)" },
          { glyph: "ᬓᭂᬃᬢᬲ᭄", latin: "kertas", phonetic: "[kur-tahs]", meaning: "paper (surang mid-word + adeg-adeg)" },
        ],
      },
      {
        number: 2,
        title: "Cecek (ᬂ) — Word-Final Only",
        description:
          "Always use cecek (ᬂ) for '-ng' at the end of a word. Never place cecek in the middle of a word!",
        examples: [
          { glyph: "ᬩᬯᬂ", latin: "bawang", phonetic: "[bah-wahng]", meaning: "shallot / onion" },
          { glyph: "ᬕᭂᬤᬂ", latin: "gedang", phonetic: "[guh-dahng]", meaning: "papaya" },
          { glyph: "ᬢᬸᬮᬂ", latin: "tulang", phonetic: "[too-lahng]", meaning: "bone" },
        ],
      },
      {
        number: 3,
        title: "Bisah (ᬄ) — Word-Final Only",
        description:
          "Always use bisah (ᬄ) for '-h' at the end of a word. Never place bisah in the middle of a word!",
        examples: [
          { glyph: "ᬳᬸᬫᬄ", latin: "umah", phonetic: "[oo-mah]", meaning: "home / house" },
          { glyph: "ᬲᬯᬄ", latin: "sawah", phonetic: "[sah-wah]", meaning: "terraced rice field" },
          { glyph: "ᬢᬩᬸᬄ", latin: "tabuh", phonetic: "[tah-booh]", meaning: "gamelan percussion" },
        ],
      },
      {
        number: 4,
        title: "Adeg-adeg (᭄) — Standalone Word or Clause Endings Only",
        description:
          "Place adeg-adeg at the end of an isolated word or at the end of a clause/sentence (just before carik siki ᭞ or carik kalih ᭟). Never use adeg-adeg to kill a consonant mid-word (such as 'bakti' or 'pantai') or inside continuous unspaced sentences (nyejeh)—intermediate script handles those with stacked consonant conjuncts (gantungan and gempelan).",
        examples: [
          { glyph: "ᬧᬦᬓ᭄", latin: "panak", phonetic: "[pah-nahk]", meaning: "child" },
          { glyph: "ᬩᭂᬘᬶᬓ᭄", latin: "becik", phonetic: "[buh-chik]", meaning: "good" },
        ],
      },
    ],
    examplesHeading: "Essential Tengenan Words",
    examples: [
      { glyph: "ᬧᬲᬃ᭟", latin: "Pasar.", phonetic: "[pah-sar]", meaning: "Market (surang -r)" },
      { glyph: "ᬲᬯᬄ᭟", latin: "Sawah.", phonetic: "[sah-wah]", meaning: "Rice paddy (bisah -h)" },
      { glyph: "ᬓᬧᬮ᭄᭟", latin: "Kapal.", phonetic: "[kah-pahl]", meaning: "Ship (adeg-adeg -l)" },
      { glyph: "ᬩᬮᬂ᭟", latin: "Balang.", phonetic: "[bah-lahng]", meaning: "Grasshopper (cecek -ng)" },
    ],
    quizHeading: "Pengangge Tengenan Quiz",
    quizIntro:
      "Test your eye for cecek, surang, bisah, and adeg-adeg across 5 questions to complete Chapter 4.",
    quiz: [
      {
        id: "ch4-q1",
        type: "multiple-choice",
        chapterId: 4,
        prompt:
          "Why are 'pasar' (market) and 'sawah' (rice field) written ᬧᬲᬃ and ᬲᬯᬄ rather than ᬧᬲᬭ᭄ and ᬲᬯᬳ᭄?",
        options: [
          "Because adeg-adeg (᭄) is only permitted on words of three or more syllables.",
          "Because closing sounds -ng, -r, and -h have dedicated coda signs (cecek, surang, bisah) and must not use adeg-adeg.",
          "Because ᬭ (ra) and ᬳ (ha) are prohibited anywhere in modern Balinese.",
          "Because adeg-adeg (᭄) is only placed at the beginning of sentences.",
        ],
        correctIndex: 1,
        explanation:
          "The final consonants -ng, -r, and -h each have a specialized tengenan sign—cecek (ᬂ), surang (ᬃ), and bisah (ᬄ)—so writing them with a base consonant + adeg-adeg is incorrect.",
      },
      {
        id: "ch4-q2",
        type: "multiple-choice",
        chapterId: 4,
        prompt:
          "Look at these four words in sequence. Which reading order matches them accurately?",
        promptGlyph: "ᬲᬯᬂ · ᬲᬯᬃ · ᬲᬯᬄ · ᬲᬯᬦ᭄",
        options: [
          "sawar · sawang · sawah · sawan",
          "sawang · sawah · sawar · sawan",
          "sawang · sawar · sawah · sawan",
          "sawah · sawar · sawang · sawan",
        ],
        correctIndex: 2,
        explanation:
          "Each word begins with 'sawa-' and ends respectively with cecek (-ng → sawang), surang (-r → sawar), bisah (-h → sawah), and na + adeg-adeg (-n → sawan).",
      },
      {
        id: "ch4-q3",
        type: "reading",
        chapterId: 4,
        prompt: "Read this Balinese sentence containing tengenan signs:",
        balinesePrompt: "ᬩᬧ ᬓ ᬧᬲᬃ ᬗᬩ ᬩᬯᬂ᭟",
        correctAnswer: "Bapa ka pasar ngaba bawang.",
        acceptedAnswers: [
          "bapa ka pasar ngaba bawang",
          "bapa ka pasar ngaba bawang.",
        ],
        meaning: "Father goes to the market bringing shallots.",
        phoneticGuide: "[bah-puh kah pah-sar ngah-buh bah-wahng]",
        hint: "Spot surang (-r) ending 'pasar' and cecek (-ng) ending 'bawang'.",
        explanation:
          "ᬩᬧ (Bapa) ᬓ (ka, 'to') ᬧᬲᬃ (pasar, surang -r) ᬗᬩ (ngaba, 'brings') ᬩᬯᬂ᭟ (bawang., cecek -ng + carik kalih).",
      },
      {
        id: "ch4-q4",
        type: "reading",
        chapterId: 4,
        prompt: "Read this Balinese sentence containing tengenan signs:",
        balinesePrompt: "ᬕᬕᬄ ᬗᬫᬄ ᬧᬤᬂ ᬳᬮᬲ᭄᭟",
        correctAnswer: "Gagah ngamah padang alas.",
        acceptedAnswers: [
          "gagah ngamah padang alas",
          "gagah ngamah padang alas.",
          "gagah ngamah padang halas",
          "gagah ngamah padang halas.",
        ],
        meaning: "Gagah eats wild forest grass.",
        phoneticGuide: "[gah-gah ngah-mah pah-dahng ah-lahs]",
        hint: "The first two words end with bisah (-h), the third with cecek (-ng), and the fourth silences ᬲ (-s) via adeg-adeg.",
        explanation:
          "ᬕᬕᬄ (Gagah, bisah) ᬗᬫᬄ (ngamah, bisah) ᬧᬤᬂ (padang, cecek) ᬳᬮᬲ᭄᭟ (alas., adeg-adeg).",
      },
      {
        id: "ch4-q5",
        type: "reading",
        chapterId: 4,
        prompt: "Read this Balinese sentence containing tengenan signs:",
        balinesePrompt: "ᬯᬃᬕ ᬲᬩᬃ ᬜᬕ ᬧᬕᬃ ᬢᬫᬦ᭄᭟",
        correctAnswer: "Warga sabar nyaga pagar taman.",
        acceptedAnswers: [
          "warga sabar nyaga pagar taman",
          "warga sabar nyaga pagar taman.",
        ],
        meaning: "Citizens patiently guard the park fence.",
        phoneticGuide: "[war-guh sah-bar nyah-guh pah-gar tah-mahn]",
        hint: "Notice surang mid-word in 'warga', at the ends of 'sabar' and 'pagar', and adeg-adeg at the end of 'taman'.",
        explanation:
          "ᬯᬃᬕ = Warga (mid-word surang), ᬲᬩᬃ = sabar, ᬜᬕ = nyaga, ᬧᬕᬃ = pagar, ᬢᬫᬦ᭄᭟ = taman. (na + adeg-adeg).",
      },
    ],
  },
  finalQuiz: {
    id: 5,
    title: "The Lontar Exam (Final Mastery Quiz)",
    subtitle: "Comprehensive Challenge Across Chapters 1–4 & Balinese Public Signage",
    introHeading: "Put Your Balinese Literacy to the Test",
    introDescription:
      "This final 10-question challenge blends history, core writing mechanics, vocal modifiers, final consonant rules, and real-world Balinese signage you would encounter walking through Denpasar or Ubud.",
    examModeNotice:
      "During the Lontar Exam, outer navigation hides temporarily to help you concentrate. Afterward, you will receive a chapter-by-chapter diagnostic breakdown.",
    chapterLabels: {
      1: "Chapter 1 · History & Culture",
      2: "Chapter 2 · Writing Rules & Wianjana",
      3: "Chapter 3 · Pengangge Suara",
      4: "Chapter 4 · Pengangge Tengenan",
    },
    questions: [
      {
        id: "fq-1",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "The Blanjong Pillar (913/914 CE) in Sanur is celebrated for its cross-script engraving. Which language-and-script pairing appears on this monument?",
        options: [
          "Old Balinese language in Pre-Nagari script, paired with Sanskrit language in Old Balinese script",
          "Old Malay language in Pallava script, paired with Old Javanese in Bali Simbar",
          "Sanskrit in Latin letters, paired with Balinese in Late Kawi",
          "Old Balinese on lontar leaves, paired with Sanskrit on clay stupikas",
        ],
        correctIndex: 0,
        explanation:
          "The 10th-century Blanjong Pillar cross-wrote Old Balinese in Pre-Nagari script and Sanskrit in Old Balinese script—an extraordinary witness to early Balinese literacy.",
      },
      {
        id: "fq-2",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Founded in Singaraja in 1928, which institution rescued and archived thousands of fragile Balinese lontar manuscripts?",
        options: [
          "Pasamuhan Agung Bahasa Bali",
          "Gedong Kirtya",
          "Bali Simbar Archive",
          "Sukawana Hall",
        ],
        correctIndex: 1,
        explanation:
          "Gedong Kirtya in Singaraja (founded 1928) became the premier manuscript library safeguarding thousands of palm-leaf lontars.",
      },
      {
        id: "fq-3",
        type: "multiple-choice",
        chapterId: 2,
        prompt:
          "Which pair of punctuation marks serves as the comma (brief pause) and period (sentence end) in Balinese writing rules?",
        options: [
          "Pepet (ᭂ) for comma and bisah (ᬄ) for period",
          "Carik siki (᭞) for comma and carik kalih (᭟) for period",
          "Adeg-adeg (᭄) for comma and surang (ᬃ) for period",
          "Taleng (ᬾ) for comma and cecek (ᬂ) for period",
        ],
        correctIndex: 1,
        explanation:
          "Carik siki (᭞) marks a comma/brief pause, while carik kalih (᭟) marks the end of a sentence.",
      },
      {
        id: "fq-4",
        type: "reading",
        chapterId: 2,
        prompt: "Read this pure Wianjana word (no vowel modifiers needed):",
        balinesePrompt: "ᬓᬘᬫᬢ᭟",
        correctAnswer: "Kacamata.",
        acceptedAnswers: ["kacamata", "kacamata."],
        meaning: "eyeglasses",
        phoneticGuide: "[kah-chah-mah-tah] ('c' as 'ch' in 'chair')",
        hint: "Four syllables in sequence: ka + ca + ma + ta, ending with carik kalih.",
        explanation:
          "ᬓ (ka) + ᬘ (ca) + ᬫ (ma) + ᬢ (ta) + ᭟ (period) reads directly as 'Kacamata.'.",
      },
      {
        id: "fq-5",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Which spelling of 'rega' (price) and 'lega' (glad) strictly follows Balinese Pasang Aksara rules?",
        options: [
          "ᬭᭂᬕ and ᬮᭂᬕ",
          "ᬋᬕ and ᬍᬕ",
          "ᬭᬾᬕ and ᬮᬾᬕ",
          "ᬭᬶᬕ and ᬮᬶᬕ",
        ],
        correctIndex: 1,
        explanation:
          "Because ᬭ (ra) and ᬮ (la) may never carry pepet (ᭂ), weak 're' and 'le' must use ra repa (ᬋ) and la lenga (ᬍ) → ᬋᬕ and ᬍᬕ.",
      },
      {
        id: "fq-6",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Why is the Balinese word 'lima' (five/hand, often pronounced 'lime' [lee-muh] in conversation) still spelled ᬮᬶᬫ without a final pepet?",
        options: [
          "Because a word-final schwa sound in open words stays unmarked (lagna) without pepet",
          "Because the glyph ᬫ (ma) cannot accept any vowel modifier",
          "Because 'a' only sounds like 'a' before adeg-adeg",
          "Because 'lima' requires an inserted ya-glide",
        ],
        correctIndex: 0,
        explanation:
          "Under Rule 2 of Pengangge Suara, open words whose ending sounds like '-e' in casual speech (bapa, lima, teka, sega) remain unmarked without pepet.",
      },
      {
        id: "fq-7",
        type: "reading",
        chapterId: 3,
        prompt:
          "You spot this Balinese street signboard welcoming visitors to a coastal neighborhood. How is it read?",
        balinesePrompt: "ᬤᬾᬲ ᬲᬦᬸᬃ",
        correctAnswer: "Désa Sanur",
        acceptedAnswers: ["desa sanur", "désa sanur"],
        meaning: "Sanur Village (Denpasar, Bali)",
        phoneticGuide: "[day-sah sah-noor]",
        hint: "The first letter uses taleng (é), and the second word ends with surang (-r).",
        explanation:
          "ᬤᬾᬲ = Désa (taleng 'dé' + unmarked 'sa') and ᬲᬦᬸᬃ = Sanur (sa + nu + surang -r).",
      },
      {
        id: "fq-8",
        type: "multiple-choice",
        chapterId: 4,
        prompt:
          "Which word below breaks the Balinese placement rule for cecek (ᬂ) or bisah (ᬄ)?",
        options: [
          "ᬓᬸᬃᬲᬶ (kursi — chair)",
          "ᬩᬂᬓᬸ (bangku — bench)",
          "ᬧᬲᬃ (pasar — market)",
          "ᬳᬸᬫᬄ (umah — house)",
        ],
        correctIndex: 1,
        explanation:
          "Cecek (ᬂ) and bisah (ᬄ) are valid ONLY at word ends—never in the middle of a word. Only surang (ᬃ) is allowed mid-word as in kursi (ᬓᬸᬃᬲᬶ).",
      },
      {
        id: "fq-9",
        type: "reading",
        chapterId: 4,
        prompt:
          "Read the Balinese signboard of Denpasar's most famous traditional market:",
        balinesePrompt: "ᬧᬲᬃ ᬩᬤᬸᬂ",
        correctAnswer: "Pasar Badung",
        acceptedAnswers: ["pasar badung"],
        meaning: "Badung Market (Denpasar)",
        phoneticGuide: "[pah-sar bah-dung]",
        hint: "Word 1 closes with surang (-r); Word 2 uses suku (-u) and closes with cecek (-ng).",
        explanation:
          "ᬧᬲᬃ = Pasar (pa + sa + surang) and ᬩᬤᬸᬂ = Badung (ba + du + cecek).",
      },
      {
        id: "fq-10",
        type: "reading",
        chapterId: 4,
        prompt:
          "Read this public healthcare facility signboard written in Aksara Bali:",
        balinesePrompt: "ᬭᬸᬫᬄ ᬲᬓᬶᬢ᭄",
        correctAnswer: "Rumah Sakit",
        acceptedAnswers: ["rumah sakit"],
        meaning: "Hospital (Rumah Sakit)",
        phoneticGuide: "[roo-mah sah-kit]",
        hint: "Notice suku (u) + bisah (-h) in Word 1, and ulu (i) on 'ki' followed by adeg-adeg (᭄) on 't' in Word 2.",
        explanation:
          "ᬭᬸᬫᬄ = Rumah (ru + ma + bisah) and ᬲᬓᬶᬢ᭄ = Sakit (sa + ki + t silenced by adeg-adeg).",
      },
    ],
  },
};
