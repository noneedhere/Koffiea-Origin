# Development Roadmap & Phased Execution Plan
## Indonesian Coffee Encyclopedia & Discovery Platform

> **Tujuan Dokumen:** Memandu pembangunan proyek secara **bertahap (incremental)** berdasarkan tingkat **kepentingan (importance)**, **urgensi (urgency)**, dan **ketergantungan teknis (dependencies)**.  
> **Aturan Eksekusi:** Setiap tahap diselesaikan, diuji, dan ditinjau terlebih dahulu sebelum melangkah ke tahap berikutnya. Tidak ada pengembangan "langsung jadi sekaligus" agar kualitas kode, akurasi data, dan tampilan visual tetap terjaga.

---

## 1. Matriks Prioritas & Urgensi

Pengurutan tahapan disusun mengikuti prinsip **Data & Fondasi → Fitur Inti (Signature) → Integrasi & Kredibilitas → Kualitas Rilis → Ekspansi**:

| Prioritas | Kategori | Tahap | Alasan Kepentingan & Urgensi |
|---|---|---|---|
| **P0 (Kritis & Mendesak)** | Fondasi Data, Aset & Sistem Inti | **Tahap 0, Tahap 1, Tahap 2** | Tanpa data resmi terverifikasi, arsitektur i18n, design tokens, dan validator skema, halaman UI yang dibangun akan penuh *dummy* dan rawan *refactor* besar. |
| **P1 (Inti MVP)** | Fitur Utama & Diferensiator | **Tahap 3, Tahap 4, Tahap 5** | Membangun nilai utama produk: Atlas Kopi Indonesia (*Origins*), Pusat Pengetahuan & Kesehatan (*Learn*), Entry Point (*Home*), dan Transparansi Sumber (*References*). |
| **P2 (Kelengkapan Rilis)** | Halaman Pendukung & Siap Publikasi | **Tahap 6, Tahap 7** | Melengkapi identitas proyek/portofolio (*About*), lalu mengunci kualitas produksi melalui QA lintas perangkat, aksesibilitas, SEO, performa, dan *deploy* Rp0. |
| **P3 (Opsional Pasca-MVP)** | Fitur Nilai Tambah | **Tahap 8** | Fitur pengayaan (Comparison, Glossary, Quiz, Statistik BPS/FAO) yang dikerjakan **hanya setelah** MVP stabil dan terpublikasi. |

---

## 2. Ringkasan Tracker Kemajuan

| Tahap | Nama Tahap | Prioritas | Status | Gate / Syarat Lanjut |
|---|---|---|---|---|
| **Tahap 0** | Keputusan Produk, Riset Data Resmi & Kurasi Aset Legal | P0 | `[x] Done (16 aset legal terverifikasi)` | Dataset 8 origin + sumber inti terverifikasi & aset hero/origin legal siap |
| **Tahap 1** | Inisialisasi Proyek, Design System & Fondasi Bilingual (i18n) | P0 | `[x] Done` | Build sukses, 5 shell halaman responsif, switch ID/EN berfungsi |
| **Tahap 2** | Data Layer, Content Engine (MDX + JSON) & Validator Otomatis | P0 | `[x] Done` | Script `validate:data` lolos 100% tanpa error |
| **Tahap 3** | Fitur Signature: Halaman `Origins` (Atlas Peta + Direktori + Detail) | P1 | `[x] Done` | Peta GeoJSON, filter sinkron, fallback daftar & 8 profil origin aktif |
| **Tahap 4** | Pusat Pengetahuan: Halaman `Learn` (Artikel Umum & Kesehatan + Detail) | P1 | `[x] Done` | Search/filter aktif, minimal 6 artikel ID/EN terverifikasi + sitasi inline |
| **Tahap 5** | Halaman `Home` (Editorial Landing) & `References` (Source Hub) | P1 | `[x] Done` | Seluruh preview Home dari data nyata, semua sitasi tertaut ke `/references` |
| **Tahap 6** | Halaman `About` (Story, Portofolio Developer, FAQ, Feedback, Contact) | P2 | `[x] Done` | FAQ keyboard-accessible, profil & jalur feedback valid terpasang |
| **Tahap 7** | QA Menyeluruh, Aksesibilitas, SEO, Optimasi & Deployment Rp0 | P2 | `[x] Done (Siap Deploy)` | Lint/type-check/build bersih, SEO/sitemap/README siap, tinggal hubungkan Cloudflare Pages |
| **Tahap 8** | Ekspansi Pasca-MVP (Comparison, Glossary, Quiz, Statistik, Origin+) | P3 | `[ ] Not Started` | Opsional bertahap setelah MVP live |

