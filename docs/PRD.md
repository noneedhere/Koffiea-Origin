# Product Requirements Document (PRD)
## Indonesian Coffee Encyclopedia & Discovery Platform

> **Versi Dokumen:** 1.0  
> **Tanggal:** 21 Desember 2026  
> **Status:** Draft untuk Review & Persetujuan Pemilik Proyek  
> **Target Biaya Operasional Awal:** Rp0 (Static / SSG Data-Driven Architecture)

---

## 0. Hierarki Dokumen & Sumber Kebenaran

Dokumen PRD ini menyatukan dan menyelaraskan seluruh dokumen acuan yang telah disiapkan di workspace:

| Dokumen | Peran & Otoritas |
|---|---|
| `Coffee_Platform_Project_Structure.md` | **Source of Truth** untuk arsitektur informasi, routing, susunan halaman/section, scope MVP, arsitektur teknis, dan acceptance criteria. |
| `Indonesian_Coffee_Official_Sources.md` | **Source of Truth** untuk fakta ilmiah, referensi resmi (DJKI, Kementan, Kew, WCR, BMJ/PubMed, BPS, FAO), aturan sitasi, dan kepatuhan lisensi. |
| `DESIGN_REFERENCE.md` | **Panduan Visual & UX** untuk arah desain *Editorial Atlas*, tipografi, palet warna, prinsip motion, dan tata kelola aset visual. |
| `aset foto/` (32 berkas) | **Inventaris Aset Visual Awal** yang telah diaudit dimensi, konten visual, dan status lisensinya pada Bagian 7 dokumen ini. |
| `PRD.md` *(dokumen ini)* | **Spesifikasi Produk Terpadu** yang menerjemahkan visi pemilik proyek serta ketiga dokumen di atas ke dalam kebutuhan fungsional, non-fungsional, strategi konten, dan keputusan terbuka. |
| `DEVELOPMENT_ROADMAP.md` | **Rencana Eksekusi Bertahap** berbasis prioritas dan urgensi (Tahap 0 s.d. Tahap 8). |

**Aturan Konflik:** Jika ditemukan perbedaan antara inspirasi desain eksternal dengan akurasi faktual, aksesibilitas, dukungan dwibahasa, atau target biaya Rp0, maka **kredibilitas faktual, aksesibilitas, dan arsitektur MVP di `Coffee_Platform_Project_Structure.md` selalu diprioritaskan**.

---

## 1. Ringkasan Eksekutif & Visi Produk

### 1.1 Latar Belakang
Indonesia merupakan salah satu negara penghasil kopi dengan keragaman geografis, spesies (Arabika, Robusta, Liberika, Excelsa), dan tradisi budaya kopi terkaya di dunia. Namun, informasi publik mengenai kopi—khususnya kopi asal Indonesia dan dampak kopi terhadap kesehatan dalam aktivitas sehari-hari—sering kali tersebar di sumber yang bersifat promosional, tidak terverifikasi, atau sulit diakses oleh masyarakat awam maupun audiens internasional dalam satu platform yang terstruktur.

### 1.2 Visi & Tujuan Utama
Membangun **platform edukasi publik, ensiklopedia digital, dan atlas kopi Indonesia dwibahasa (Indonesia & Inggris)** yang memenuhi empat tujuan utama:
1. **Edukasi Kopi Umum:** Menjelaskan dasar-dasar kopi secara mudah dipahami (botani, buah & biji, spesies/varietas, perjalanan *seed-to-cup*, proses pascapanen, roasting, hingga jenis minuman dan penyeduhan).
2. **Promosi Kekayaan Kopi Indonesia (Domestik & Global):** Memperkenalkan ragam origin kopi Indonesia melalui atlas peta interaktif, direktori terstruktur, cerita daerah, dan status Indikasi Geografis (IG) resmi agar kopi Indonesia lebih dikenal luas di dalam maupun luar negeri.
3. **Kesadaran Kesehatan Berbasis Bukti:** Menyajikan informasi ilmiah yang berimbang dan objektif mengenai manfaat potensial kopi untuk aktivitas sehari-hari (kewaspadaan, fokus, performa fisik, kesehatan jangka panjang) beserta efek samping, dampak tidur, dan batasan buktinya.
4. **Portofolio Web Development Berkualitas Tinggi:** Mendemonstrasikan kapabilitas engineering modern meliputi UI/UX editorial, arsitektur *data-driven* berbasis TypeScript, *static site generation* (SSG), *internationalization* (i18n), visualisasi peta interaktif, aksesibilitas (WCAG AA), dan SEO teknis.

### 1.3 Identitas Brand (Menunggu Finalisasi)
Sesuai `Coffee_Platform_Project_Structure.md`, nama brand dan logo belum dikunci secara sepihak. Kandidat nama kerja yang selaras dengan arah visual *Indonesian Coffee Heritage — Editorial Atlas* (dapat dipilih atau diganti pada Tahap 0):
- **Nusantara Coffee Atlas** (ID: *Atlas Kopi Nusantara*)
- **Kopi Nusantara Journal**
- **Arsip Kopi Indonesia** (EN: *Indonesian Coffee Archive*)
- **Bumi Kopi** (Subtitle: *Indonesian Coffee Encyclopedia & Atlas*)

---

## 2. Target Pengguna & Persona

