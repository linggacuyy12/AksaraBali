import type { CurriculumContent } from "@/types/curriculum";

export const idContent: CurriculumContent = {
  language: "id",
  ui: {
    brand: {
      name: "Navaksara",
      tagline: "Modern Balinese Heritage",
      competitionContext: "Lomba Web Internasional IDN Bogor",
    },
    nav: {
      home: "Beranda",
      lontarMap: "Peta Lontar",
      finalExam: "Ujian Lontar",
      progressLabel: "Progres Belajar",
      languageLabel: "Bahasa",
    },
    hero: {
      eyebrow: "Platform Edukasi Interaktif Aksara Bali",
      headline: "Membaca Warisan Seribu Tahun dalam Goresan Modern",
      subheadline:
        "Pelajari sejarah, aturan penulisan, 18 aksara Wianjana, pengangge suara, hingga pengangge tengenan melalui pengalaman lontar digital yang terbuka, terstruktur, dan tanpa penguncian bab.",
      ctaPrimary: "Jelajahi Lontar",
      ctaSecondary: "Langsung ke Ujian",
      openAccessNote: "Tanpa login & tanpa penguncian bab — seluruh 5 bilah Lontar terbuka bebas.",
    },
    levelSelector: {
      heading: "Sesuaikan Titik Awal Belajarmu",
      subheading:
        "Semua bab tetap dapat diakses kapan saja. Pilih profilmu untuk menyorot rekomendasi bilah Lontar yang paling pas.",
      options: {
        beginner: {
          title: "Pemula",
          badge: "Mulai dari Fondasi",
          description:
            "Belum pernah membaca Aksara Bali dan ingin memahami sejarah hingga cara kerja huruf dasarnya dari nol.",
          recommendation: "Disarankan mulai dari Bilah 01, 02 & 03",
        },
        intermediate: {
          title: "Menengah",
          badge: "Lompat ke Aturan Vokal & Mati",
          description:
            "Sudah hafal sebagian Ha–Na–Ca–Ra–Ka dan ingin langsung mendalami pengubahan bunyi serta konsonan mati.",
          recommendation: "Disarankan fokus ke Bilah 03 & Bilah 04",
        },
        explorer: {
          title: "Latihan Langsung",
          badge: "Akses Bebas / Juri",
          description:
            "Ingin meninjau seluruh kurikulum secara cepat atau langsung menguji kemampuan membaca papan nama ruang publik Bali.",
          recommendation: "Disarankan langsung ke Bilah 05 (Ujian Lontar)",
        },
      },
    },
    lontarMap: {
      heading: "Peta Lontar Menggantung",
      subheading:
        "Lima bilah lontar terikat tali tradisional yang merangkum perjalanan belajar dari sejarah seribu tahun hingga penguasaan membaca kalimat utuh.",
      desktopHint: "Sentuh atau geser lembut bilah lontar dan Pis Bolong untuk merasakan ayunan alaminya.",
      mobileHint: "Gulir layar atau ketuk bilah untuk membuka materi bab secara langsung.",
      statusCompleted: "Selesai",
      statusOpen: "Terbuka",
      recommendedTag: "Rekomendasi untukmu",
      minutesUnit: "menit",
      openBladeAction: "Buka Bilah",
    },
    chapterUi: {
      backToMap: "Kembali ke Peta Lontar",
      nextChapter: "Lanjut ke Bab Berikutnya",
      prevChapter: "Bab Sebelumnya",
      goToFinalQuiz: "Lanjut ke Ujian Lontar (Bilah 05)",
      markCompleted: "Tandai Bab Selesai",
      completedBadge: "Bab Selesai",
      phoneticLabel: "Pelafalan",
      exampleLabel: "Contoh",
      ruleLabel: "Aturan",
      publicSignLabel: "Penerapan Ruang Publik",
      chapterIndicator: "Bilah",
      coreMaterialHeading: "Pematerian Inti",
      implementationHeading: "Contoh Implementasi di Ruang Publik",
      positionMiddleAndEnd: "Tengah & Akhir Kata",
      positionEndOnly: "Hanya Akhir Kata",
      tapVowelHint: "Pilih tanda pengangge suara di bawah untuk mengubah bunyi vokal huruf dasar.",
      tapTengenanHint: "Pilih salah satu tanda tengenan untuk melihat penerapannya pada suku kata.",
      baseLetterLabel: "Huruf Dasar",
      selectLetterHint: "Pilih aksara untuk melihat detail fonetik, kode Unicode, dan contoh kata.",
      ruleWarningRaLa: "Aturan Wajib: Huruf ᬭ (ra) dan ᬮ (la) tidak boleh memakai pepet (ᭂ), sehingga otomatis diganti dengan huruf khusus di atas.",
    },
    quizUi: {
      questionOf: "Soal",
      checkAnswer: "Periksa Jawaban",
      nextQuestion: "Soal Berikutnya",
      finishQuiz: "Selesaikan Kuis",
      retryQuiz: "Ulangi Kuis",
      inputPlaceholder: "Ketik cara bacanya dalam huruf Latin...",
      correctFeedback: "Tepat sekali!",
      incorrectFeedback: "Belum tepat, mari lihat penjelasannya:",
      hintLabel: "Petunjuk",
      scoreLabel: "Skor",
      chapterCompletedToast: "Bab ini ditandai selesai dan tersimpan otomatis di perambanmu.",
      chapterQuizDoneHeading: "Kuis Bab Selesai",
      wrongReviewHeading: "Tinjauan Soal yang Belum Tepat",
      yourAnswerLabel: "Jawabanmu",
      correctAnswerLabel: "Jawaban Benar",
      noMistakes: "Sempurna! Tidak ada jawaban yang keliru pada Ujian Lontar ini.",
      totalScoreLabel: "Skor Akhir",
      emptyAnswerWarning: "Silakan ketik jawabanmu terlebih dahulu sebelum memeriksa.",
    },
    examUi: {
      startExam: "Mulai Ujian Lontar",
      examInProgress: "Mode Ujian Aktif — Referensi Wianjana & navigasi luar dikunci sementara agar fokus.",
      diagnosticHeading: "Diagnostik Penguasaan Per Bab",
      diagnosticSubheading:
        "Lihat kekuatanmu pada setiap fondasi Aksara Bali dari Bab 1 hingga Bab 4 beserta tautan kilat untuk mengulang materi.",
      masteryBadge: "Kuasai",
      needsReviewBadge: "Perlu Ulasan",
      reviewChapterAction: "Ulas Bab",
      retakeExam: "Ulangi Ujian Lontar",
      backToLontar: "Kembali ke Peta Lontar",
      exitExam: "Keluar Ujian",
    },
    floatingWianjana: {
      buttonLabel: "WIANJANA",
      panelTitle: "Referensi 18 Aksara Wianjana",
      panelSubtitle: "Setiap aksara dasar otomatis membawa vokal 'a' (Ha–Na–Ca–Ra–Ka hingga Nya).",
      closeLabel: "Tutup panel Wianjana",
      lockedLabel: "Terkunci selama Ujian",
    },
    footer: {
      credit: "Navaksara · Platform Edukasi Aksara Bali untuk Lomba Web Internasional IDN Bogor.",
      storageNote: "Progres belajar, bahasa, dan skor kuis tersimpan lokal di localStorage perangkatmu.",
    },
  },
  blades: [
    {
      id: 1,
      number: "01",
      slug: "/chapter/1",
      title: "Pengenalan & Sejarah Aksara Bali",
      subtitle: "Perjalanan lebih dari seribu tahun dari tanah liat hingga Unicode",
      estimatedMinutes: 5,
      recommendedFor: ["beginner"],
      badgeLabel: "Bilah 01 · Sejarah & Budaya",
      shortDescription:
        "Dua peran Aksara Bali serta 5 era sejarah mulai dari Stupika Pejeng abad ke-8 M hingga Pergub Bali No. 80 Tahun 2018.",
    },
    {
      id: 2,
      number: "02",
      slug: "/chapter/2",
      title: "Tata-Titi Penulisan & 18 Wianjana",
      subtitle: "Vokal inheren 'a', tulis mengalir, dan kerangka Ha–Nya",
      estimatedMinutes: 7,
      recommendedFor: ["beginner"],
      badgeLabel: "Bilah 02 · Fondasi Aksara",
      shortDescription:
        "Pahami cara kerja suku kata dasar, tanda carik siki & carik kalih, serta eksplorasi interaktif 18 Aksara Wianjana.",
    },
    {
      id: 3,
      number: "03",
      slug: "/chapter/3",
      title: "Pemakaian Pengangge Suara",
      subtitle: "Mengubah bunyi vokal a menjadi i, u, é, o, dan e",
      estimatedMinutes: 8,
      recommendedFor: ["beginner", "intermediate"],
      badgeLabel: "Bilah 03 · Tanda Vokal",
      shortDescription:
        "Kuasai ulu, suku, taleng, taleng tedong, pepet, huruf khusus ra repa & la lenga, serta 4 aturan wajib penulisan vokal.",
    },
    {
      id: 4,
      number: "04",
      slug: "/chapter/4",
      title: "Pemakaian Pengangge Tengenan",
      subtitle: "Konsonan mati -ng, -r, -h, dan tanda pemati adeg-adeg",
      estimatedMinutes: 8,
      recommendedFor: ["intermediate"],
      badgeLabel: "Bilah 04 · Konsonan Mati",
      shortDescription:
        "Pelajari kapan wajib memakai cecek, surang, bisah, dan adeg-adeg, serta aturan posisi tengah vs akhir kata.",
    },
    {
      id: 5,
      number: "05",
      slug: "/final-quiz",
      title: "Ujian Lontar",
      subtitle: "Evaluasi menyeluruh Bab 1–4 & papan nama ruang publik Bali",
      estimatedMinutes: 6,
      recommendedFor: ["explorer"],
      badgeLabel: "Bilah 05 · Evaluasi Akhir",
      shortDescription:
        "10 soal campuran pilihan ganda dan membaca kalimat Aksara Bali lengkap dengan diagnostik penguasaan per bab.",
    },
  ],
  chapter1: {
    id: 1,
    title: "Pengenalan & Sejarah Aksara Bali",
    subtitle: "Dari Stupika Pejeng Abad ke-8 M hingga Ruang Publik & Dunia Digital",
    introHeading: "Lebih dari Sekadar Huruf",
    introParagraphs: [
      "Aksara Bali bukan sekadar huruf untuk mencatat bahasa. Bagi masyarakat Bali, tulisan ini punya dua peran sekaligus: untuk kebutuhan sehari-hari (menulis surat, cerita, dan aturan adat) serta untuk hal-hal suci (mantra dan upacara keagamaan).",
      "Cara membacanya pun khas: setiap huruf dasarnya otomatis sudah berbunyi 'a' (seperti ha, na, ca), dan bunyi tersebut bisa diubah menjadi i, u, é, o, e atau dimatikan dengan menambahkan tanda kecil di sekitarnya.",
    ],
    dualRoles: {
      secularTitle: "Peran Sehari-hari (Profan)",
      secularDescription:
        "Digunakan untuk menulis surat menyurat, karya sastra, catatan sejarah keluarga, awig-awig (aturan adat desa), serta papan nama ruang publik di Bali.",
      sacredTitle: "Peran Suci (Sakral)",
      sacredDescription:
        "Digunakan untuk menuliskan mantra, doa, lontar usada (pengobatan tradisional), serta aksara suci dalam upacara keagamaan Hindu Bali.",
    },
    historyHeading: "5 Era Perjalanan Sejarah Aksara Bali",
    historyIntro:
      "Sebagai warisan hidup, Aksara Bali telah melewati perjalanan panjang lebih dari seribu tahun dengan terus 'berganti raga' mengikuti zaman. Jejaknya berawal dari cetakan tanah liat dan pahatan batu kuno, bertransformasi menjadi goresan halus di atas daun lontar, masuk ke mesin huruf cetak logam, hingga kini menjelma menjadi kode biner di layar gawai kita.",
    eras: [
      {
        id: "era-1",
        period: "Abad ke-8 M",
        title: "Jejak Awal di Cetakan Tanah Liat",
        summary:
          "Aksara Bali berasal dari perkembangan huruf kuno India (Pallawa dan Pra-Nagari). Menariknya, bukti tulisan paling awal di Bali bukanlah prasasti kerajaan yang megah, melainkan cetakan tanah liat kecil (stupika) di Pejeng, Gianyar yang berisi mantra agama Buddha.",
        keyArtifact: "Stupika Tanah Liat di Pejeng, Gianyar",
        significance:
          "Menandai masuknya tradisi tulis dari aksara Pallawa dan Pra-Nagari ke Bali pada abad ke-8 Masehi.",
      },
      {
        id: "era-2",
        period: "Abad ke-9–10 M",
        title: "Lahirnya Aksara Bali Kuno di Atas Batu",
        summary:
          "Aksara Bali Kuno mulai terbentuk dari huruf Kawi Awal. Bukti tertua yang mencantumkan tahun pembuatan adalah Prasasti Sukawana A I (882 M). Setelah itu, muncul Prasasti Blanjong (913/914 M) yang terkenal dengan teknik tulis silangnya: bahasa Bali Kuno ditulis memakai huruf Pra-Nagari, sedangkan bahasa Sanskerta ditulis memakai huruf Bali Kuno.",
        keyArtifact: "Prasasti Sukawana A I (882 M) & Prasasti Blanjong (913/914 M)",
        significance:
          "Membuktikan keberadaan sistem tulis Bali Kuno yang berdampingan dengan Pra-Nagari di atas media batu.",
      },
      {
        id: "era-3",
        period: "Abad ke-11–15 M",
        title: "Bentuk Huruf Berubah Membulat di Daun Lontar",
        summary:
          "Saat kebiasaan menulis beralih dari batu ke daun lontar pada masa Kawi Akhir hingga Majapahit, bentuk hurufnya berubah dari kaku menjadi melengkung dan bulat. Bentuk ini bukan hanya agar terlihat rapi, melainkan supaya serat daun lontar tidak mudah sobek saat digores menggunakan pisau kecil (pengrupak).",
        keyArtifact: "Naskah Daun Lontar & Pisau Pengrupak",
        significance:
          "Alasan ergonomis dan material daun lontar melahirkan estetika lengkung khas Aksara Bali hingga hari ini.",
      },
      {
        id: "era-4",
        period: "1874–1928",
        title: "Masa Belanda: Dicetak, Diselamatkan, sekaligus Tergeser",
        summary:
          "Era penjajahan Belanda membawa dua dampak sekaligus. Di satu sisi, Aksara Bali mulai dicetak memakai huruf logam (seperti pada kamus H.N. van der Tuuk tahun 1897) dan ribuan naskah lontar berhasil diselamatkan lewat pendirian Gedong Kirtya di Singaraja (1928). Namun di sisi lain, sekolah modern buatan Belanda membuat huruf Latin perlahan menggeser pemakaian Aksara Bali.",
        keyArtifact: "Kamus Van der Tuuk (1897) & Gedong Kirtya Singaraja (1928)",
        significance:
          "Pelestarian naskah lewat cetak logam dan museum perpustakaan lontar di tengah tantangan tergesernya aksara oleh huruf Latin.",
      },
      {
        id: "era-5",
        period: "1957–Kini",
        title: "Aturan Baru, Masuk Dunia Digital, dan Ruang Publik",
        summary:
          "Agar tetap sesuai dengan perkembangan zaman, aturan penulisan Aksara Bali (Pasang Aksara) rutin diperbarui lewat Pasamuhan Agung Bahasa Bali (1957 hingga 2023). Berkat hadirnya huruf komputer Bali Simbar (1996), Aksara Bali resmi masuk ke standar digital internasional Unicode 5.0 (2006), lalu diwajibkan tampil di papan nama jalan, kantor, dan tempat umum lewat Pergub Bali No. 80 Tahun 2018.",
        keyArtifact:
          "Pasamuhan Agung (1957–2023), Bali Simbar (1996), Unicode 5.0 (2006), Pergub Bali No. 80/2018",
        significance:
          "Menjamin Aksara Bali hidup di perangkat modern dan hadir nyata di seluruh papan nama ruang publik Bali.",
      },
    ],
    publicSignsHeading: "Aksara Bali di Ruang Publik Masa Kini",
    publicSignsIntro:
      "Berkat Pergub Bali No. 80 Tahun 2018, kamu dapat menjumpai Aksara Bali ditempatkan di bagian paling atas papan nama sekolah, kantor pemerintahan, pasar tradisional, hingga pusat perbelanjaan di Bali.",
    publicExamples: [
      {
        id: "sign-1",
        title: "Papan Nama Pasar Tradisional",
        location: "Denpasar, Bali",
        balineseText: "ᬧᬲᬃ ᬩᬤᬸᬂ",
        latinText: "Pasar Badung",
        context: "Papan nama pasar rakyat & ikon kota Denpasar",
        note: "Memakai pengangge tengenan surang (-r) pada 'Pasar' dan suku (-u) + cecek (-ng) pada 'Badung'.",
      },
      {
        id: "sign-2",
        title: "Papan Nama Kawasan Suci & Wisata",
        location: "Karangasem, Bali",
        balineseText: "ᬧᬸᬭ ᬩᭂᬲᬓᬶᬄ",
        latinText: "Pura Besakih",
        context: "Penanda kompleks pura dan destinasi budaya",
        note: "Memakai suku (u), pepet (e lemah), ulu (i), dan bisah (-h) pada akhir kata 'Besakih'.",
      },
      {
        id: "sign-3",
        title: "Papan Nama Fasilitas Umum / Kesehatan",
        location: "Fasilitas Publik Bali",
        balineseText: "ᬭᬸᬫᬄ ᬲᬓᬶᬢ᭄",
        latinText: "Rumah Sakit",
        context: "Papan nama sekolah, rumah sakit, kantor layanan publik, dan mal",
        note: "Memperlihatkan pemakaian bisah (-h) dan adeg-adeg (᭄) untuk mematikan konsonan akhir 't'.",
      },
      {
        id: "sign-4",
        title: "Papan Nama Sekolah Dasar",
        location: "Lingkungan Pendidikan Bali",
        balineseText: "ᬲᭂᬓᭀᬮᬄ ᬤᬲᬃ",
        latinText: "Sekolah Dasar",
        context: "Gerbang sekolah negeri dan swasta sesuai Pergub Bali No. 80/2018",
        note: "Memadukan pepet (e lemah) pada 'se-', taleng tedong (-o) pada '-ko-', bisah (-h) pada 'Sekolah', dan surang (-r) pada 'Dasar'.",
      },
      {
        id: "sign-5",
        title: "Papan Nama Jalan Utama",
        location: "Denpasar, Bali",
        balineseText: "ᬚᬮᬦ᭄ ᬕᬚᬄ ᬫᬤ",
        latinText: "Jalan Gajah Mada",
        context: "Penanda koridor jalan protokol dan kawasan perdagangan",
        note: "Menampilkan adeg-adeg (᭄) di akhir kata mandiri 'Jalan' dan bisah (-h) di akhir kata 'Gajah'.",
      },
    ],
    quizHeading: "Kuis Kilas Sejarah Aksara Bali",
    quizIntro:
      "Uji pemahamanmu mengenai perjalanan sejarah Aksara Bali melalui 3 pertanyaan berikut untuk menandai Bab 1 selesai.",
    quiz: [
      {
        id: "ch1-q1",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Bukti tulisan paling awal di Bali yang ditemukan dari abad ke-8 M bukanlah prasasti megah kerajaan, melainkan...",
        options: [
          "Naskah daun lontar berbahasa Kawi Akhir di Majapahit",
          "Cetakan tanah liat kecil (stupika) di Pejeng, Gianyar berisi mantra Buddha",
          "Kamus cetak huruf logam karya H.N. van der Tuuk",
          "Prasasti batu berteknik tulis silang di Sanur",
        ],
        correctIndex: 1,
        explanation:
          "Jejak tulisan tertua di Bali berasal dari abad ke-8 M berupa cetakan tanah liat kecil (stupika) di Pejeng, Gianyar yang memuat mantra agama Buddha berakar dari aksara India.",
      },
      {
        id: "ch1-q2",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Mengapa pada abad ke-11–15 M bentuk huruf Aksara Bali berubah dari kaku menjadi melengkung dan membulat?",
        options: [
          "Agar mudah dicetak dengan mesin cetak logam buatan Belanda",
          "Karena mengikuti gaya kaligrafi kuas dari Tiongkok",
          "Agar serat daun lontar tidak mudah sobek saat digores pisau kecil (pengrupak)",
          "Untuk menyesuaikan ukuran layar komputer pada font Bali Simbar",
        ],
        correctIndex: 2,
        explanation:
          "Saat media tulis beralih dari batu ke daun lontar, goresan tajam dan bersudut mudah merobek serat daun. Bentuk membulat membuat pisau pengrupak meluncur aman tanpa merusak daun.",
      },
      {
        id: "ch1-q3",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Regulasi dan tonggak digital yang membawa Aksara Bali tampil wajib di papan nama ruang publik serta resmi terbaca perangkat modern secara berurutan adalah...",
        options: [
          "Gedong Kirtya (1928) dan Prasasti Sukawana A I (882 M)",
          "Unicode 5.0 (2006) dan Pergub Bali No. 80 Tahun 2018",
          "Prasasti Blanjong (913 M) dan Kamus Van der Tuuk (1897)",
          "Pasamuhan Agung (1957) dan Stupika Pejeng (Abad ke-8 M)",
        ],
        correctIndex: 1,
        explanation:
          "Setelah hadirnya Bali Simbar (1996), Aksara Bali resmi masuk standar digital Unicode 5.0 pada tahun 2006, lalu penggunaannya di ruang publik diwajibkan lewat Pergub Bali No. 80 Tahun 2018.",
      },
    ],
  },
  chapter2: {
    id: 2,
    title: "Tata-Titi Penulisan & 18 Aksara Wianjana",
    subtitle: "Aturan Dasar Penulisan dan Kerangka Utama Aksara Bali",
    tataTitiHeading: "Tata-Titi (Aturan) Penulisan Aksara Bali",
    tataTitiIntro:
      "Sebelum menghafal huruf satu per satu, pahami tiga prinsip kerja cara membaca dan menulis Aksara Bali agar pola berpikirmu langsung tepat sasaran.",
    writingRules: [
      {
        id: "tata-1",
        title: "Setiap Wianjana Dasar Otomatis Bervokal 'a'",
        description:
          "Satu huruf Wianjana dasar setara dengan satu suku kata utuh berbunyi 'a'. Contohnya 'ᬢ' langsung dibaca 'ta', bukan bunyi mati 't'.",
        highlightGlyph: "ᬢ",
        highlightLabel: "Dibaca 'ta', bukan 't'",
        example: {
          glyph: "ᬫᬢ",
          latin: "mata",
          explanation: "Terdiri atas dua aksara: ᬫ (ma) + ᬢ (ta) → langsung terbaca 'mata'.",
        },
      },
      {
        id: "tata-2",
        title: "Ditulis Mengalir dari Kiri ke Kanan Tanpa Spasi",
        description:
          "Umumnya Aksara Bali ditulis mengalir bersambung dari kiri ke kanan tanpa spasi antarkata. Namun, spasi antarkata tetap boleh dipakai sementara sebagai alat bantu baca bagi pemula sebelum terbiasa menulis menyambung.",
        example: {
          glyph: "ᬗᬩ",
          latin: "ngaba",
          explanation: "Ditulis merapat tanpa jarak antar-huruf: ᬗ (nga) + ᬩ (ba).",
        },
      },
      {
        id: "tata-3",
        title: "Tanda Baca: Carik Siki (᭞) & Carik Kalih (᭟)",
        description:
          "Aksara Bali tidak memakai tanda koma (,) dan titik (.) seperti huruf Latin. Sebagai dasar, gunakan carik siki (᭞) untuk koma atau jeda singkat, dan carik kalih (᭟) untuk titik di akhir kalimat.",
        highlightGlyph: "᭞  ᭟",
        highlightLabel: "Carik siki (koma) · Carik kalih (titik)",
        example: {
          glyph: "ᬓᬘᬫᬢ᭟",
          latin: "kacamata.",
          explanation: "Diakhiri dengan carik kalih (᭟) sebagai penanda selesainya kalimat.",
        },
      },
    ],
    wianjanaHeading: "Pematerian Aksara Wianjana",
    wianjanaIntro:
      "Aksara Wianjana adalah huruf konsonan dalam sistem tulisan Aksara Bali. Jika diibaratkan sebuah rumah, Aksara Wianjana adalah kerangka utamanya: sebelum kamu menyentuh tanda vokal (pengangge suara) atau pemati huruf (pengangge tengenan), seluruh proses membaca dan menulis dimulai dari sini.",
    coreMechanism: {
      title: "Cara Kerja Dasar: Latin vs Aksara Bali",
      latinComparison:
        "Di huruf Latin, 'm' hanyalah bunyi mati. Kamu harus menambahkan huruf vokal 'a' agar bisa dibaca 'ma'.",
      balineseComparison:
        "Di Aksara Bali, setiap huruf Wianjana sudah otomatis membawa bunyi vokal 'a', seperti ha, na, ca, ra, ka, da, dan seterusnya.",
    },
    memorizationTip:
      "Tips menghafal cepat: hafalkan berurutan per baris ritmis — Ha-Na-Ca-Ra-Ka · Da-Ta-Sa-Wa-La · Ma-Ga-Ba-Nga · Pa-Ja-Ya-Nya.",
    summaryTakeaway:
      "Jadi, Aksara Wianjana adalah huruf pembentuk suku kata dasar dalam Aksara Bali yang menjadi pijakan utama sebelum bunyinya dimodifikasi oleh tanda vokal atau pemati huruf.",
    examplesHeading: "Contoh Penggunaan Aksara Wianjana",
    examples: [
      {
        glyph: "ᬫᬢ",
        latin: "Mata",
        breakdown: "ᬫ (ma) + ᬢ (ta)",
        meaning: "mata",
      },
      {
        glyph: "ᬗᬩ",
        latin: "Ngaba",
        breakdown: "ᬗ (nga) + ᬩ (ba)",
        meaning: "membawa",
      },
      {
        glyph: "ᬓᬘᬫᬢ",
        latin: "Kacamata",
        breakdown: "ᬓ (ka) + ᬘ (ca) + ᬫ (ma) + ᬢ (ta)",
        meaning: "kacamata",
      },
    ],
    quizHeading: "Kuis Aksara Wianjana",
    quizIntro:
      "Ubah rangkaian Aksara Wianjana berikut ke dalam ejaan Latin! Ingat bahwa setiap huruf dasar sudah bervokal 'a'.",
    quiz: [
      {
        id: "ch2-q1",
        type: "reading",
        chapterId: 2,
        prompt: "Bacalah gabungan dua Aksara Wianjana berikut:",
        balinesePrompt: "ᬜ + ᬫ",
        correctAnswer: "Nyama",
        acceptedAnswers: ["nyama"],
        meaning: "saudara / kerabat dalam bahasa Bali",
        hint: "ᬜ adalah aksara ke-18 (nya), dan ᬫ adalah aksara ke-11 (ma).",
        explanation:
          "ᬜ berbunyi 'nya' dan ᬫ berbunyi 'ma'. Jika digabungkan langsung dibaca 'nyama' (artinya saudara/kerabat).",
      },
      {
        id: "ch2-q2",
        type: "reading",
        chapterId: 2,
        prompt: "Bacalah gabungan dua Aksara Wianjana berikut:",
        balinesePrompt: "ᬗ + ᬘ",
        correctAnswer: "Ngaca",
        acceptedAnswers: ["ngaca"],
        meaning: "mengaca / bercermin",
        hint: "ᬗ adalah bunyi sengau 'nga', dan ᬘ adalah 'ca' (seperti pada 'kaca').",
        explanation:
          "ᬗ dibaca 'nga' dan ᬘ dibaca 'ca', sehingga membentuk kata 'ngaca'.",
      },
      {
        id: "ch2-q3",
        type: "reading",
        chapterId: 2,
        prompt: "Bacalah rangkaian tiga Aksara Wianjana berikut:",
        balinesePrompt: "ᬯ + ᬘ + ᬦ",
        correctAnswer: "Wacana",
        acceptedAnswers: ["wacana"],
        meaning: "wacana / naskah bacaan",
        hint: "Urutannya adalah wa + ca + na.",
        explanation:
          "ᬯ (wa) + ᬘ (ca) + ᬦ (na) langsung dibaca 'wacana' karena masing-masing membawa vokal inheren 'a'.",
      },
    ],
  },
  chapter3: {
    id: 3,
    title: "Pemakaian Pengangge Suara",
    subtitle: "Mengubah Vokal Inheren 'a' Menjadi i, u, é, o, dan e",
    introHeading: "Apa Itu Pengangge Suara?",
    introParagraphs: [
      "Pengangge Suara adalah tanda pengubah bunyi vokal yang dipasangkan pada Aksara Wianjana. Karena setiap huruf Wianjana yang berdiri polos (aksara lagna) otomatis berbunyi 'a', pengangge (yang secara harfiah berarti 'pakaian') bertugas mengganti bunyi 'a' tersebut menjadi i, u, é, e, atau o.",
    ],
    signsHeading: "Enam Bunyi Vokal Dasar & Tanda Pengangge Suara",
    signs: [
      {
        id: "suara-a",
        name: "Aksara Lagna (Polos)",
        sound: "a",
        glyph: "ᬓ",
        unicode: "Polos",
        position: "Tanpa tanda tambahan",
        description: "Huruf Wianjana yang berdiri tanpa pengangge apa pun sudah otomatis berbunyi 'a'.",
        sampleOnKa: { glyph: "ᬓ", latin: "ka" },
        examples: [{ glyph: "ᬫᬢ", latin: "mata", meaning: "mata" }],
      },
      {
        id: "ulu",
        name: "Ulu",
        sound: "i",
        glyph: "ᬶ",
        unicode: "U+1B36",
        position: "Di atas huruf Wianjana",
        description: "Mengubah vokal inheren 'a' menjadi bunyi 'i' yang jelas (seperti pada 'padi').",
        sampleOnKa: { glyph: "ᬓᬶ", latin: "ki" },
        examples: [{ glyph: "ᬧᬤᬶ᭟", latin: "Padi.", meaning: "padi" }],
      },
      {
        id: "suku",
        name: "Suku",
        sound: "u",
        glyph: "ᬸ",
        unicode: "U+1B38",
        position: "Menyambung di bawah huruf",
        description: "Mengubah vokal inheren 'a' menjadi bunyi 'u' bulat (seperti pada 'guru').",
        sampleOnKa: { glyph: "ᬓᬸ", latin: "ku" },
        examples: [{ glyph: "ᬕᬸᬭᬸ᭟", latin: "Guru.", meaning: "guru" }],
      },
      {
        id: "taleng",
        name: "Taleng",
        sound: "é",
        glyph: "ᬾ",
        unicode: "U+1B3E",
        position: "Di sebelah kiri huruf",
        description: "Mengubah vokal 'a' menjadi bunyi 'é' taling yang tegas (seperti pada 'saté' atau 'lélé').",
        sampleOnKa: { glyph: "ᬓᬾ", latin: "ké" },
        examples: [{ glyph: "ᬲᬢᬾ᭟", latin: "Saté.", meaning: "sate" }],
      },
      {
        id: "taleng-tedong",
        name: "Taleng Tedong",
        sound: "o",
        glyph: "ᭀ",
        unicode: "U+1B40",
        position: "Mengapit kiri & kanan huruf",
        description: "Gabungan taleng di kiri dan tedong di kanan yang mengubah bunyi 'a' menjadi 'o' (seperti 'kopi').",
        sampleOnKa: { glyph: "ᬓᭀ", latin: "ko" },
        examples: [{ glyph: "ᬓᭀᬧᬶ᭟", latin: "Kopi.", meaning: "kopi" }],
      },
      {
        id: "pepet",
        name: "Pepet",
        sound: "e (lemah)",
        glyph: "ᭂ",
        unicode: "U+1B42",
        position: "Di atas huruf Wianjana",
        description: "Mengubah bunyi 'a' menjadi 'e' pepet yang lemah/tengah (seperti pada 'meli' atau 'gedé').",
        sampleOnKa: { glyph: "ᬓᭂ", latin: "ke" },
        examples: [{ glyph: "ᬫᭂᬮᬶ᭟", latin: "Meli.", meaning: "membeli" }],
      },
    ],
    specialCharactersNote: {
      title: "Pengecualian Wajib untuk Bunyi 're' dan 'le'",
      description:
        "Dalam Pasang Aksara Bali, huruf ᬭ (ra) dan ᬮ (la) tidak pernah boleh dipasangi tanda pepet (ᭂ). Keduanya memiliki huruf tersendiri.",
      raRepa: {
        glyph: "ᬋ",
        name: "Ra Repa",
        unicode: "U+1B0B",
        example: { glyph: "ᬋᬕ᭟", latin: "Rega.", meaning: "harga" },
      },
      laLenga: {
        glyph: "ᬍ",
        name: "La Lenga",
        unicode: "U+1B0D",
        example: { glyph: "ᬍᬕ᭟", latin: "Lega.", meaning: "lega / senang" },
      },
    },
    rulesHeading: "4 Aturan Wajib Pemakaian Pengangge Suara",
    rules: [
      {
        number: 1,
        title: "Larangan Pepet pada Ra (ᬭ) dan La (ᬮ)",
        description:
          "Kedua huruf ini tidak boleh diberi tanda pepet (ᭂ). Bunyi 're' dan 'le' lemah harus diganti huruf khusus.",
        bulletPoints: [
          "Bunyi 're' lemah wajib diganti menjadi huruf ra repa (ᬋ). Contohnya: rega (ᬋᬕ).",
          "Bunyi 'le' lemah wajib diganti menjadi huruf la lenga (ᬍ). Contohnya: lega (ᬍᬕ) atau legu (ᬍᬕᬸ).",
        ],
        examples: [
          { glyph: "ᬋᬕ", latin: "rega", meaning: "harga" },
          { glyph: "ᬍᬕ", latin: "lega", meaning: "lega / rela" },
        ],
      },
      {
        number: 2,
        title: "Akhiran Bunyi 'e' pada Kata Terbuka Tetap Ditulis Polos",
        description:
          "Dalam percakapan Bali sehari-hari, kata seperti bapa, lima, teka, dan sega sering terdengar berakhir seperti 'e' (bape, lime, teke, sege). Namun ujung katanya tetap ditulis polos tanpa pepet!",
        examples: [
          { glyph: "ᬮᬶᬫ", latin: "lima (terucap lime)", meaning: "lima / tangan" },
          { glyph: "ᬢᭂᬓ", latin: "teka (terucap teke)", meaning: "datang" },
          { glyph: "ᬲᭂᬕ", latin: "sega (terucap sege)", meaning: "nasi" },
        ],
      },
      {
        number: 3,
        title: "Bedakan Taleng dan Pepet Lewat Bunyi di Mulut",
        description:
          "Bedakan taleng dan pepet melalui vokal pada kata yang ditulis: jika memakai huruf 'é' dengan tanda di atasnya gunakan taleng (ᬾ), sedangkan jika 'e' tanpa tanda di atasnya gunakan pepet (ᭂ). Bila dalam teks tidak diberi tanda diakritik, bedakan lewat bunyi di mulut. Contohnya pada kata 'gedé': 'ge-' jelas memakai pepet (ᬕᭂ), sedangkan '-dé' memakai taleng (ᬤᬾ).",
        examples: [
          { glyph: "ᬕᭂᬤᬾ", latin: "gedé", breakdown: "ᬕᭂ (ge pepet) + ᬤᬾ (dé taleng)", meaning: "besar" },
        ],
      },
      {
        number: 4,
        title: "Jangan Menumpuk Dua Pengangge Suara pada Satu Huruf",
        description:
          "Jika ada dua bunyi vokal berurutan di dalam satu kata, bunyi luncurannya wajib ditulis menggunakan huruf penyambung agar tanda vokal tidak menumpuk:",
        bulletPoints: [
          "i + vokal lain → sisipkan ya (ᬬ): biu ditulis ᬩᬶᬬᬸ (biyu).",
          "u + vokal lain → sisipkan wa (ᬯ): tua ditulis ᬢᬸᬯ (tuwa).",
          "a + vokal lain → umumnya ditopang ha (ᬳ): mai ditulis ᬫᬳᬶ (mahi).",
        ],
        examples: [
          { glyph: "ᬩᬶᬬᬸ", latin: "biu (biyu)", meaning: "pisang" },
          { glyph: "ᬢᬸᬯ", latin: "tua (tuwa)", meaning: "tua" },
          { glyph: "ᬫᬳᬶ", latin: "mai (mahi)", meaning: "ke sini / ayo" },
        ],
      },
    ],
    examplesHeading: "Contoh Penggunaan Pengangge Suara",
    examples: [
      { glyph: "ᬧᬤᬶ᭟", latin: "Padi.", meaning: "padi" },
      { glyph: "ᬕᬸᬭᬸ᭟", latin: "Guru.", meaning: "guru" },
      { glyph: "ᬲᬢᬾ᭟", latin: "Sate.", meaning: "sate" },
      { glyph: "ᬓᭀᬧᬶ᭟", latin: "Kopi.", meaning: "kopi" },
      { glyph: "ᬫᭂᬮᬶ᭟", latin: "Meli.", meaning: "membeli" },
      { glyph: "ᬋᬕ᭟", latin: "Rega.", meaning: "harga" },
      { glyph: "ᬍᬕᬸ᭟", latin: "Legu.", meaning: "nyamuk" },
      { glyph: "ᬲᬶᬬᬸ᭟", latin: "Siu.", meaning: "seribu (sisipan ya)" },
      { glyph: "ᬤᬸᬯᬾ᭟", latin: "Dué.", meaning: "milik / punya (sisipan wa)" },
    ],
    quizHeading: "Kuis Pengangge Suara",
    quizIntro:
      "Jawab 5 soal pemahaman aturan dan pembacaan kalimat ber-pengangge suara berikut untuk menyelesaikan Bab 3.",
    quiz: [
      {
        id: "ch3-q1",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Kata bahasa Bali 'gedé' memakai dua bunyi 'e' yang berbeda (ge- lemah dan -dé tegas). Penulisan yang tepat adalah...",
        options: ["ᬕᬾᬤᬾ", "ᬕᭂᬤᭂ", "ᬕᬾᬤᭂ", "ᬕᭂᬤᬾ"],
        correctIndex: 3,
        explanation:
          "Suku kata pertama 'ge-' berbunyi lemah sehingga memakai pepet (ᬕᭂ), sedangkan suku kata kedua '-dé' berbunyi tegas sehingga memakai taleng (ᬤᬾ) → ᬕᭂᬤᬾ.",
      },
      {
        id: "ch3-q2",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Dalam kaidah Pasang Aksara Bali, huruf ᬭ (ra) dan ᬮ (la) tidak boleh diberi tanda pepet (ᭂ). Sebagai gantinya, bunyi re dan le lemah masing-masing ditulis menggunakan...",
        options: [
          "Taleng (ᬾ) dan pepet (ᭂ)",
          "Ra repa (ᬋ) dan la lenga (ᬍ)",
          "Ulu (ᬶ) dan suku (ᬸ)",
          "Taleng (ᬾ) dan ulu (ᬶ)",
        ],
        correctIndex: 1,
        explanation:
          "Larangan pepet pada ra dan la diatasi dengan aksara suara tersendiri: ra repa (ᬋ) untuk bunyi 're' lemah dan la lenga (ᬍ) untuk bunyi 'le' lemah.",
      },
      {
        id: "ch3-q3",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Agar dua pengangge suara tidak menumpuk saat dua vokal bertemu dalam satu kata, bunyi luncuran setelah vokal i dan setelah vokal u masing-masing ditulis menggunakan huruf...",
        options: [
          "ᬳ (ha) dan ᬭ (ra)",
          "ᬮ (la) dan ᬳ (ha)",
          "ᬬ (ya) dan ᬯ (wa)",
          "ᬓ (ka) dan ᬦ (na)",
        ],
        correctIndex: 2,
        explanation:
          "Luncuran setelah vokal 'i' disisipkan huruf ya (ᬬ), sedangkan setelah vokal 'u' disisipkan huruf wa (ᬯ), misalnya pada biu (ᬩᬶᬬᬸ) dan tua (ᬢᬸᬯ).",
      },
      {
        id: "ch3-q4",
        type: "reading",
        chapterId: 3,
        prompt: "Bacalah kalimat ber-pengangge suara berikut ke dalam huruf Latin:",
        balinesePrompt: "ᬳᬶᬩᬸ ᬫᭂᬮᬶ ᬩᬶᬬᬸ᭟",
        correctAnswer: "Ibu meli biu.",
        acceptedAnswers: ["ibu meli biu", "ibu meli biu.", "ibu meli biyu", "ibu meli biyu."],
        meaning: "Ibu membeli pisang.",
        hint: "Perhatikan pepet pada ᬫᭂ (me) dan sisipan ya (ᬬ) pada kata terakhir.",
        explanation:
          "ᬳᬶᬩᬸ dibaca 'Ibu', ᬫᭂᬮᬶ dibaca 'meli' (membeli), dan ᬩᬶᬬᬸ ditulis memakai sisipan ya untuk kata 'biu' (pisang). Tanda ᭟ adalah titik akhir kalimat.",
      },
      {
        id: "ch3-q5",
        type: "reading",
        chapterId: 3,
        prompt: "Bacalah kalimat ber-pengangge suara berikut ke dalam huruf Latin:",
        balinesePrompt: "ᬲᭀᬭᬾ ᬩᬧ ᬫᭂᬮᬶ ᬮᬾᬮᬾ᭟",
        correctAnswer: "Soré bapa meli lélé.",
        acceptedAnswers: [
          "sore bapa meli lele",
          "sore bapa meli lele.",
          "soré bapa meli lélé",
          "soré bapa meli lélé.",
        ],
        meaning: "Sore hari ayah membeli ikan lele.",
        hint: "Kata pertama memakai taleng tedong (o) dan taleng (é); kata kedua tetap ditulis polos meski sering terucap 'bape'.",
        explanation:
          "ᬲᭀᬭᬾ = Soré, ᬩᬧ = bapa (akhiran terbuka tetap polos), ᬫᭂᬮᬶ = meli, dan ᬮᬾᬮᬾ = lélé.",
      },
    ],
  },
  chapter4: {
    id: 4,
    title: "Pemakaian Pengangge Tengenan",
    subtitle: "Menutup Suku Kata dengan Cecek, Surang, Bisah, dan Adeg-adeg",
    introHeading: "Cara Kerja Pengangge Tengenan",
    introParagraphs: [
      "Pengangge Tengenan adalah tanda baca yang berfungsi mematikan bunyi vokal 'a' pada Aksara Wianjana sehingga menghasilkan bunyi konsonan mati (suku kata tertutup, seperti -ng, -r, -h, -k, -n, atau -t).",
      "Jika Pengangge Suara mengubah vokal 'a' menjadi i, u, é, e, atau o, maka Pengangge Tengenan mencabut vokal 'a' tersebut.",
    ],
    generalRulesHeading: "Prinsip Utama Sebelum Memasang Tengenan",
    generalRules: [
      {
        id: "teng-gen-1",
        title: "Cek Jenis Konsonan Matinya Terlebih Dahulu",
        description:
          "Jika bunyi matinya -ng, -r, atau -h, JANGAN menulis huruf ᬗ, ᬭ, atau ᬳ lalu diberi adeg-adeg. Pasangkan langsung cecek (ᬂ) untuk -ng, surang (ᬃ) untuk -r, atau bisah (ᬄ) untuk -h pada huruf suku kata tersebut. Untuk konsonan mati lain (seperti -k, -l, -n, -t, -s), tulis konsonannya dulu lalu tempelkan adeg-adeg (᭄) di belakangnya.",
        example: {
          glyph: "ᬓᬧᬮ᭄",
          latin: "kapal",
          explanation: "ᬓ (ka) + ᬧ (pa) + ᬮ (la) + ᭄ (adeg-adeg) → ᬓᬧᬮ᭄.",
        },
      },
      {
        id: "teng-gen-2",
        title: "Jangan Memasang Pengangge Suara pada Huruf Ber-adeg-adeg",
        description:
          "Huruf terakhir yang diberi adeg-adeg (᭄) sudah mati total vokalnya sehingga tidak pernah boleh diberi ulu, suku, taleng, atau pepet. Contohnya pada kata 'sakit' (ᬲᬓᬶᬢ᭄), ulu (ᬶ) dipasang di huruf ᬓ menjadi 'ki', sedangkan adeg-adeg dipasang pada ᬢ polos (t).",
        highlightGlyph: "ᬲᬓᬶᬢ᭄",
        highlightLabel: "sakit (ulu di ᬓ, adeg-adeg di ᬢ polos)",
        example: {
          glyph: "ᬲᬓᬶᬢ᭄",
          latin: "sakit",
          explanation: "ᬲ (sa) + ᬓᬶ (ki) + ᬢ᭄ (t mati) → sakit.",
        },
      },
    ],
    signsHeading: "4 Tanda Pengangge Tengenan",
    signs: [
      {
        id: "surang",
        name: "Surang",
        sound: "-r",
        glyph: "ᬃ",
        unicode: "U+1B03",
        position: "Di atas suku kata",
        description: "Mematikan/menambahkan bunyi konsonan -r. Paling fleksibel karena bisa dipakai di tengah maupun akhir kata.",
        sampleOnKa: { glyph: "ᬓᬃ", latin: "kar" },
        examples: [
          { glyph: "ᬧᬲᬃ", latin: "pasar", meaning: "pasar" },
          { glyph: "ᬓᬸᬃᬲᬶ", latin: "kursi", meaning: "kursi" },
        ],
      },
      {
        id: "cecek",
        name: "Cecek",
        sound: "-ng",
        glyph: "ᬂ",
        unicode: "U+1B02",
        position: "Titik kecil di atas kanan suku kata",
        description: "Mematikan/menambahkan bunyi sengau -ng wajib di akhir kata. Tidak boleh dipakai di tengah kata.",
        sampleOnKa: { glyph: "ᬓᬂ", latin: "kang" },
        examples: [
          { glyph: "ᬩᬯᬂ", latin: "bawang", meaning: "bawang" },
          { glyph: "ᬕᭂᬤᬂ", latin: "gedang", meaning: "pepaya" },
        ],
      },
      {
        id: "bisah",
        name: "Bisah",
        sound: "-h",
        glyph: "ᬄ",
        unicode: "U+1B04",
        position: "Dua lingkaran vertikal di kanan suku kata",
        description: "Mematikan/menambahkan bunyi napas -h wajib di akhir kata. Tidak boleh dipakai di tengah kata.",
        sampleOnKa: { glyph: "ᬓᬄ", latin: "kah" },
        examples: [
          { glyph: "ᬳᬸᬫᬄ", latin: "umah", meaning: "rumah" },
          { glyph: "ᬲᬯᬄ", latin: "sawah", meaning: "sawah" },
        ],
      },
      {
        id: "adeg-adeg",
        name: "Adeg-adeg",
        sound: "Pemati vokal (-k, -l, -n, -t, -s, dll.)",
        glyph: "᭄",
        unicode: "U+1B44",
        position: "Di kanan belakang aksara",
        description: "Mencabut vokal 'a' pada konsonan selain -ng, -r, -h. Umumnya diletakkan hanya di akhir kata mandiri atau ujung kalimat.",
        sampleOnKa: { glyph: "ᬓ᭄", latin: "k" },
        examples: [
          { glyph: "ᬧᬦᬓ᭄", latin: "panak", meaning: "anak" },
          { glyph: "ᬩᭂᬘᬶᬓ᭄", latin: "becik", meaning: "baik / bagus" },
        ],
      },
    ],
    perSignRulesHeading: "Aturan Lengkap Per Tanda Tengenan",
    perSignRules: [
      {
        number: 1,
        title: "Surang (ᬃ) — Bebas di Tengah maupun Akhir Kata",
        description:
          "Surang adalah tanda tengenan yang paling fleksibel. Kamu dapat memakainya di akhir kata maupun di tengah kata.",
        examples: [
          { glyph: "ᬧᬲᬃ", latin: "pasar", meaning: "akhir kata" },
          { glyph: "ᬤᬫᬃ", latin: "damar", meaning: "pelita (akhir kata)" },
          { glyph: "ᬓᬸᬃᬲᬶ", latin: "kursi", meaning: "tengah kata" },
          { glyph: "ᬕᬃᬧᬸ", latin: "garpu", meaning: "tengah kata" },
          { glyph: "ᬯᬃᬕ", latin: "warga", meaning: "tengah kata" },
          { glyph: "ᬓᭂᬃᬢᬲ᭄", latin: "kertas", meaning: "surang di tengah + adeg-adeg di akhir" },
        ],
      },
      {
        number: 2,
        title: "Cecek (ᬂ) — Wajib di Akhir Kata",
        description:
          "Di akhir kata selalu memakai cecek (ᬂ). Tidak boleh memakai cecek di tengah kata!",
        examples: [
          { glyph: "ᬩᬯᬂ", latin: "bawang", meaning: "bawang" },
          { glyph: "ᬕᭂᬤᬂ", latin: "gedang", meaning: "pepaya" },
          { glyph: "ᬢᬸᬮᬂ", latin: "tulang", meaning: "tulang" },
        ],
      },
      {
        number: 3,
        title: "Bisah (ᬄ) — Wajib di Akhir Kata",
        description:
          "Di akhir kata selalu memakai bisah (ᬄ). Tidak boleh memakai bisah di tengah kata!",
        examples: [
          { glyph: "ᬳᬸᬫᬄ", latin: "umah", meaning: "rumah" },
          { glyph: "ᬲᬯᬄ", latin: "sawah", meaning: "sawah" },
          { glyph: "ᬢᬩᬸᬄ", latin: "tabuh", meaning: "gamelan / tabuh" },
        ],
      },
      {
        number: 4,
        title: "Adeg-adeg (᭄) — Umumnya Hanya di Akhir Kata atau Kalimat",
        description:
          "Adeg-adeg diletakkan di akhir kata mandiri atau ujung klausa/kalimat (tepat sebelum koma ᭞ atau titik ᭟). Adeg-adeg tidak boleh dipakai untuk mematikan konsonan di tengah kata (seperti bakti atau pantai) maupun di tengah kalimat nyejeh (tanpa spasi), karena peran tersebut diambil alih oleh gantungan atau gempelan di level menengah.",
        examples: [
          { glyph: "ᬧᬦᬓ᭄", latin: "panak", meaning: "anak" },
          { glyph: "ᬩᭂᬘᬶᬓ᭄", latin: "becik", meaning: "baik" },
        ],
      },
    ],
    examplesHeading: "Contoh Penerapan Pengangge Tengenan Sederhana",
    examples: [
      { glyph: "ᬧᬲᬃ᭟", latin: "Pasar.", meaning: "Memakai surang (-r)" },
      { glyph: "ᬲᬯᬄ᭟", latin: "Sawah.", meaning: "Memakai bisah (-h)" },
      { glyph: "ᬓᬧᬮ᭄᭟", latin: "Kapal.", meaning: "Memakai adeg-adeg (-l)" },
      { glyph: "ᬩᬮᬂ᭟", latin: "Balang.", meaning: "Memakai cecek (-ng)" },
    ],
    quizHeading: "Kuis Pengangge Tengenan",
    quizIntro:
      "Uji ketelitianmu membedakan cecek, surang, bisah, dan adeg-adeg pada 5 soal berikut untuk menuntaskan Bab 4.",
    quiz: [
      {
        id: "ch4-q1",
        type: "multiple-choice",
        chapterId: 4,
        prompt:
          "Mengapa kata 'pasar' dan 'sawah' tidak ditulis ᬧᬲᬭ᭄ dan ᬲᬯᬳ᭄, melainkan ᬧᬲᬃ dan ᬲᬯᬄ?",
        options: [
          "Karena adeg-adeg (᭄) hanya boleh dipakai pada kata yang terdiri dari tiga suku kata atau lebih.",
          "Karena konsonan mati -ng, -r, dan -h sudah memiliki tanda pemati khusus (cecek, surang, bisah) sehingga tidak memakai adeg-adeg.",
          "Karena huruf ᬭ (ra) dan ᬳ (ha) tidak boleh ditulis pada bagian akhir kata dalam Aksara Bali.",
          "Karena adeg-adeg (᭄) hanya dipakai untuk mematikan konsonan di awal kalimat.",
        ],
        correctIndex: 1,
        explanation:
          "Konsonan mati -ng, -r, dan -h masing-masing memiliki tanda pengangge tengenan tersendiri (cecek ᬂ, surang ᬃ, dan bisah ᬄ), sehingga tidak boleh ditulis dengan Wianjana + adeg-adeg.",
      },
      {
        id: "ch4-q2",
        type: "multiple-choice",
        chapterId: 4,
        prompt: "Perhatikan empat kata berikut secara berurutan. Urutan cara baca yang paling tepat adalah...",
        promptGlyph: "ᬲᬯᬂ · ᬲᬯᬃ · ᬲᬯᬄ · ᬲᬯᬦ᭄",
        options: [
          "sawar · sawang · sawah · sawan",
          "sawang · sawah · sawar · sawan",
          "sawang · sawar · sawah · sawan",
          "sawah · sawar · sawang · sawan",
        ],
        correctIndex: 2,
        explanation:
          "Semua suku kata pertama berbunyi 'sawa-', lalu ditutup berurutan oleh cecek (-ng → sawang), surang (-r → sawar), bisah (-h → sawah), dan na + adeg-adeg (-n → sawan).",
      },
      {
        id: "ch4-q3",
        type: "reading",
        chapterId: 4,
        prompt: "Bacalah kalimat ber-pengangge tengenan berikut:",
        balinesePrompt: "ᬩᬧ ᬓ ᬧᬲᬃ ᬗᬩ ᬩᬯᬂ᭟",
        correctAnswer: "Bapa ka pasar ngaba bawang.",
        acceptedAnswers: [
          "bapa ka pasar ngaba bawang",
          "bapa ka pasar ngaba bawang.",
        ],
        meaning: "Ayah pergi ke pasar membawa bawang.",
        hint: "Perhatikan surang (-r) pada 'pasar' dan cecek (-ng) pada 'bawang'.",
        explanation:
          "ᬩᬧ (Bapa) ᬓ (ka) ᬧᬲᬃ (pasar, surang) ᬗᬩ (ngaba) ᬩᬯᬂ᭟ (bawang., cecek + carik kalih).",
      },
      {
        id: "ch4-q4",
        type: "reading",
        chapterId: 4,
        prompt: "Bacalah kalimat ber-pengangge tengenan berikut:",
        balinesePrompt: "ᬕᬕᬄ ᬗᬫᬄ ᬧᬤᬂ ᬳᬮᬲ᭄᭟",
        correctAnswer: "Gagah ngamah padang alas.",
        acceptedAnswers: [
          "gagah ngamah padang alas",
          "gagah ngamah padang alas.",
          "gagah ngamah padang halas",
          "gagah ngamah padang halas.",
        ],
        meaning: "Gagah memakan rumput hutan.",
        hint: "Dua kata pertama berakhiran bisah (-h), kata ketiga cecek (-ng), kata keempat adeg-adeg pada ᬲ (-s).",
        explanation:
          "ᬕᬕᬄ (Gagah, bisah) ᬗᬫᬄ (ngamah, bisah) ᬧᬤᬂ (padang, cecek) ᬳᬮᬲ᭄᭟ (alas., adeg-adeg mematikan s).",
      },
      {
        id: "ch4-q5",
        type: "reading",
        chapterId: 4,
        prompt: "Bacalah kalimat ber-pengangge tengenan berikut:",
        balinesePrompt: "ᬯᬃᬕ ᬲᬩᬃ ᬜᬕ ᬧᬕᬃ ᬢᬫᬦ᭄᭟",
        correctAnswer: "Warga sabar nyaga pagar taman.",
        acceptedAnswers: [
          "warga sabar nyaga pagar taman",
          "warga sabar nyaga pagar taman.",
        ],
        meaning: "Warga dengan sabar menjaga pagar taman.",
        hint: "Perhatikan surang di tengah kata (warga) dan di akhir kata (sabar, pagar), serta adeg-adeg di akhir (taman).",
        explanation:
          "ᬯᬃᬕ = Warga (surang di tengah kata), ᬲᬩᬃ = sabar, ᬜᬕ = nyaga, ᬧᬕᬃ = pagar, ᬢᬫᬦ᭄᭟ = taman. (na + adeg-adeg).",
      },
    ],
  },
  finalQuiz: {
    id: 5,
    title: "Ujian Lontar (Final Mastery Quiz)",
    subtitle: "Evaluasi Menyeluruh Bab 1–4 & Penerapan Ruang Publik Bali",
    introHeading: "Saatnya Menguji Ketajaman Membacamu",
    introDescription:
      "Ujian Lontar menggabungkan 10 soal pilihan ganda dan membaca Aksara Bali dari sejarah, tata-titi penulisan, pengangge suara, pengangge tengenan, hingga papan nama nyata di ruang publik Bali.",
    examModeNotice:
      "Selama Ujian Lontar berlangsung, navigasi bilah lain disembunyikan sementara agar kamu fokus. Hasil akhir menampilkan diagnostik penguasaan per bab.",
    chapterLabels: {
      1: "Bab 1 · Sejarah & Budaya",
      2: "Bab 2 · Tata-Titi & Wianjana",
      3: "Bab 3 · Pengangge Suara",
      4: "Bab 4 · Pengangge Tengenan",
    },
    questions: [
      {
        id: "fq-1",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Prasasti Blanjong (913/914 M) di Sanur terkenal unik karena menerapkan teknik tulis silang. Pasangan bahasa dan aksara yang digunakan pada prasasti ini adalah...",
        options: [
          "Bahasa Bali Kuno ditulis memakai huruf Pra-Nagari, sedangkan bahasa Sanskerta memakai huruf Bali Kuno",
          "Bahasa Melayu Kuno ditulis memakai huruf Pallawa, sedangkan bahasa Jawa Kuno memakai Bali Simbar",
          "Bahasa Sanskerta ditulis memakai huruf Latin, sedangkan bahasa Bali memakai huruf Kawi Akhir",
          "Bahasa Bali Kuno ditulis memakai daun lontar, sedangkan bahasa Sanskerta memakai stupika tanah liat",
        ],
        correctIndex: 0,
        explanation:
          "Prasasti Blanjong abad ke-10 M memadukan bahasa Bali Kuno dalam huruf Pra-Nagari dan bahasa Sanskerta dalam huruf Bali Kuno—menjadi tonggak penting lahirnya Aksara Bali Kuno.",
      },
      {
        id: "fq-2",
        type: "multiple-choice",
        chapterId: 1,
        prompt:
          "Lembaga yang didirikan pada tahun 1928 di Singaraja dan berjasa menyelamatkan ribuan naskah lontar Aksara Bali adalah...",
        options: [
          "Pasamuhan Agung Bahasa Bali",
          "Gedong Kirtya",
          "Balai Bali Simbar",
          "Prasasti Sukawana",
        ],
        correctIndex: 1,
        explanation:
          "Gedong Kirtya di Singaraja didirikan tahun 1928 dan berhasil menghimpun serta menyelamatkan ribuan naskah lontar Aksara Bali hingga kini.",
      },
      {
        id: "fq-3",
        type: "multiple-choice",
        chapterId: 2,
        prompt:
          "Manakah pasangan tanda baca yang berfungsi sebagai koma (jeda singkat) dan titik (akhir kalimat) dalam Tata-Titi Aksara Bali?",
        options: [
          "Pepet (ᭂ) untuk koma dan bisah (ᬄ) untuk titik",
          "Carik siki (᭞) untuk koma dan carik kalih (᭟) untuk titik",
          "Adeg-adeg (᭄) untuk koma dan surang (ᬃ) untuk titik",
          "Taleng (ᬾ) untuk koma dan cecek (ᬂ) untuk titik",
        ],
        correctIndex: 1,
        explanation:
          "Aksara Bali tidak memakai koma dan titik Latin; jeda singkat ditulis dengan carik siki (᭞) dan akhir kalimat ditutup dengan carik kalih (᭟).",
      },
      {
        id: "fq-4",
        type: "reading",
        chapterId: 2,
        prompt:
          "Bacalah rangkaian Aksara Wianjana dasar tanpa pengangge berikut:",
        balinesePrompt: "ᬓᬘᬫᬢ᭟",
        correctAnswer: "Kacamata.",
        acceptedAnswers: ["kacamata", "kacamata."],
        meaning: "kacamata",
        hint: "Terdiri atas ka + ca + ma + ta, diakhiri carik kalih.",
        explanation:
          "ᬓ (ka) + ᬘ (ca) + ᬫ (ma) + ᬢ (ta) + ᭟ (titik) membentuk kata 'Kacamata.'.",
      },
      {
        id: "fq-5",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Manakah penulisan kata 'rega' (harga) dan 'lega' (senang) yang paling sesuai dengan aturan Pasang Aksara Bali?",
        options: [
          "ᬭᭂᬕ dan ᬮᭂᬕ",
          "ᬋᬕ dan ᬍᬕ",
          "ᬭᬾᬕ dan ᬮᬾᬕ",
          "ᬭᬶᬕ dan ᬮᬶᬕ",
        ],
        correctIndex: 1,
        explanation:
          "Huruf ᬭ (ra) dan ᬮ (la) dilarang keras memakai pepet (ᭂ), sehingga wajib diganti ra repa (ᬋ) dan la lenga (ᬍ) → ᬋᬕ dan ᬍᬕ.",
      },
      {
        id: "fq-6",
        type: "multiple-choice",
        chapterId: 3,
        prompt:
          "Mengapa kata bahasa Bali 'lima' (yang kerap terdengar seperti 'lime' dalam percakapan) tetap ditulis ᬮᬶᬫ tanpa pepet di akhir?",
        options: [
          "Karena akhiran bunyi 'e' pada kata terbuka tetap ditulis polos tanpa pepet",
          "Karena huruf ma tidak boleh diberi pengangge suara apa pun",
          "Karena vokal 'a' hanya berlaku jika diikuti adeg-adeg",
          "Karena kata lima harus ditulis memakai sisipan ya",
        ],
        correctIndex: 0,
        explanation:
          "Sesuai aturan ke-2 Pengangge Suara: akhiran bunyi 'e' pada kata terbuka seperti bapa, lima, teka, dan sega tetap ditulis polos tanpa tanda pepet.",
      },
      {
        id: "fq-7",
        type: "reading",
        chapterId: 3,
        prompt:
          "Kamu melihat papan penunjuk kawasan wisata budaya di Bali bertuliskan Aksara Bali berikut. Bagaimana cara membacanya?",
        balinesePrompt: "ᬤᬾᬲ ᬲᬦᬸᬃ",
        correctAnswer: "Désa Sanur",
        acceptedAnswers: ["desa sanur", "désa sanur"],
        meaning: "Desa Sanur (Denpasar, Bali)",
        hint: "Huruf pertama memakai taleng (é); kata kedua ditutup tanda surang (-r).",
        explanation:
          "ᬤᬾᬲ dibaca 'Désa' (taleng + sa polos) dan ᬲᬦᬸᬃ dibaca 'Sanur' (sa + nu + surang).",
      },
      {
        id: "fq-8",
        type: "multiple-choice",
        chapterId: 4,
        prompt:
          "Di antara daftar kata berikut, manakah yang penulisan pengangge tengenannya SALAH karena melanggar aturan posisi cecek atau bisah?",
        options: [
          "ᬓᬸᬃᬲᬶ (kursi)",
          "ᬩᬂᬓᬸ (bangku)",
          "ᬧᬲᬃ (pasar)",
          "ᬳᬸᬫᬄ (umah)",
        ],
        correctIndex: 1,
        explanation:
          "Cecek (ᬂ) dan bisah (ᬄ) wajib dipakai di akhir kata saja dan dilarang di tengah kata. Hanya surang (ᬃ) yang boleh dipakai di tengah kata seperti pada kursi (ᬓᬸᬃᬲᬶ).",
      },
      {
        id: "fq-9",
        type: "reading",
        chapterId: 4,
        prompt:
          "Bacalah papan nama pasar tradisional ikonik di Denpasar yang tertulis di bawah ini:",
        balinesePrompt: "ᬧᬲᬃ ᬩᬤᬸᬂ",
        correctAnswer: "Pasar Badung",
        acceptedAnswers: ["pasar badung"],
        meaning: "Pasar Badung (Denpasar)",
        hint: "Kata pertama ditutup surang (-r), kata kedua bervokal suku (-u) dan ditutup cecek (-ng).",
        explanation:
          "ᬧᬲᬃ = Pasar (pa + sa + surang) dan ᬩᬤᬸᬂ = Badung (ba + du + cecek).",
      },
      {
        id: "fq-10",
        type: "reading",
        chapterId: 4,
        prompt:
          "Bacalah papan nama fasilitas umum di ruang publik Bali berikut dengan tepat:",
        balinesePrompt: "ᬭᬸᬫᬄ ᬲᬓᬶᬢ᭄",
        correctAnswer: "Rumah Sakit",
        acceptedAnswers: ["rumah sakit"],
        meaning: "Rumah Sakit",
        hint: "Perhatikan suku (u) dan bisah (-h) pada kata pertama, serta ulu (i) pada 'ki' dan adeg-adeg (᭄) pada 't' polos.",
        explanation:
          "ᬭᬸᬫᬄ = Rumah (ru + ma + bisah) dan ᬲᬓᬶᬢ᭄ = Sakit (sa + ki + t ber-adeg-adeg).",
      },
    ],
  },
};
