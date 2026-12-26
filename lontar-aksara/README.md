# Navaksara · Lab Belajar Interaktif Aksara Bali

Platform belajar Aksara Bali dwibahasa (`ID | EN`) berbasis web tanpa login dan tanpa penguncian bab. Mengusung tampilan **Tridatu Monochrome Obsidian** dengan dukungan **Mode Gelap & Terang**.

## Latar Belakang & Studi Kasus

Banyak pemula merasa Aksara Bali sulit dipelajari karena penjelasan terlalu teoretis, contoh kurang interaktif, dan takut salah saat berlatih. Navaksara memecahkan masalah tersebut dengan pendekatan belajar langsung dari praktik:

- Tidak perlu membuat akun atau membuka bab satu per satu.
- Aturan *Pasang Aksara* dasar dijelaskan dengan bahasa sehari-hari dan langsung bisa diuji di lab.
- Sistem kuis mengajak pengguna mencoba ulang sampai benar tanpa langsung membocorkan jawaban, sehingga pemahaman benar-benar terbentuk.

## Fitur Utama

- **Hero Interaktif (Meja Nyurat Lontar):** Papan contoh dengan pencahayaan WebGL2 (`LontarSunbeam`), pratinjau kata (`Bali`, `Sari`, `Kasur`), pembacaan suku kata langsung, dan tautan ke Lab Aksara.
- **Sejarah Aksara Bali (`01 · Sejarah`):** Linimasa horizontal (scroll runway di desktop, swipe halus di HP) dari Stupika Pejeng hingga ruang publik digital, lengkap dengan demo vokal bawaan `'a'`.
- **Kartu Aksara Bali (`02 · Kartu Aksara Bali`):** Transliterator nama Latin ke Aksara Bali berbasis aturan (*Ra Repa* `ᬋ`, *La Lenga* `ᬍ`, sisipan `ya`/`wa`, `cecek`, `surang`, `bisah`, `adeg-adeg`) dengan 3 tema kartu (**Ornamen Bali**, **Lontar**, **Papan Putih**), salin teks, dan ekspor PNG `1200×630`.
- **Jalur Belajar (`03 · Jalur Belajar`):** Tebakan singkat 3 kata Aksara Bali (`Baru Mulai`, `Sudah Kenal Huruf`, `Langsung Latihan`) yang responsif di HP dan desktop untuk menyorot bilah yang direkomendasikan.
- **Peta Belajar 4 Bilah Lontar (`04 · Peta Belajar`):** 4 bilah daun lontar gantung berfisika ayunan tali dan bandul **Pis Bolong** interaktif, lengkap dengan indikator skor tersimpan per bilah.
- **Lab Aksara Terpandu (`/lab`):** Penyusun suku kata terbuka hingga 3 suku kata dengan validasi aturan *Pasang Aksara* dasar secara real-time.
- **Kuis Bab & Ujian Lontar (`/ujian`):**
  - Evaluasi **3 kategori diagnostik**: `Wianjana`, `Pengangge Suara`, dan `Pengangge Tengenan`.
  - Mekanisme **ulangi sampai benar** tanpa membocorkan jawaban saat salah.
  - Validasi ketat tanda baca Latin untuk *carik kalih* (`᭟` = `.`) dan *carik siki* (`᭞` = `,`).
  - Auto-focus kembali ke kolom input atau pilihan tersisa saat jawaban belum tepat, plus navigasi tombol panah & `Enter`.
  - Penyimpanan skor dan rincian jawaban di `localStorage` serta draf progres sementara di `sessionStorage` agar progres tidak hilang saat berpindah halaman atau menekan *Back*.
- **Floating Wianjana (18 Huruf Dasar):** Panel cepat yang bisa digeser bebas dan memantul ke tepi kiri/kanan layar supaya tidak menutupi teks bacaan; otomatis disembunyikan selama mode Ujian Lontar.
- **Dwibahasa & Tema Adaptif:** Pergantian bahasa `ID | EN` dan tema `Dark | Light` tersimpan di browser pengguna.

## Optimasi Performa & CDN

- **Konversi Gambar ke WebP:** Seluruh gambar konten dan logo dikonversi ke `.webp` (hemat sekitar **80.7%**, dari `5.2 MB` menjadi `1.0 MB`) dengan transparansi RGBA terjaga pada logo, ditambah `loading="lazy"` dan `decoding="async"`.
- **Preload Aset Kritis:** Font lokal `NotoSansBalinese-Regular.woff2` dan gambar hero `hero-lontar.webp` dipreload dari `index.html`, dengan URL Google Fonts dirampingkan agar hanya memuat `IBM Plex Mono` dan `Plus Jakarta Sans`.
- **Edge CDN Caching:** Header `Cache-Control: public, max-age=31536000, immutable` tersedia di `vercel.json` (lengkap dengan SPA rewrite) dan `public/_headers` (Cloudflare Pages / Netlify).
- **Dukungan CDN Eksternal Opsional:** Semua gambar dirutekan lewat helper `src/lib/assets.ts`. Jika suatu saat aset statis dipindahkan ke CDN terpisah (misalnya Cloudflare R2, BunnyCDN, atau CloudFront), cukup isi variabel environment:

  ```bash
  VITE_ASSET_CDN_URL=https://cdn.domain-kamu.com
  ```

- **Optimasi Animasi & GPU Mobile:** Transisi blur berat pada gambar hero dihilangkan, loop `LontarLeaf` otomatis berhenti saat di luar layar (`useInView`), dan shader WebGL2 `LontarSunbeam` menurunkan resolusi serta men-throttle FPS pada perangkat sentuh.
- **Code Splitting:** Halaman bab, lab, dan ujian dimuat secara lazy (`React.lazy`) dengan chunk terpisah untuk `framer-motion`, `react`, dan `lucide-react`.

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
npm test         # Jalankan seluruh unit test (Vitest)
npm run lint     # Pemeriksaan kode (Oxlint)
npm run build    # Build produksi (tsc -b && vite build)
npm run preview  # Pratinjau hasil build produksi
```

## Struktur Proyek

```text
public/
  _headers                 # Cache-Control Edge CDN (Cloudflare Pages / Netlify)
  favicon.png              # Favicon situs
  icon-192.png             # Ikon sentuh perangkat
  og-banner.png            # Banner pratinjau tautan 1200x630
  fonts/                   # Noto Sans Balinese lokal (woff2)
  images/                  # Seluruh foto, ornamen, dan logo (.webp)
src/
  components/
    aksara/                # PenganggeGlyph & AksaraLabBuilder
    chapter/               # Blok materi bab & kartu contoh publik
    hero/                  # HeroSection, LontarSunbeam, LontarWorkbench, NavaksaraSplash
    home/                  # HistoryHorizontalSection & BalineseNameStudio
    layout/                # AppLayout, Navbar, Footer, LanguageToggle, ThemeToggle
    lontar/                # LevelSelector, LontarMap, LontarLeaf, PisBolongPendulum
    quiz/                  # SimpleQuiz & QuizSummary
    ui/                    # FloatingWianjana & PatraDivider
  context/                 # LanguageContext, LearningContext, ThemeContext
  data/                    # Kurikulum ID/EN & data 18 Wianjana
  hooks/                   # Custom hooks (useMediaQuery)
  lib/                     # assets.ts, balineseEngine.ts, floatingSnap.ts, quiz.ts + tests
  pages/                   # HomePage, ChapterPage, LabAksaraPage, FinalQuizPage
  types/                   # Definisi tipe TypeScript kurikulum & kuis
vercel.json                # Cache-Control Edge CDN & SPA rewrite untuk Vercel
```