| Persona | Profil Singkat | Kebutuhan Utama | Halaman Utama yang Dituju |
|---|---|---|---|
| **1. Masyarakat Awam / Pemula** | Konsumen umum atau non-peminum kopi yang ingin memahami kopi dan manfaatnya untuk aktivitas harian. | Penjelasan bahasa ringan (non-jargon), perbedaan jenis kopi & minuman, serta fakta vs mitos kesehatan kopi. | Home, Learn (Fundamentals, Health, Brewing) |
| **2. Pecinta Kopi & Barista** | Penikmat kopi lokal/spesialti yang ingin mendalami origin Indonesia, proses pascapanen, dan referensi teknis. | Profil origin Indonesia mendalam, data IG resmi, detail botani & pengolahan, serta tautan ke jurnal/sumber primer. | Origins (Atlas & Profiles), Learn (Seed to Cup), References |
| **3. Pengunjung Internasional** | Penikmat kopi mancanegara yang penasaran dengan kopi Indonesia (Gayo, Toraja, Kintamani, Bajawa, Wamena, dll.). | Pengalaman penuh dalam Bahasa Inggris yang natural, konteks geografis kepulauan Indonesia, dan kredibilitas sumber. | `/en/origins`, `/en/learn`, `/en/references` |
| **4. Recruiter / Tech Reviewer** | HRD, Engineering Manager, atau klien potensial yang mengevaluasi kemampuan web development pemilik proyek. | Arsitektur rapi, performa cepat, desain orisinal (bukan template generik), interaktivitas mulus, kode bersih, aksesibilitas, dan dokumentasi kuat. | Seluruh halaman + About (Profil Developer) + GitHub Repo |

---

## 3. Batasan Ruang Lingkup (Scope & Non-Goals)

### 3.1 Termasuk dalam MVP (In-Scope)
- **5 Halaman Utama di Navbar:** Home (`/`), Learn (`/learn`), Origins (`/origins`), About (`/about`), References (`/references`).
- **2 Template Halaman Detail Reusable:** Detail Artikel (`/learn/[slug]`) dan Detail Origin (`/origins/[slug]`).
- **Dwibahasa Penuh (ID & EN):** Locale prefix konsisten (`/id/...` sebagai default, `/en/...`) dengan *Language Switcher* yang menjaga konteks halaman.
- **Interactive Indonesian Coffee Atlas:** Peta Indonesia interaktif (Leaflet + GeoJSON lokal) dengan marker origin terverifikasi, popup ringkas, sinkronisasi filter direktori, dan *fallback* daftar aksesibel.
- **Direktori Origin Awal:** 8 origin utama terverifikasi (`IDN-01` s.d. `IDN-08`: Gayo, Sumatera Mandailing, Java Preanger, Java Ijen-Raung, Kintamani Bali, Toraja, Flores Bajawa, Baliem Wamena).
- **Knowledge Hub (Learn):** 5 kategori inti termasuk **Coffee & Health** berbasis bukti ilmiah (BMJ, PubMed, FDA, EFSA), lengkap dengan pencarian lokal, filter kategori, Table of Contents, dan sitasi *inline*.
- **Transparansi Sumber:** Halaman `/references` terhubung dengan ID sitasi yang sama di setiap artikel dan profil origin.
- **Hosting & Infrastruktur Rp0:** Static export (SSG) di Cloudflare Pages atau Vercel Hobby.

### 3.2 Pengembangan Pasca-MVP (Post-MVP — Tetap Rp0)
- Fitur perbandingan 2 origin (*Origin Comparison* client-side).
- *Coffee Glossary* interaktif dengan pencarian instan.
- *Coffee Knowledge Quiz* berbasis sumber (client-side, tanpa login).
- Grafik statistik produksi kopi Indonesia & global berbasis data BPS & FAOSTAT.
- Penambahan origin lanjutan (`IDN-09` Robusta Temanggung, `IDN-10` Liberika Tungkal Jambi, dll.).
- Tampilan *Community Feedback* publik yang nyata dan telah dimoderasi.

### 3.3 Secara Tegas Di Luar Ruang Lingkup (Strict Out-of-Scope)
- Fitur e-commerce, keranjang belanja, harga produk, checkout, atau katalog toko/roastery.
- Tampilan menyerupai menu kafe, jam buka, reservasi meja, atau promosi merek komersial.
- Backend dinamis (Express/Prisma/PostgreSQL), sistem autentikasi/login, admin CMS cloud, komentar *live*, atau sistem rating/review pengguna.
- Layanan atau API berbayar (Google Maps/Mapbox berbayar, database ICO berbayar, domain berbayar wajib).
- Konten fiktif: **dilarang keras** membuat skor sensorik/radar chart buatan, koordinat kebun palsu, testimoni fiktif, sitasi dummy, atau klaim medis/kalkulator dosis kafein personal.

---

## 4. Kebutuhan Fungsional (Functional Requirements)

### 4.1 Navigasi Global, Layout & Dwibahasa (`FR-NAV` & `FR-I18N`)
- **FR-NAV-01:** Navbar menampilkan tepat 5 menu utama (Home/Beranda, Learn/Pengetahuan, Origins/Asal Kopi, About/Tentang, References/Referensi) dengan indikator *active state* sesuai route aktif.
- **FR-NAV-02:** Menyediakan `MobileNavigation` (drawer/menu responsif) yang dapat dibuka, ditutup, dan dinavigasi sepenuhnya menggunakan keyboard (`Tab`, `Escape`).
- **FR-I18N-01:** Mendukung prefix `/id/*` (default) dan `/en/*` dengan mekanisme pengalihan root (`/`) yang kompatibel dengan *static hosting*.
- **FR-I18N-02:** `LanguageSwitcher` memindahkan pengguna ke halaman/slug yang sama pada bahasa tujuan jika terjemahan tersedia. Jika suatu konten belum tersedia dalam bahasa tujuan, tampilkan status fallback yang jujur (tidak mencampur UI dua bahasa secara acak).