---

## 3. Rincian Tahapan Pengerjaan

---

### TAHAP 0 — Keputusan Produk, Verifikasi Data Resmi & Kurasi Aset Legal *(P0 — Urgent)*

**Mengapa harus pertama?**  
Dokumen `Coffee_Platform_Project_Structure.md` dan `Indonesian_Coffee_Official_Sources.md` mewajibkan nol data fiktif. Selain itu, audit `aset foto/` menemukan belum ada foto *landscape* resolusi tinggi maupun foto dokumenter origin Indonesia berlisensi jelas. Membereskan data dan aset di awal mencegah *rework* di tahap UI.

**Ruang Lingkup Pekerjaan:**
- [x] **0.1 Finalisasi Keputusan Pemilik Proyek:** Brand **Koffiea Origin**, hosting **Cloudflare Pages**, profil developer **Zidane Rosyidi** & link resmi, rekomendasi jalur feedback (`mailto:` + opsi form eksternal gratis), dan izin pengelolaan aset foto.
- [x] **0.2 Verifikasi Fakta 8 Origin Awal (`IDN-01` s.d. `IDN-08`):** Nomor/tanggal pendaftaran IG DJKI, kabupaten/provinsi (termasuk pemutakhiran Papua Pegunungan), rentang ketinggian, metode proses, dan koordinat representatif publik diverifikasi ke `src/data/origins.json`.
- [x] **0.3 Susun Inventaris Referensi Terverifikasi:** 30 entri referensi resmi (`SRC-DJKI`, `SRC-KEMENTAN`, `IDN-01..08`, `BOT-01..05`, `SRC-KEW`, `SRC-WCR`, `SRC-NCA`, `SRC-CQI`, `HIST-02..03`, `SRC-ICCRI`, `HEALTH-01..07`, `GEO-02`) disusun di `src/data/references.json`.
- [x] **0.4 Akuisisi Peta GeoJSON Indonesia:** Diunduh dari geoBoundaries (`IDN-ADM1-65028918`, lisensi ODbL 1.0) dan disederhanakan dari 3,3 MB menjadi **155,9 KB** (34 provinsi) di `public/maps/indonesia-provinces.geojson`.
- [x] **0.5 Kurasi Aset Visual Legal:** 16 aset berlisensi terbuka terverifikasi & terdaftar penuh atribusinya di `src/data/assets.json` (1 Hero dataran tinggi Indonesia `1920px`, 8 foto dokumenter origin Indonesia, 6 foto artikel editorial Wikimedia Commons, dan 1 GeoJSON ODbL 1.0).

**Deliverable:** Dokumen/draf data terverifikasi (`origins`, `references`, `assets` metadata) dan file `indonesia-provinces.geojson` siap pakai.

---

### TAHAP 1 — Inisialisasi Proyek, Design System & Fondasi Bilingual *(P0 — Critical System)*

**Mengapa penting & urgent?**  
Menetapkan tulang punggung arsitektur aplikasi, sistem desain *Editorial Atlas*, dan routing dwibahasa (`/id` & `/en`) sehingga semua fitur selanjutnya dibangun di atas fondasi yang seragam dan bebas utang teknis.

**Ruang Lingkup Pekerjaan:**
- [x] **1.1 Setup Repository & Tooling:** Inisialisasi Next.js (App Router, TypeScript strict, Tailwind CSS, ESLint), konfigurasi `next.config` untuk *static export* (`output: 'export'`, pengaturan optimasi gambar kompatibel static hosting), serta inisialisasi Git (`.gitignore`).
- [x] **1.2 Implementasi Design Tokens (`DESIGN_REFERENCE.md`):** Definisikan variabel warna (`Parchment`, `Soft White`, `Espresso`, `Deep Coffee`, `Coffee Brown`, `Terracotta`, `Warm Sand`, `Muted Olive`), skala tipografi (`Fraunces`/`Playfair Display` + `DM Sans`/`Inter`), spacing, radius, dan aturan `prefers-reduced-motion`.
- [x] **1.3 Sistem Routing & i18n Statis:**
  - Route `[locale]` mendukung `id` (default) dan `en` dengan `generateStaticParams`.
  - Pengalihan root (`/`) ke `/id` yang kompatibel dengan static hosting.
  - Kamus UI awal (`src/messages/id.json` dan `src/messages/en.json`) + helper i18n type-safe.
