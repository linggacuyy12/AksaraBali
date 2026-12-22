# Navaksara · Lab Belajar Interaktif Aksara Bali

Platform edukasi web dwibahasa (`ID | EN`) untuk mempelajari Aksara Bali secara interaktif tanpa login dan tanpa penguncian bab. Mengusung visual **Tridatu Monochrome Obsidian** dengan nuansa naskah daun lontar.

## Fitur Utama

- **Hero Interaktif — Meja Nyurat Lontar:** Papan contoh interaktif dengan pencahayaan WebGL2 (`LontarSunbeam`), pratinjau kata (`Bali`, `Sari`, `Kasur`), pembacaan suku kata langsung, dan tautan ke Lab Aksara.
- **Linimasa Sejarah (`01 · Sejarah`):** Navigasi *horizontal scroll runway* di desktop dan *swipe* horizontal di mobile yang menelusuri perkembangan Aksara Bali dari Stupika Pejeng hingga ruang publik digital.
- **Kertu Aksara (`02 · Kertu Aksara`):** Transliterator nama Latin → Aksara Bali berbasis kaidah (Ra Repa `ᬋ`, La Lenga `ᬍ`, sisipan `ya`/`wa`, `cecek`, `surang`, `bisah`, `adeg-adeg`) dengan 3 gaya kartu (**Tridatu Noir**, **Lontar Prada**, **Papan Bali**), salin teks, dan ekspor PNG `1200×630`.
- **Jalur Belajar & Peta Lontar (`03` & `04`):** Profil awal opsional (`Pemula`, `Menengah`, `Penjelajah`) dan 4 Bilah Lontar gantung berfisika ayunan tali dengan bandul **Pis Bolong** interaktif.
- **Lab Aksara Terpandu (`/lab`):** Penyusun suku kata terbuka hingga 3 suku kata dengan validasi aturan *Pasang Aksara* dasar secara langsung.
- **Ujian Akhir Diagnostik (`/ujian`):** Evaluasi 4 kategori (*Sejarah*, *Wianjana*, *Pengangge Suara*, *Pengangge Tengenan*) lengkap dengan mode kunci Lab/Floating Wianjana selama ujian berlangsung.
- **Lembar Cepat 18 Wianjana:** Panel mengambang yang bisa dibuka kapan saja di luar mode ujian.

## Teknologi

- **React 19** + **TypeScript 7** + **Vite 8** (Rolldown)
- **Tailwind CSS v4**
- **Framer Motion**
- **React Router DOM v7**
- **Lucide React**
- **Vitest** & **Oxlint**

## Perintah Pengembangan

```bash
npm install      # Instal dependensi
npm run dev      # Jalankan server lokal Vite
npm test         # Jalankan unit test (Vitest)
npm run lint     # Pemeriksaan kode (Oxlint)
npm run build    # Build produksi (tsc -b && vite build)
npm run preview  # Pratinjau hasil build produksi
```

## Struktur Singkat

```text
public/
  fonts/         # Noto Sans Balinese lokal (woff2)
  images/        # Logo adaptif terang/gelap, foto lontar, arsip sejarah
src/
  components/
    aksara/      # PenganggeGlyph & AksaraLabBuilder
    chapter/     # Blok materi bab & kartu contoh publik
    hero/        # HeroSection, LontarSunbeam, LontarWorkbench, NavaksaraSplash
    home/        # HistoryHorizontalSection & BalineseNameStudio
    layout/      # AppLayout, Navbar (scroll-spy), Footer, LanguageToggle
    lontar/      # LevelSelector, LontarMap, LontarLeaf, PisBolongPendulum
    quiz/        # SimpleQuiz & QuizSummary
    ui/          # FloatingWianjana & PatraDivider
  context/       # LanguageContext & LearningContext (localStorage)
  data/          # Kurikulum ID/EN & data 18 Wianjana
  lib/           # balineseEngine.ts, transliterator, quiz normalizer
  pages/         # HomePage, ChapterPage, LabAksaraPage, FinalQuizPage
```