### 4.2 Halaman Home / Beranda (`FR-HOME`)
Menyajikan 9 section berurutan sesuai `Coffee_Platform_Project_Structure.md` §4.1:
1. **Hero Section:** Headline editorial singkat, identitas platform, fotografi berkualitas, CTA utama menuju `Origins` dan `Learn`.
2. **Introduction to Coffee:** Pengantar ringkas tanaman/buah kopi, spesies utama (*Arabica, Canephora/Robusta, Liberica, Dewevrei/Excelsa*), dan asal-usulnya.
3. **Indonesian Coffee Heritage:** Narasi keragaman geografis, sejarah, dan budaya kopi Indonesia dengan CTA ke `Origins`.
4. **Explore Indonesian Coffee:** Preview 3–6 *featured origins* (diambil langsung dari dataset utama `origins.json`, bukan hardcoded) + preview visual peta + CTA *Browse All Origins*.
5. **From Seed to Cup:** Komponen `JourneyTimeline` ringkas (Penanaman → Panen → Pascapanen → Pengeringan → Roasting → Penyeduhan) + CTA ke artikel proses.
6. **Coffee & Science:** Preview berimbang mengenai penelitian kopi, kesehatan, dan aktivitas sehari-hari + CTA ke kategori *Coffee & Health*.
7. **Featured Knowledge:** 2–4 artikel pilihan dari dataset `Learn` (`ArticleCardGrid`).
8. **Source Transparency:** Panel singkat mengenai transparansi sumber resmi & sitasi + CTA ke `References`.
9. **Shared Footer:** Navigasi, pengalih bahasa, tautan kontak/feedback, dan kredit aset.

*Aturan:* Setiap CTA wajib mengarah ke route atau artikel yang benar-benar aktif (nol broken link).

### 4.3 Halaman Learn / Pengetahuan & Detail Artikel (`FR-LEARN`)
- **FR-LEARN-01 (Hub):** Menampilkan Page Header, Category Navigation (5 kategori inti: *Coffee Fundamentals*, *From Seed to Cup*, *Coffee & Health*, *Coffee Types & Brewing*, *History & Culture* + opsional *Glossary & Insights*), Search Bar, Featured Article, dan Grid Kartu Artikel.
- **FR-LEARN-02 (Search & Filter):** Pencarian *client-side* secara *case-insensitive* pada judul, ringkasan (`excerpt`), tag, dan kategori; dapat dikombinasikan dengan filter kategori. Menampilkan jumlah hasil (`result count`), tombol *Reset Filter*, dan `EmptyState` informatif.
- **FR-LEARN-03 (ArticleCard):** Menampilkan cover teroptimasi + `alt` bermakna, kategori, judul, ringkasan, tanggal pembaruan, dan estimasi waktu baca (`readingTime`) yang dihitung otomatis dari teks artikel.
- **FR-LEARN-04 (Detail Route `/learn/[slug]`):** Template reusable mencakup Breadcrumb, metadata & cover + kredit foto, Table of Contents dengan *anchor links* (untuk artikel panjang), isi artikel (MDX: paragraf, heading, list, tabel, callout bukti ilmiah), sitasi *inline* (`SourceCitation`) yang tertaut ke bibliografi artikel & `/references`, bibliografi khusus artikel + tanggal peninjauan, serta *Related Articles* dan *Related Origins*.
- **FR-LEARN-05 (Standar Artikel Kesehatan):** Setiap klaim manfaat maupun risiko kopi (kewaspadaan, fokus, olahraga, kesehatan metabolik/kardiovaskular, gangguan tidur, kecemasan, kehamilan) wajib mencantumkan sumber ilmiah (BMJ/PubMed/FDA/EFSA), membedakan **asosiasi vs kausalitas**, menyebutkan populasi studi & keterbatasan bukti, serta **tidak memberikan anjuran dosis personal atau klaim penyembuhan**.
- **FR-LEARN-06 (Akurasi Taksonomi):** Menjelaskan perbedaan tegas antara **spesies** (*Coffea arabica*, *C. canephora*, *C. liberica*, *C. dewevrei*), **varietas/cultivar**, **origin geografis**, **metode proses**, **tingkat roasting**, dan **jenis minuman**.

### 4.4 Halaman Origins / Atlas Kopi Indonesia & Detail Origin (`FR-ORIGINS`)
- **FR-ORIGINS-01 (Interactive Coffee Atlas):** Peta interaktif kepulauan Indonesia berbasis Leaflet + GeoJSON lokal (Natural Earth / geoBoundaries yang disederhanakan) dengan marker pada koordinat representatif terverifikasi.
  - Klik/tap marker menampilkan popup: nama origin, provinsi/wilayah, ringkasan singkat, dan tombol `View Details`.
  - Mendukung kontrol zoom, reset tampilan peta, tidak menjebak *page scroll* (scroll wheel zoom nonaktif secara default atau dikontrol aman), serta memiliki **fallback daftar origin** yang tetap berfungsi penuh saat peta lambat/gagal dimuat atau dinavigasi via keyboard.
- **FR-ORIGINS-02 (Synchronized Directory):** Pencarian (nama origin, nama alternatif, provinsi/kabupaten, tag terverifikasi) dan filter (Pulau/Region, Provinsi, Spesies). Perubahan filter/pencarian **menyaring kartu katalog sekaligus marker peta secara sinkron**, dilengkapi *result count*, tombol *Reset*, dan *empty state*.
- **FR-ORIGINS-03 (Single Source of Truth):** Direktori, marker peta, preview di Home, detail origin, dan *related origins* wajib membaca dari satu dataset terpusat (`origins.json` + `regions.json`).
- **FR-ORIGINS-04 (Detail Route `/origins/[slug]`):** Template reusable dengan 9 blok terstruktur:
  1. Breadcrumb & Hero (nama origin, provinsi/pulau, foto berlisensi + label ilustratif bila bukan dokumenter, ringkasan).
  2. Snapshot Faktual (spesies/cultivar, rentang ketinggian/altitude mdpl, metode proses, info kunci terverifikasi).
  3. Geography (lokasi administratif, mini-map/konteks wilayah, kondisi tumbuh terdokumentasi).
  4. History & Culture (sejarah lokal, tradisi, peran komunitas petani).
  5. Characteristics (deskripsi sensorik naratif dari dokumen resmi — **tanpa skor numerik/radar chart fiktif**; sertakan catatan bahwa profil rasa dipengaruhi lot, varietas, proses, dan roasting).
  6. Cultivation & Processing (praktik budidaya, panen, pascapanen terverifikasi).
  7. Geographical Indication (nama resmi IG, nomor/tanggal pendaftaran hanya jika terverifikasi di DJKI).
  8. References & Credits (daftar sitasi spesifik origin, kredit foto/peta, tanggal pembaruan).
  9. Related Origins & Related Articles.