- [x] **1.4 Shared Layout & UI Primitives:**
  - `Header` (5 menu utama + active state), `MobileNavigation` (aksesibel keyboard), `LanguageSwitcher` (menjaga route/slug aktif), `SharedFooter`, `Breadcrumb`.
  - Komponen dasar: `Container`, `SectionHeading`, `Button`, `Badge`, `EmptyState`.
- [x] **1.5 Shell 5 Halaman Utama:** Buat kerangka responsif untuk `/[locale]`, `/[locale]/learn`, `/[locale]/origins`, `/[locale]/about`, dan `/[locale]/references` untuk memverifikasi alur navigasi dan responsivitas sejak dini.

**Acceptance Check:** `npm run lint`, `npm run type-check`, dan `npm run build` sukses; navigasi 5 menu dan pergantian bahasa ID ↔ EN bekerja mulus di desktop & mobile.

---

### TAHAP 2 — Data Layer, Content Engine & Validasi Otomatis *(P0 — Critical System)*

**Mengapa sebelum membangun halaman fitur?**  
Website ini berarsitektur *data-driven* dan *single source of truth*. Memastikan skema data, loader MDX/JSON, dan validator berjalan sebelum mengisi konten mencegah inkonsistensi sitasi, koordinat salah, atau error saat *static export*.

**Ruang Lingkup Pekerjaan:**
- [x] **2.1 Definisi TypeScript Contracts (`src/types/`):** Tipe ketat untuk `CoffeeOrigin`, `Region`, `ArticleFrontmatter`/`ArticleRecord`, `SourceReference`, `ImageAsset`, `FAQItem`, `LocalizedText`.
- [x] **2.2 Populate File Data Terstruktur (`src/data/`):** Dibuat `regions.json`, `references.json`, `assets.json`, `origins.json`, dan `faq.json` menggunakan hasil verifikasi resmi.
- [x] **2.3 Content Loader (`src/lib/content/`):**
  - Loader JSON tervalidasi Zod di `src/lib/content/data.ts`.
  - Loader MDX di `src/lib/content/articles.ts` lengkap dengan parsing frontmatter (`gray-matter`), penghitungan otomatis `readingTimeMinutes`, dan ekstraksi heading (`h2`/`h3`) untuk *Table of Contents*.
- [x] **2.4 Reusable Search & Filter Utilities (`src/lib/search/filters.ts`):** Fungsi pencarian *case-insensitive* dan filter multi-kriteria (client-safe) untuk origins, articles, dan references.
- [x] **2.5 Automated Validation Script (`scripts/validate-data.ts`):**
  - Validasi skema Zod untuk seluruh JSON & frontmatter MDX.
  - Cross-check `regionId`, `sourceIds`, `relatedOriginSlugs`, `coverAssetId`, keberadaan file di `public/`, ukuran & struktur GeoJSON (`< 300 KB`), serta paritas seluruh kunci i18n `id.json` vs `en.json`.

**Acceptance Check:** `npm run validate:data` berjalan cepat dan lolos 100% pada dataset awal.

---

### TAHAP 3 — Fitur Signature: Halaman `Origins` (Atlas Kopi Indonesia & Profil Origin) *(P1 — Core MVP)*

**Mengapa didahulukan di antara fitur halaman?**  
Eksplorasi origin kopi Indonesia melalui peta interaktif adalah **fitur pembeda utama (signature feature)** yang mewujudkan misi promosi kopi Indonesia sekaligus menjadi daya tarik utama portofolio web development.

**Ruang Lingkup Pekerjaan:**
- [x] **3.1 Interactive Coffee Atlas (`src/components/map/`):**
  - Integrasi Leaflet (`client-only` dengan `next/dynamic`) memuat `public/maps/indonesia-provinces.geojson`.
  - Styling peta bernuansa *Editorial Atlas* sesuai palet `DESIGN_REFERENCE.md`.
  - Marker kustom untuk 8 origin terverifikasi + popup editorial (nama, provinsi, ketinggian, ringkasan, CTA `View Full Profile`).
  - Kontrol zoom, tombol *Reset View*, pencegahan *scroll trapping*, dan daftar cepat aksesibel tanpa mouse.