- **FR-ORIGINS-05 (Missing Data Honesty):** Jika suatu atribut origin belum memiliki bukti sumber terverifikasi, sembunyikan field atau tampilkan status `"Data belum tersedia"` / `"Data not yet available"`.

### 4.5 Halaman About / Tentang (`FR-ABOUT`)
Menyajikan 7 section dalam tata letak editorial tenang dengan anchor `#faq`, `#feedback`, dan `#contact`:
1. *About the Project* (latar belakang & tujuan platform).
2. *Mission & Vision* (edukasi publik + promosi kopi Indonesia).
3. *Behind the Project* (profil pengembang + tautan GitHub/portofolio yang disediakan pengguna).
4. *Editorial Principles* (metodologi kurasi sumber, pemisahan fakta & opini, kebijakan pembaruan/koreksi).
5. *FAQ (`#faq`)*: Komponen `FAQAccordion` berbasis semantic HTML (`<details>` atau ARIA button-panel) yang aksesibel via keyboard.
6. *Community Feedback (`#feedback`)*: Tautan ke formulir eksternal gratis resmi (mis. Google Forms / Tally / GitHub Issues) untuk kritik, saran, koreksi fakta, atau usulan origin baru. Tidak menampilkan simulasi submit palsu dan tidak menampilkan testimoni fiktif.
7. *Contact / Collaboration (`#contact`)*: Jalur kontak valid milik pengembang.

### 4.6 Halaman References / Referensi (`FR-REF`)
- **FR-REF-01:** Menampilkan Page Header, *Research Methodology* (cara memilih, memverifikasi, membandingkan sumber, dan batasan bukti), serta *Reference Directory* yang dikelompokkan ke dalam 5 kategori:
  1. *Coffee Research & Botany* (Kew POWO, WCR, Nature Plants, ICCRI)
  2. *Official Government & Agricultural Data* (DJKI, Kementan, BPS, FAOSTAT, Ditjenbun)
  3. *History, Culture & Origin Documentation* (NCA, Historia UPI, Erasmus Huis, CQI)
  4. *Health Research & Scientific Publications* (BMJ, Sleep Medicine Reviews, PubMed, FDA, EFSA, USDA)
  5. *Maps, Images & Asset Credits* (Natural Earth / geoBoundaries, Wikimedia Commons, Unsplash/Pexels, atribusi per foto)
- **FR-REF-02:** Setiap entry referensi memiliki **ID anchor stabil** (mis. `#SRC-DJKI`, `#HEALTH-01`) sehingga klik sitasi dari artikel/origin langsung menggulir ke referensi terkait.
- **FR-REF-03:** Menyediakan pencarian/filter kategori referensi saat jumlah sumber berkembang, serta bagian *Update & Corrections Policy* yang tertaut ke `/about#feedback`.

---

## 5. Strategi Konten & Tata Kelola Sumber

### 5.1 Daftar Origin Indonesia MVP (8 Utama + 2 Opsional Pasca-MVP)

| ID | Origin | Wilayah / Provinsi | Sumber Primer Wajib | Catatan Verifikasi Kritis |
|---|---|---|---|---|
| `IDN-01` | Kopi Arabika Gayo | Aceh | DJKI Katalog IG 2026 (hal. 6) | Cek batas wilayah (Aceh Tengah, Bener Meriah, Gayo Lues) & tanggal pendaftaran IG. |
| `IDN-02` | Kopi Arabika Sumatera Mandailing | Sumatera Utara | DJKI Katalog IG 2026 (hal. 13) | Jelaskan perbedaan nama dagang "Mandheling" vs cakupan resmi IG Sumatera Mandailing. |
| `IDN-03` | Kopi Arabika Java Preanger | Jawa Barat | DJKI Katalog IG 2026 (hal. 83), `HIST-02` | Integrasikan konteks sejarah Priangan abad ke-19 (CC BY-SA 4.0). |
| `IDN-04` | Kopi Arabika Java Ijen-Raung | Jawa Timur | DJKI Katalog IG 2026 (hal. 129) | Wilayah Bondowoso, Situbondo, Banyuwangi; IG terdaftar 10 Sep 2013 (verifikasi ulang detail). |
| `IDN-05` | Kopi Arabika Kintamani Bali | Bali | DJKI Panduan & Dokumen Deskripsi IG | Salah satu produk IG kopi pertama di Indonesia; verifikasi detail sistem Subak Abian bila tercantum di dokumen resmi. |
| `IDN-06` | Kopi Arabika Toraja | Sulawesi Selatan | DJKI Katalog IG 2026 (hal. 187) | Verifikasi wilayah administratif (Tana Toraja / Toraja Utara) dan karakter resmi. |
| `IDN-07` | Kopi Arabika Flores Bajawa | Nusa Tenggara Timur | DJKI Perubahan Dokumen Deskripsi IG (Berita Resmi 964) | Verifikasi wilayah Ngada/Flores dan kondisi tanah vulkanis sesuai dokumen. |
| `IDN-08` | Kopi Arabika Baliem Wamena | Papua Pegunungan | DJKI Berita Resmi 1600 (hal. 5), Kementan 2020 (hal. 186) | Mutakhirkan nomenklatur provinsi lama (Papua) menjadi **Papua Pegunungan** dengan catatan administrasi. |
| `IDN-09` *(Opsional)* | Kopi Robusta Temanggung | Jawa Tengah | DJKI Katalog IG 2026 (hal. 101) | Prioritas utama setelah 8 Arabika untuk menampilkan representasi Robusta Nusantara. |
| `IDN-10` *(Opsional)* | Kopi Liberika Tungkal Jambi | Jambi | DJKI Katalog IG 2026 (hal. 51) | Representasi unik spesies *Coffea liberica* lahan gambut Indonesia. |

### 5.2 Kurikulum Artikel Awal MVP (`Learn`)

Target minimal **6 artikel inti berkualitas tinggi (ID & EN)** pada rilis MVP agar setiap kategori memiliki konten bermakna:

| No | Kategori | Topik Artikel | Referensi Utama |
|---|---|---|---|
| 1 | *Coffee Fundamentals* | Mengenal Kopi: Botani, Anatomi Buah, dan 4 Spesies Utama (*Arabica, Robusta, Liberica, Excelsa*) | `BOT-01` s.d. `BOT-06`, `SRC-KEW`, `SRC-WCR` |
| 2 | *From Seed to Cup* | Perjalanan Kopi dari Kebun ke Cangkir: Panen, Metode Proses (Washed, Natural, Honey, Giling Basah), dan Roasting | `PROC-01` s.d. `PROC-05`, `SRC-CQI`, `SRC-NCA` |
| 3 | *Coffee & Health* | Kopi dan Kesehatan Sehari-hari: Apa Kata Bukti Ilmiah tentang Fokus, Performa Fisik, dan Kesehatan Jangka Panjang? | `HEALTH-01`, `HEALTH-03`, `HEALTH-04`, `HEALTH-07` |
| 4 | *Coffee & Health* | Batas Aman Kafein, Dampak pada Kualitas Tidur, Risiko, dan Mitos vs Fakta Kopi | `HEALTH-02`, `HEALTH-05`, `HEALTH-06` |
| 5 | *Coffee Types & Brewing* | Membedakan Spesies, Origin, dan Jenis Minuman Kopi (Espresso, Pour-Over, Tubruk, Latte, dll.) | `SRC-NCA`, `SRC-CQI` (+ sumber resmi brewing terverifikasi) |
| 6 | *History & Culture* | Sejarah Kopi Dunia dan Perjalanan Panjang Kopi di Nusantara | `HIST-01`, `HIST-02`, `HIST-03`, `SRC-DJKI` |

### 5.3 Aturan Tata Kelola Fakta & Lisensi
- Setiap artikel ditulis secara **orisinal** (sintesis, bukan salin-tempel atau terjemahan mentah).
- Setiap entri pada `references.json` wajib menyimpan: `sourceId`, `title`, `organization`, `publicationYear`, `url`, `sourceType`, `accessedAt`, `license`, `reuseRestrictions`, dan `verificationStatus` (`VERIFIED` | `NEEDS_REVIEW` | `NOT_FOUND`).
- Sumber berlisensi `CC BY-NC-ND 4.0` (seperti katalog WCR) **hanya digunakan sebagai rujukan fakta**, tidak direproduksi atau dimodifikasi ulang tabel/katalognya.

---

## 6. Spesifikasi Desain Visual & UX

Mengacu pada `DESIGN_REFERENCE.md`:
- **Konsep Visual:** *Indonesian Coffee Heritage — Editorial Atlas* — memadukan ketenangan jurnal editorial (inspirasi *Little Drum*), struktur profil origin modern (inspirasi *Roastline*), dan kualitas fotografi serta transisi halus (inspirasi *Caffeine*), **tanpa** elemen komersial/toko dari ketiganya.
- **Palet Warna Awal (Design Tokens):**
  - Background utama: `Parchment (#F6F1E8)` | Permukaan kartu/baca: `Soft White (#FCFAF6)`
  - Teks utama & heading: `Espresso (#241810)` | Sekunder gelap: `Deep Coffee (#493324)`
  - Aksen interaktif & link: `Coffee Brown (#68452F)` | Highlight & detail UI: `Terracotta (#A66B43)`
  - Panel lembut & divider: `Warm Sand (#D9C5A3)` | Aksen alami opsional: `Muted Olive (#69715A)`
- **Tipografi:**
  - *Display / Editorial Headings:* Serif ekspresif (`Fraunces` atau `Playfair Display`, menggunakan `next/font/google` dengan subset latin untuk performa optimal & bebas layout shift).
  - *Body / UI / Navigation:* Sans-serif netral sangat terbaca (`DM Sans` atau `Inter`), lebar kolom baca artikel maksimal `65ch–72ch`.
- **Pola Komposisi & Motion:**
  - Hindari halaman yang monoton berisi kartu seragam; padukan hero editorial, *split media-text*, *timeline* horizontal/vertikal, panel snapshot faktual, dan peta + direktori terintegrasi.
  - Transisi halus (CSS / Motion ringan), **wajib menghormati `prefers-reduced-motion`**, tanpa *scroll hijacking* dan tanpa animasi yang menunda tampilan konten utama (LCP).

---

## 7. Hasil Audit Aset Visual (`aset foto/`) & Rencana Mitigasi

Seluruh **32 file gambar** dalam folder `aset foto/` telah diinspeksi dimensi dan konten visualnya secara langsung. Ringkasan temuan kritis:

### 7.1 Temuan Kritis (Gap & Risiko)
1. **Tidak Ada Foto Landscape Resolusi Tinggi:** Seluruh 32 gambar berformat *portrait* atau *square* dengan lebar maksimum **736 px** (tipikal ukuran simpanan Pinterest/media sosial). Belum ada foto *landscape* (`>= 1600×900 px`) yang layak untuk Hero desktop full-bleed tanpa blur/pecah.
2. **Tidak Ada Foto Dokumenter Origin Indonesia:** Belum tersedia foto perkebunan/lanskap asli daerah kopi Indonesia (Gayo, Kintamani, Toraja, Ijen, Bajawa, Wamena, Preanger, Mandailing).
3. **Status Lisensi & Atribusi Belum Terverifikasi:** Seluruh 32 berkas belum memiliki catatan fotografer, URL asal, atau lisensi legal. Sesuai aturan proyek, seluruh berkas awal berstatus **`NEEDS_LICENSE_REVIEW`** sebelum dapat dipublikasikan secara terbuka.
4. **19 dari 32 Berkas Tidak Layak Produksi** karena memuat logo merek komersial (*COSTA*, *ONYX*, *CARL*, *Ember Bean*, *Ô NewsStand Cafe*, *Cottā/Terrā*), watermark media (*ЖУРНАЛ О КОФЕ*), teks AI tidak terbaca (*ARABICA CLANS*, *KHISTOM CIPIE PERAER*), ketidakakuratan faktual/botani (klaim *Dark Roast 30 menit*, 4 biji kopi AI berbentuk identik), teks bahasa asing tertanam, atau screenshot UI Instagram (`1/5`).