- [x] **3.2 Synchronized Coffee Directory (`/[locale]/origins`):**
  - `SearchBar` (cari nama kopi, nama alternatif, provinsi, tag, proses) + filter Pulau/Region, Provinsi, dan Spesies.
  - Sinkronisasi real-time antara hasil filter direktori dan marker aktif di peta.
  - `OriginCard` grid (dengan 8 foto dokumenter Wikimedia Commons berlisensi terbuka), `result count`, tombol *Reset*, dan `EmptyState`.
- [x] **3.3 Template Reusable Origin Detail (`/[locale]/origins/[slug]`):**
  - 9 blok profil origin sesuai PRD Bagian 4.4 (Hero + foto & kredit, Snapshot Faktual, Geography + `OriginMiniMap`, History & Culture, Characteristics naratif + disclaimer, Cultivation & Processing, Status IG resmi DJKI, References & Asset Credits, Related Origins).
  - Penanganan jujur untuk field belum tersedia (`Data terverifikasi belum tersedia`).
- [x] **3.4 Konten Lengkap 8 Origin Awal (ID & EN):** 16 halaman statis (`/id/origins/[slug]` & `/en/origins/[slug]`) untuk `Gayo`, `Sumatera Mandailing`, `Java Preanger`, `Java Ijen-Raung`, `Kintamani Bali`, `Toraja`, `Flores Bajawa`, dan `Baliem Wamena`.

**Acceptance Check:** Semua 8 halaman `/id/origins/[slug]` dan `/en/origins/[slug]` ter-generate statis; filter dan peta 100% sinkron; keyboard & mobile usability teruji.

---

### TAHAP 4 — Pusat Pengetahuan: Halaman `Learn` & Artikel Berbasis Bukti *(P1 — Core MVP)*

**Mengapa tahap ke-4?**  
Mewujudkan dua pilar misi proyek lainnya: edukasi pengetahuan umum kopi untuk masyarakat awam serta penyadaran manfaat & risiko kesehatan kopi berbasis bukti ilmiah.

**Ruang Lingkup Pekerjaan:**
- [x] **4.1 Halaman Knowledge Hub (`/[locale]/learn`):**
  - Page Header editorial, navigasi 5 kategori inti (*Coffee Fundamentals*, *From Seed to Cup*, *Coffee & Health*, *Coffee Types & Brewing*, *History & Culture*).
  - Kombinasi `SearchBar` + filter kategori + `result count` + reset + `EmptyState`.
  - Sorotan *Featured Article* + grid `ArticleCard` (dengan estimasi waktu baca & jumlah sumber).
- [x] **4.2 Template Reusable Article Detail (`/[locale]/learn/[slug]`):**
  - Breadcrumb, header artikel + cover berlisensi & kredit foto, *Table of Contents* sticky (desktop) & collapsible (mobile) dengan anchor heading otomatis.
  - Custom MDX Components (`next-mdx-remote/rsc` + `remark-gfm`): `<Cite id="..." />` inline tertaut ke `#ref-...` & `/references`, `<EvidenceNote />` berimbang, banner edukasi kesehatan netral, serta tabel responsif bebas horizontal overflow.
  - Bibliografi khusus artikel, tanggal peninjauan, serta *Related Articles* & *Related Indonesian Origins*.
- [x] **4.3 Penulisan 6 Artikel Inti Terverifikasi (12 file MDX — ID & EN):**
  1. `coffee-fundamentals-species` (*Coffee Fundamentals*)
  2. `from-seed-to-cup-processing` (*From Seed to Cup*)
  3. `coffee-and-daily-health-evidence` (*Coffee & Health*)
  4. `caffeine-sleep-risks-and-myths` (*Coffee & Health*)
  5. `coffee-types-and-brewing-basics` (*Coffee Types & Brewing*)
  6. `coffee-history-and-indonesian-heritage` (*History & Culture*)

**Acceptance Check:** Seluruh artikel ID & EN ter-render rapi dengan tipografi nyaman dibaca (`65–72ch`), setiap klaim kesehatan memiliki sitasi ilmiah valid dan nada berimbang, tidak ada horizontal overflow pada tabel di mobile.

---

### TAHAP 5 — Halaman `Home` (Editorial Landing) & `References` (Source Hub) *(P1 — Core MVP)*

**Mengapa dibangun setelah Tahap 3 & 4?**  
Halaman `Home` merangkum dan menautkan ke data nyata dari `Origins` dan `Learn` (bukan hardcoded/placeholder), sementara `References` mengonsolidasikan seluruh sitasi dan kredit aset yang sudah dipakai di seluruh artikel & profil origin.