### 7.2 Inventaris Lengkap & Klasifikasi 32 Aset Awal

#### Kelompok A — Bersih Secara Visual (Dapat Dipakai Sementara sebagai Ilustrasi Tahap Dev, Wajib Verifikasi Lisensi / Penggantian Sebelum Rilis Publik) — 13 Berkas
| Folder & Nama Berkas | Dimensi | Subjek Visual | Rekomendasi Penempatan Sementara | Catatan Penting |
|---|---|---|---|---|
| `coffe fruit footage/Why We Love Honey Coffee.jpg` | 736×1104 | Tangan menuang ceri kopi merah matang ke keranjang anyaman | Home (*Seed to Cup*) / Learn (*Processing*) | Cahaya alami, sangat serasi dengan palet editorial. |
| `coffe fruit footage/Comer orgánico_ ¿es hoy más necesario que nunca_.jpg` | 736×1104 | Dua tangan memegang ceri kopi merah di atas keranjang panen | Learn (*Fundamentals / Harvest*) | Bersih, tanpa teks, ilustratif. |
| `coffe fruit footage/Did you know that the coffee you love starts its….jpg` | 736×920 | Petani tersenyum membawa keranjang ceri merah | Learn (*History & Global Origin*) | **Bukan petani Indonesia** (tampak Afrika Timur); dilarang dipakai untuk origin Indonesia. |
| `coffe fruit footage/1149825348624867779.jpg` | 417×626 | Foto *overhead* petani bertopi jerami memanen ceri di kebun | Referensi moodboard / thumbnail kecil saja | Resolusi rendah (417 px); cari versi hi-res legal. |
| `roast coffe/Quality check on our Roastery.jpg` | 736×1300 | Tangan roaster memeriksa biji panggang di *cooling tray* | Learn (*Roasting*) / Home (*Seed to Cup*) | Editorial, hangat, bebas teks/logo. |
| `coffe fotage/422353271320869878.jpg` | 736×1104 | Close-up menuang *latte art* | Learn (*Coffee Types & Brewing*) | Bersih, cocok ilustrasi minuman berbasis susu. |
| `coffe fotage/939563541031783997.jpg` | 736×736 | Cangkir hitam matte berisi latte art di meja kayu | Learn (*Brewing*) / Card square | Bersih, kontras baik. |
| `coffe fotage/Coffe.jpg` | 736×736 | Cangkir kopi hitam mengepul dengan biji kopi di meja kayu | Home (*Coffee & Science*) / Learn (*Health*) | Bersih, hangat (gaya AI-clean, tanpa teks). |
| `coffe fotage/Cozy Café Vision Board _ Latte Art & Croissant Morning Aesthetic.jpg` | 736×1104 | Cangkir kopi & croissant di meja kayu dengan cahaya pagi | Learn (*Daily Coffee & Lifestyle*) | Bersih, estetik hangat. |
| `coffe fotage/Post by @luisnomad · 1 image.jpg` | 538×960 | Ekstraksi espresso dengan uap hangat | Learn (*Brewing / Espresso*) | Portrait, resolusi sedang. |
| `coffe fotage/The 10 Coffee Tools I Bought After Working as a Barista for 21 Years.jpg` | 549×824 | Ekstraksi *naked portafilter* espresso | Learn (*Brewing / Extraction*) | Portrait, bersih. |
| `coffeshop footage/An AI-generated portrait of freshly brewed….jpg` | 720×1284 | Ekstraksi espresso double-spout ke cangkir gelap | Learn (*Brewing*) | Bersih, tanpa teks (AI-generated). |
| `coffe fotage/378443174956502248.jpg` | 736×1288 | Cangkir latte di latar oranye cerah | Opsional / cadangan | Warna oranye terlalu mencolok dibanding palet parchment. |

#### Kelompok B — Tidak Layak Produksi (Ditolak untuk Publikasi) — 19 Berkas
| Alasan Penolakan | Daftar Berkas |
|---|---|
| **Logo Merek / Iklan Komersial / Watermark** (8 berkas) | `roast coffe/Vintage Coffee Bar Aesthetic_...jpg` (logo **COSTA**), `roast coffe/Обжарка кофе в ростере...jpg` (watermark **ЖУРНАЛ О КОФЕ**), `coffe fotage/Facebook.jpg` (iklan kafe Vietnam + hotline), `coffe fotage/Идея постера кофе.jpg` (poster merek **EMBER BEAN**), `coffe fotage/1076852960923133298.jpg` (kemasan komersial **COFFEE BEAN EST. 2018**), `coffeshop footage/102K views · ... Carl.jpg` (toko **CARL**), `coffeshop footage/640637115786128802.jpg` (menu harga + **ONYX Partners**), `coffeshop footage/𝕊𝕥𝕖𝕧𝕖𝕟 𝕍𝕖𝕟𝕥𝕠𝕟 trên Instagram….jpg` (kedai **Cottā / Terrā** + poster masker). |
| **Ketidakakuratan Faktual / Botani / Teks AI Gibberish** (5 berkas) | `roast coffe/Coffee Bean Roasting Types.jpg` (klaim salah: *Dark Roast 30 Minutes*), `coffe types footage/Discover the 4 Main Coffee Bean Varieties!.jpg` (4 biji AI identik, tidak akurat secara botani), `coffe types footage/arabica.jpg` (teks AI *ARABICA CLANS*), `coffe types footage/robusta.jpg` (teks AI *KHISTOM CIPIE PERAER*), `coffeshop footage/1142084786787862857.jpg` (papan menu AI gibberish). |
| **Teks Tertanam / Screenshot UI / Resolusi Sangat Rendah** (6 berkas) | `coffe types footage/variety of 4 coffe bean.jpg` (teks Spanyol), `coffe types footage/excelsa.jpg` (375×375 + teks overlay), `coffe fotage/1052364637933778914.jpg` (375×666 + teks vertikal), `coffe fotage/1116470563913861930.jpg` (311×414 + teks), `coffeshop footage/Coffee Decorações.jpg` (badge screenshot `1/5` + typo AI), `coffeshop footage/Energy Shapes Your Reality.jpg` (poster kutipan dinding kafe). |

### 7.3 Strategi Akuisisi Aset Legal (Tahap 0 & Tahap 3–4)
- Simpan seluruh berkas asli di `aset foto/` tanpa menghapusnya (sesuai `DESIGN_REFERENCE.md` §8).
- Lakukan kurasi aset baru berlisensi jelas & bebas biaya dari:
  1. **Wikimedia Commons** (`Category:Coffee_plantations_in_Indonesia`, `Coffea_arabica`, foto daerah Gayo/Kintamani/Toraja/Ijen/Flores/Wamena) — dengan mencatat fotografer, URL, dan lisensi CC BY / CC BY-SA.
  2. **Unsplash / Pexels** (aset gratis, bukan Unsplash+) untuk foto *hero landscape* (`>= 1600px`) dan foto editorial penyeduhan/roasting/biji kopi.
  3. **Biodiversity Heritage Library / Smithsonian Open Access / Rijksmuseum** (Public Domain / CC0) untuk ilustrasi botani dan arsip sejarah kopi Nusantara.
- Semua gambar produksi ditempatkan di `public/images/` (format teroptimasi WebP/JPG) dan terdaftar di `data/assets.json` (atau `references.json`) untuk atribusi otomatis.

---

## 8. Arsitektur Teknis & Struktur Proyek

### 8.1 Stack Teknologi (Rp0 & Static-Ready)
- **Framework:** Next.js (App Router, `output: 'export'` untuk static hosting) + React + TypeScript (strict mode).
- **Styling:** Tailwind CSS dengan custom CSS variables (Design Tokens di `globals.css`).
- **Konten Artikel:** MDX lokal (`next-mdx-remote` atau `@next/mdx` / `gray-matter` + `remark-gfm`) dengan custom MDX components (`<SourceCitation />`, `<EvidenceNote />`, `<ProcessSteps />`).
- **Peta Interaktif:** Leaflet (`leaflet` + `react-leaflet`, dimuat secara *client-only* via `next/dynamic` dengan `ssr: false`) + GeoJSON lokal Indonesia yang telah disederhanakan (ukuran ringan `< 300 KB`).
- **Internationalization (i18n):** Static dictionary TypeScript/JSON (`src/messages/id.json`, `src/messages/en.json`) + `generateStaticParams` untuk semua `[locale]`, artikel, dan origin — 100% kompatibel dengan `output: 'export'`.
- **Validasi Data:** Zod + Node/TS validation script (`npm run validate:data`) yang dijalankan sebelum build.
- **Hosting (Rp0):** Cloudflare Pages (static) atau Vercel Hobby, terhubung dengan repositori GitHub.

### 8.2 Struktur Direktori Target (Disesuaikan dari Brief Awal)

```text
Kopi/
├── docs/                          # (Opsional) atau tetap di root sesuai preferensi
│   ├── PRD.md
│   ├── DEVELOPMENT_ROADMAP.md
│   ├── Coffee_Platform_Project_Structure.md
│   ├── DESIGN_REFERENCE.md
│   └── Indonesian_Coffee_Official_Sources.md
├── aset foto/                     # Arsip aset mentah asli dari pemilik proyek (tidak diubah)
├── public/
│   ├── images/                    # Gambar teroptimasi & terverifikasi lisensinya
│   │   ├── hero/
│   │   ├── origins/
│   │   ├── articles/
│   │   └── illustrations/
│   ├── maps/
│   │   └── indonesia-provinces.geojson
│   └── robots.txt
├── scripts/
│   └── validate-data.ts           # Validasi otomatis sourceIds, koordinat, schema & i18n keys
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root HTML wrapper
│   │   ├── page.tsx               # Static redirect ke /id (default locale)
│   │   ├── sitemap.ts             # Static sitemap generator (id & en)
│   │   └── [locale]/
│   │       ├── layout.tsx         # Shared Header, Footer, Font, Locale Provider
│   │       ├── page.tsx           # Home
│   │       ├── learn/
│   │       │   ├── page.tsx       # Knowledge Hub
│   │       │   └── [slug]/page.tsx
│   │       ├── origins/
│   │       │   ├── page.tsx       # Coffee Atlas & Directory
│   │       │   └── [slug]/page.tsx
│   │       ├── about/page.tsx     # About, FAQ, Feedback, Contact
│   │       └── references/page.tsx
│   ├── components/
│   │   ├── layout/                # Header, MobileNavigation, LanguageSwitcher, SharedFooter, Breadcrumb
│   │   ├── sections/              # HeroSection, JourneyTimeline, EditorialSection, SourceBanner
│   │   ├── articles/              # ArticleCard, TableOfContents, ArticleBody, EvidenceCallout
│   │   ├── origins/               # OriginCard, OriginDirectory, OriginSnapshot, OriginProfile
│   │   ├── map/                   # CoffeeAtlas (client-only), MapMarkerPopup, AtlasFallbackList
│   │   ├── references/            # SourceCitation, ReferenceList, AssetCredit
│   │   └── ui/                    # SearchBar, FilterBar, EmptyState, FAQAccordion, Badge, Button
│   ├── content/
│   │   └── articles/
│   │       ├── id/*.mdx
│   │       └── en/*.mdx
│   ├── data/
│   │   ├── origins.json
│   │   ├── regions.json
│   │   ├── references.json
│   │   ├── assets.json
│   │   └── faq.json
│   ├── messages/
│   │   ├── id.json
│   │   └── en.json
│   ├── lib/
│   │   ├── content/               # Loader MDX & JSON tervalidasi
│   │   ├── search/                # Logika filter & search client-side reusable
│   │   └── i18n/                  # Helper locale, translation getter, route builder
│   └── types/
│       └── index.ts               # Kontrak tipe data ketat (CoffeeOrigin, ArticleMeta, Source, dll.)
└── package.json
```