**Ruang Lingkup Pekerjaan:**
- [x] **5.1 Halaman Home (`/[locale]/page.tsx`) — 9 Section Lengkap:**
  1. Editorial Hero (`HeroSection.tsx`) dengan foto dataran tinggi kopi Indonesia `1920px`, metrik live dataset, dan CTA ke `/origins` & `/learn`
  2. Introduction to Coffee (editorial split + foto botani + tautan artikel fundamentals)
  3. Indonesian Coffee Heritage (identitas kopi Nusantara + CTA `/origins` & sejarah)
  4. Explore Indonesian Coffee (6 `OriginCard` pilihan dari `origins.json` + strip 5 wilayah kepulauan)
  5. From Seed to Cup (`JourneyTimeline.tsx` 6 tahap + CTA artikel proses)
  6. Coffee & Science (3 kartu ringkasan riset berimbang + CTA 2 artikel kesehatan)
  7. Featured Knowledge (3 `ArticleCard` pilihan dari MDX articles)
  8. Source Transparency (trust banner ringkas + CTA `/references`)
  9. Shared Footer
- [x] **5.2 Halaman References (`/[locale]/references`):**
  - Page Header & *Research Methodology* (4 prinsip verifikasi).
  - `ReferencesDirectory.tsx`: 34 referensi terkelompok dalam 5 kategori (Botany, Government, History/Culture, Health, Maps & Assets) + inventaris lengkap 16 kredit foto & peta dari `assets.json`.
  - Anchor ID stabil (`#SRC-DJKI`, `#IDN-01`, `#HEALTH-01`, `#GEO-02`, `#ASSET-...`) + pencarian & filter kategori.
  - Bagian *Update & Corrections Policy* tertaut ke `/about#feedback`.

**Acceptance Check:** Seluruh CTA di Home mengarah ke konten hidup (0 broken link); klik sitasi dari halaman artikel/origin berhasil melompat tepat ke entri di `/references`.

---

### TAHAP 6 — Halaman `About` (Identitas Proyek, Portofolio, FAQ, Feedback & Contact) *(P2 — Supporting MVP)*

**Mengapa tahap ke-6?**  
Menyempurnakan narasi proyek, menampilkan profil pengembang sebagai karya portofolio, serta membuka jalur transparansi, koreksi publik, dan kolaborasi.

**Ruang Lingkup Pekerjaan:**
- [x] **6.1 Implementasi 7 Section `/[locale]/about`:**
  1. *About the Project* (latar belakang & identitas non-komersial)
  2. *Mission & Vision* (3 pilar edukasi, promosi kopi Indonesia, portofolio web engineering)
  3. *Behind the Project* (profil **Zidane Rosyidi**, foto teroptimasi `42,2 KB` di `public/images/about/zidane-rosyidi.jpg` dari `aset foto/Foto zidanerosyidi/`, bio ID/EN, pendidikan SMK Telkom Malang, & tautan GitHub/LinkedIn/Instagram valid)
  4. *Editorial Principles* (4 komitmen verifikasi & CTA ke `/references`)
  5. *FAQ (`#faq`)* menggunakan komponen `FAQAccordion` aksesibel keyboard (data dari `src/data/faq.json`, ID & EN)
  6. *Community Feedback (`#feedback`)* menggunakan `FeedbackCTA` dengan jalur email terstruktur (tanpa form tiruan/testimoni fiktif)
  7. *Contact / Collaboration (`#contact`)*

**Acceptance Check:** Anchor `#faq`, `#feedback`, dan `#contact` bekerja dari halaman lain (mis. footer & `/references`); seluruh tombol/link valid; tidak ada testimoni atau form palsu.

---

### TAHAP 7 — QA Menyeluruh, Aksesibilitas, SEO, Optimasi & Deployment Rp0 *(P2 — Release Quality)*

**Mengapa krusial sebelum publikasi?**  
Tahap ini memastikan website benar-benar layak dipamerkan sebagai portofolio profesional dan ramah diakses publik domestik maupun internasional.