### 8.3 Ringkasan Kontrak Data Utama
- **Pemisahan Fakta Netral & Teks Terjemahan:** Field netral (`id`, `slug`, `coordinates`, `altitudeMeters`, `sourceIds`, `geographicalIndication.registrationDate`) disimpan satu kali; teks manusia disimpan sebagai `{ id: string; en: string }` atau file MDX terpisah per locale agar mencegah inkonsistensi antarbahasa.
- **Validasi Koordinat:** Seluruh koordinat peta wajib berada dalam rentang geografis Indonesia (`latitude`: `-11.5` s.d. `6.5`, `longitude`: `94.5` s.d. `141.5`) dengan dokumentasi bahwa koordinat bersifat *representative public regional coordinates*, bukan titik perkebunan pribadi.

---

## 9. Kebutuhan Non-Fungsional (Non-Functional Requirements)

| Dimensi | Target & Standar Kualitas |
|---|---|
| **Performa** | Static HTML pra-render; target Lighthouse Performance `>= 90` (desktop & mobile); komponen Leaflet dimuat *lazy* hanya di halaman yang memerlukan peta; dimensi gambar eksplisit (`width`/`height` atau `aspect-ratio`) untuk mencegah CLS. |
| **Aksesibilitas (a11y)** | Kepatuhan WCAG 2.1 Level AA: rasio kontras teks >= 4.5:1, semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), keyboard navigation penuh, focus ring jelas, `alt` deskriptif, `prefers-reduced-motion`, dan fallback daftar untuk peta. |
| **SEO & Dwibahasa** | Title & meta description unik per halaman/slug/bahasa, OpenGraph tags, `<link rel="canonical">`, `hreflang` (`id`, `en`, `x-default`), `sitemap.xml`, `robots.txt`, serta URL slug ramah baca. |
| **Integritas & Kepatuhan** | 0 data fiktif, 0 sitasi dummy, 100% klaim penting tertaut ke `references.json`, 100% gambar terpublikasi memiliki catatan lisensi & atribusi di `assets.json` / halaman References. |
| **Kualitas Kode** | TypeScript strict tanpa `any` tak perlu, ESLint bersih, zero build error, dan arsitektur modular sehingga penambahan origin/artikel baru cukup menambah data JSON/MDX tanpa membuat kode halaman baru. |

---

## 10. Keputusan Terbuka (Input yang Dibutuhkan Sebelum/Saat Tahap 0)

Sebelum memasuki implementasi kode, beberapa keputusan dari pemilik proyek akan membuat hasil akhir jauh lebih personal dan siap publikasi:

1. **Nama Brand & Logo:** Nama platform yang diinginkan (bisa memilih salah satu usulan di Bagian 1.3 atau nama sendiri) dan apakah sudah ada file logo (SVG/PNG).
2. **Profil Developer untuk Halaman `/about`:** Nama tampilan, bio singkat (ID/EN), serta tautan valid yang ingin ditampilkan (GitHub, LinkedIn, website portofolio, email).
3. **Jalur Feedback Resmi (`/about#feedback`):** Apakah akan menggunakan Google Forms, Tally, GitHub Discussions/Issues, atau email `mailto:`?
4. **Pilihan Hosting Gratis (Rp0):** Preferensi antara **Cloudflare Pages** atau **Vercel Hobby**.
5. **Konfirmasi Pengelolaan Aset Foto:** Konfirmasi untuk mengganti/melengkapi foto dari `aset foto/` dengan foto legal resolusi tinggi (Wikimedia Commons untuk origin Indonesia + Unsplash/Pexels untuk hero & editorial) saat Tahap 0/3–4.

1. nama brand : Koffiea Origin
2. Profil Developer untuk Halaman : Zidane Rosyidi, bio singkat (bisa kamu ubah atau sesuaikan) Bio (ID)

Saya Zidane, Fullstack Web Developer bersertifikasi BNSP Junior Web Developer dan lulusan Rekayasa Perangkat Lunak SMK Telkom Malang. Saya membangun aplikasi web end-to-end, dari antarmuka yang responsif hingga REST API dan basis data, dengan fokus pada kode yang rapi, mudah dikembangkan, dan praktis untuk dipakai.

Website ini adalah proyek pribadi saya untuk mengenalkan kopi Indonesia kepada lebih banyak orang, sekaligus menjadi bukti bagaimana saya merancang, membangun, dan merilis produk web dari nol.

Bio (EN)

I'm Zidane, a BNSP-certified Fullstack Web Developer and Software Engineering graduate from SMK Telkom Malang. I build end-to-end web applications, from responsive interfaces to REST APIs and databases, with a focus on clean, maintainable, and practical code.

This website is a personal project to introduce Indonesian coffee to a wider audience, and a showcase of how I design, build, and ship web products from scratch.
link
github: https://github.com/noneedhere
LinkedIn: https://www.linkedin.com/in/zidane-rosyidi-6b438333b/
email : zidanerosyidi@gmail.com
platform social media:
ig personal : https://www.instagram.com/zidanerosyidi/
ig profesional (karir) : https://www.instagram.com/zidane_rosyidi?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw== 
3. Jalur Feedback Resmi : Berikan rekomendasi dari kamu,
4. Pilihan Hosting Gratis: Cloudflare Pages (bisa kamu sesuaikan lagi)
5. Konfirmasi Pengelolaan Aset Foto: kamu bisa mengelola aset foto yang sudah ku siapkan baik untuk mengganti, menambahkan ataupun mengeditnya. 