**Ruang Lingkup Pekerjaan:**
- [x] **7.1 Uji Responsif & Bilingual:** Paritas 218/218 kunci i18n ID & EN tervalidasi; seluruh 5 halaman utama + 2 template detail menggunakan grid responsif mobile-first dan tabel MDX ber-wrapper `overflow-x-auto`.
- [x] **7.2 Audit Aksesibilitas & Motion:** Semantic HTML, skip-to-content link, fokus keyboard pada menu mobile/FAQAccordion/peta fallback, kontras Editorial Atlas, `alt` deskriptif pada seluruh 17 aset, dan `@media (prefers-reduced-motion: reduce)`.
- [x] **7.3 SEO Teknis & Metadata:**
  - Helper terpusat `src/lib/seo/metadata.ts`: unik `<title>`, `<meta name="description">`, OpenGraph, dan Twitter cards (termasuk cover image spesifik per artikel/origin).
  - Implementasi `canonical` dan `hreflang` (`id`, `en`, `x-default`) pada seluruh route.
  - Generasi statis `src/app/sitemap.ts` (`38` URL terlokalisasi), `public/robots.txt`, dan favicon SVG `src/app/icon.svg`.
- [x] **7.4 Optimasi Performa & Bundle:** GeoJSON disederhanakan ke `155,9 KB`, foto profil dikompresi ke `42,2 KB`, Leaflet dimuat *client-only lazy* via `next/dynamic`, dan semua 17 aset di bawah `1 MiB`.
- [x] **7.5 Audit Integritas Akhir:** 0 placeholder tersisa di HTML `out/`, 100% aset terpublikasi berstatus `CLEARED` di `assets.json`, `npm run validate:data`, `npm run type-check`, `npm run lint`, dan `npm run build` (`43/43` static output) lolos tanpa error/warning.
- [x] **7.6 Dokumentasi & Kesiapan Deployment Gratis (Rp0):**
  - `README.md` lengkap (setup lokal, validasi, cara menambah origin/artikel/terjemahan, panduan deploy Cloudflare Pages Rp0, serta catatan batas free tier).
  - Siap di-push ke GitHub dan dihubungkan ke Cloudflare Pages (`Build command: npm run build`, `Output directory: out`).

**Acceptance Check:** Seluruh 10 Acceptance Criteria MVP pada `Coffee_Platform_Project_Structure.md` §8 terpenuhi 100%.

---

### TAHAP 8 — Ekspansi Pasca-MVP (Opsional, Bertahap & Tetap Rp0) *(P3 — Enhancements)*

Dikerjakan per fitur setelah MVP stabil dan rilis publik:
- [ ] **8.1 Origin Comparison Tool (Client-Side):** Membandingkan 2 origin Indonesia berdampingan pada atribut terdokumentasi (wilayah, spesies, altitude, proses, profil naratif) tanpa ranking/skor fiktif.
- [ ] **8.2 Penambahan Origin Nusantara Lanjutan:** Menambahkan `IDN-09` (Robusta Temanggung), `IDN-10` (Liberika Tungkal Jambi), dan origin IG resmi lainnya cukup melalui pembaruan `origins.json` + aset legal.
- [ ] **8.3 Interactive Coffee Glossary:** Kamus istilah kopi (botani, pascapanen, penyeduhan) dengan pencarian instan dan tautan silang ke artikel `Learn`.
- [ ] **8.4 Visualisasi Data Produksi Kopi (BPS & FAOSTAT):** Grafik produksi kopi per provinsi Indonesia & posisi Indonesia secara global dengan tahun, satuan, catatan metodologi, dan sitasi resmi.
- [ ] **8.5 Coffee Knowledge Quiz (Client-Side):** Kuis edukatif berbasis sumber (tanpa login/DB) dengan penjelasan jawaban & tautan ke artikel terkait.
- [ ] **8.6 Community Feedback Publik Terkurasi:** Menampilkan tanggapan nyata pengunjung yang telah disetujui secara eksplisit (opsional).

---

## 4. Alur Kerja Per Tahap (Working Agreement)

Setiap kali pemilik proyek meminta memulai satu tahap (contoh: *"Mulai Tahap 0"* atau *"Lanjut ke Tahap 1"*), siklus kerja standar adalah:
1. **Kickoff & Plan Singkat:** Konfirmasi ruang lingkup sub-tugas tahap tersebut dan prasyaratnya.
2. **Implementasi Terfokus:** Kerjakan hanya ruang lingkup tahap berjalan tanpa melompat ke tahap lain.
3. **Verifikasi Nyata:** Jalankan pemeriksaan (validator data, lint, type-check, build, atau uji visual sesuai tahap).
4. **Laporan & Review:** Laporkan hasil, file yang berubah, serta keterbatasan/catatan terbuka kepada pemilik proyek, lalu perbarui status pada tabel tracker di Bagian 2 dokumen ini sebelum melanjutkan ke tahap berikutnya.
