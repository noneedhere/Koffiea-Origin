# PROJECT STRUCTURE & FEATURE SPECIFICATION
## Indonesian Coffee Encyclopedia & Discovery Platform

**Document purpose:** implementation brief for AI Antigravity.  
**Project type:** bilingual educational website / digital encyclopedia / discovery platform.  
**Target:** website yang dapat dibangun, dipublikasikan dan dikelola dengan target biaya operasional awal Rp0.

---

## 1. Instruksi untuk Antigravity

Gunakan dokumen ini sebagai acuan information architecture, routing, isi halaman, susunan section, fitur, komponen, struktur data, dan tahapan pengembangan.

- Saya sudah menyiapkan dokumen terpisah mengenai sumber informasi, referensi desain, dataset, dan aset. Baca semua dokumen pendamping yang tersedia sebelum menentukan isi faktual atau desain final.
- Brief ini menjelaskan **apa yang harus dibangun**, bukan hasil riset sumber informasi. Dokumentasi sumber menentukan fakta yang boleh dipublikasikan; dokumentasi desain menentukan arah visual. Jangan membuat fakta, sitasi, statistik, koordinat, flavor score, atau testimoni fiktif.
- Periksa repository, dependencies, package manager, kode dan konfigurasi yang sudah ada sebelum melakukan perubahan. Pertahankan konvensi project yang sesuai; jangan melakukan reset atau perubahan yang tidak diperlukan.
- Jangan menganggap nama brand, palet warna, typography, logo, atau visual final telah ditentukan dalam file ini. Gunakan design brief terpisah dan buat UI yang orisinal.
- Jika dua brief bertentangan atau data penting belum tersedia, jelaskan konflik/gap dan usulkan solusi. Dalam development, placeholder harus jelas; pada versi publik, jangan tampilkan placeholder sebagai fakta.
- Fokus pada MVP; jangan menambah halaman navbar, backend kompleks, database eksternal, paid API, atau authentication tanpa alasan yang jelas dan persetujuan.
- Jika saya meminta planning terlebih dahulu, buat implementation plan. Jika saya meminta implementasi, ikuti prioritas dan acceptance criteria dokumen ini.

## 2. Project overview

Website memperkenalkan kopi kepada masyarakat umum dan memperkenalkan kekayaan kopi Indonesia melalui konten edukatif, interaktif, dan berbasis sumber terpercaya.

Tujuan:
1. Menjelaskan pengertian, asal-usul, sejarah, spesies, varietas, proses pengolahan, dan budaya kopi.
2. Mengenalkan origin kopi Indonesia melalui katalog, peta, fotografi, data, dan cerita daerah.
3. Menyajikan pengetahuan ilmiah mengenai kopi dan kesehatan secara objektif, mencakup manfaat potensial, risiko, populasi yang diteliti, dan keterbatasan bukti.
4. Menjadi portofolio web development yang menunjukkan kualitas UI/UX, data-driven architecture, reusable components, interaktivitas, visualisasi, SEO, dan internationalization.
5. Menjangkau pengguna domestik dan internasional.

Target pengguna: masyarakat umum, pecinta kopi, barista, pengunjung domestik dan internasional.
Bahasa: Indonesia dan Inggris.
Scope: platform edukasi publik, bukan coffee shop, e-commerce, marketplace atau sistem transaksi.

## 3. Information architecture & routing

**Lima halaman utama** pada navigation bar:

| Page (EN / ID) | Route relatif | Tujuan |
|---|---|---|
| Home / Beranda | / | Gambaran umum dan entry point |
| Learn / Pengetahuan | /learn | Pusat pembelajaran dan artikel |
| Origins / Asal Kopi | /origins | Eksplorasi kopi Indonesia |
| About / Tentang | /about | Project, FAQ, feedback, contact |
| References / Referensi | /references | Metodologi, sumber dan atribusi |

Tambahkan reusable detail routes (bukan menu navbar baru):
- /learn/[slug] — detail artikel/topik.
- /origins/[slug] — detail setiap origin kopi.
- Anchor #faq, #feedback, #contact di About.
- Terapkan locale prefix konsisten, misalnya /id/learn dan /en/origins/gayo. Rekomendasi awal: Bahasa Indonesia sebagai default, dengan pengalihan root yang kompatibel dengan hosting statis.

Navigasi:
- Home mengarahkan pembaca ke Learn dan Origins melalui CTA.
- Learn menuju article detail, related content, dan referensi.
- Origins menuju origin detail melalui kartu katalog atau marker peta.
- About terkait FAQ, contact dan feedback.
- References diakses melalui navbar, footer, dan sitasi pada artikel/profil.
- Gunakan shared layout, active menu state, mobile navigation dan language switcher pada semua halaman.

## 4. Page specifications

### 4.1 HOME — Main Page

**Objective:** membangun pemahaman awal tentang kopi dan identitas Indonesia, tanpa memuat seluruh pembahasan mendalam pada satu halaman.

| Order | Section | Isi informasi | Komponen/aksi |
|---|---|---|---|
| 1 | Hero | Headline, identitas website, foto kopi/perkebunan Indonesia, proposisi nilai singkat | HeroSection, CTA Explore Origins dan Learn |
| 2 | Introduction to Coffee | Pengertian sederhana, tanaman/buah, pengantar spesies dan asal-usul | EditorialText, gambar/infografis |
| 3 | Indonesian Coffee Heritage | Keragaman origin, sejarah, budaya dan identitas kopi Indonesia | MediaTextSection, CTA Origins |
| 4 | Explore Indonesian Coffee | Preview origin pilihan dari beberapa wilayah | FeaturedOriginGrid, preview map bila tersedia, CTA Browse all |
| 5 | From Seed to Cup | Ringkasan pertumbuhan, panen, pengolahan, pengeringan, roasting, brewing | JourneyTimeline, CTA artikel proses |
| 6 | Coffee & Science | Preview penelitian kopi dan kesehatan secara berimbang | KnowledgePreview, CTA Learn more |
| 7 | Featured Knowledge | Artikel pilihan dari Learn | ArticleCardGrid |
| 8 | Source Transparency | Informasi singkat bahwa konten bersumber dan dapat ditelusuri | CTA References |
| 9 | Footer | Navigasi, bahasa, kontak, kredit aset | SharedFooter |

Rules:
- Rekomendasi awal 3–6 featured origins dan 2–4 featured articles sesuai data yang siap.
- Preview menggunakan dataset yang sama dengan detail page, tidak hardcoded terpisah.
- Section utama memberi informasi bermanfaat sekaligus mengarahkan ke pembahasan detail. Hindari mengulang semua isi Learn/Origins.
- Semua CTA harus menuju route atau artikel yang benar-benar tersedia.

### 4.2 LEARN — Coffee Knowledge Hub

**Objective:** pusat pengetahuan yang ringkas dan mudah dijelajahi oleh pemula maupun pengunjung yang ingin belajar lebih dalam.

Urutan section:
1. Page header: judul, deskripsi singkat, optional editorial image.
2. Category navigation dan search bar.
3. Featured article, jika tersedia.
4. Article listing/card grid, menurut kategori atau filter.
5. Glossary/quiz preview (opsional).
6. Shared footer.

| Category | Isi informasi |
|---|---|
| Coffee Fundamentals | Pengertian kopi, botani, buah/biji, spesies dan cultivar, asal-usul |
| From Seed to Cup | Budidaya, pemanenan, processing (natural, washed, honey, wet-hulled sesuai sumber), drying, grading, roasting, ekstraksi |
| Coffee & Health | Kandungan kopi, penelitian tentang kewaspadaan dan aktivitas, manfaat kesehatan potensial, kualitas tidur, risiko/efek samping, myths vs facts |
| Coffee Types & Brewing | Perbedaan jenis tanaman dan minuman, espresso/americano/latte/dll., pengenalan metode penyeduhan |
| History & Culture | Sejarah kopi dunia dan Indonesia, tradisi daerah, petani, perdagangan serta perkembangan kopi |
| Glossary & Insights | Kamus istilah dan artikel tambahan jika data siap (opsional) |

Jelaskan perbedaan spesies, varietas/cultivar, origin geografis, pengolahan, tingkat roasting, dan jenis minuman. Jangan menyebut nama daerah sebagai spesies atau cultivar tanpa dasar.

**ArticleCard:** title, slug, excerpt, category, cover, alt text, updatedAt bila tersedia, optional readingTime yang dihitung dari teks.

**Search & category filters:**
- Cari berdasarkan judul, ringkasan, tag dan kategori secara case-insensitive.
- Category filter dapat dipakai bersama search.
- Tampilkan jumlah hasil jika membantu; ada reset filter dan empty state yang informatif.
- Gunakan data lokal, tidak perlu search engine/API eksternal.

**Reusable article detail — /learn/[slug]:**
1. Breadcrumb (Home / Learn / Article).
2. Category, title, excerpt, tanggal publish/update bila tersedia, cover dan kredit.
3. Table of contents jika artikel panjang, dengan anchor headings.
4. Article body: paragraf, headings, gambar, list, tabel/diagram sesuai isi.
5. Inline citations pada klaim terkait dengan tautan ke sumber asli dan/atau entry referensi.
6. Bibliography khusus artikel dan tanggal peninjauan jika tersedia.
7. Related articles dan origin relevan.
8. Shared footer.

Untuk kesehatan: setiap klaim menggunakan sumber ilmiah yang relevan. Bedakan asosiasi dan kausalitas, jenis bukti, populasi yang diteliti, serta keterbatasan. Sajikan manfaat dan risiko secara seimbang; jangan memberikan rekomendasi konsumsi personal atau menyatakan semua orang perlu mengonsumsi kopi. Jangan memublikasikan angka atau klaim tanpa bukti.

### 4.3 ORIGINS — Coffee Atlas & Directory

**Objective:** signature feature yang membedakan website dari blog kopi umum melalui eksplorasi origin Indonesia.

Urutan section:
1. Page header dan pengantar kekayaan kopi Indonesia.
2. Interactive Coffee Atlas — peta Indonesia dengan marker origin.
3. Coffee Directory — search, region/species filter, result count, origin cards.
4. Optional regional context — budaya, komunitas petani, statistik produksi jika data valid tersedia.
5. Shared footer.

**Map interaction:**
- Gunakan geometri Indonesia dari GeoJSON lokal dan marker dari dataset origin yang terverifikasi.
- Klik/tap marker menampilkan popup nama origin, wilayah, ringkasan dan CTA View Details.
- Filter region dan search menyaring katalog serta marker secara konsisten.
- Sediakan kontrol reset filter, zoom, dan fallback daftar origin jika peta gagal/lambat dimuat.
- Peta harus responsif, dapat dieksplorasi melalui daftar tanpa mouse, dan tidak mengganggu scroll halaman.
- Tidak memerlukan geolocation pengunjung, live tracking, navigasi jalan, satelit, atau map API berbayar.

**Coffee Directory:**
- OriginCard: cover legal, name, province/region, excerpt, documented species jika tersedia, dan link detail.
- Search berdasarkan nama kopi, alternatif nama, lokasi dan tag terverifikasi.
- Filter pulau/region, province bila dibutuhkan, spesies bila tersedia. Processing/flavor menjadi tambahan jika data sudah konsisten.
- Sediakan result count, reset dan empty state.
- Gunakan satu dataset sebagai sumber katalog, peta, featured cards, detail profile, dan related origins.

Kandidat origin awal untuk diverifikasi: Gayo, Mandheling, Java Preanger, Ijen Raung, Kintamani, Toraja, Flores Bajawa, Wamena. Daftar ini bukan dataset final; hanya tampilkan data yang telah diperiksa. Origin tambahan tidak memerlukan desain detail baru.

**Reusable origin detail — /origins/[slug]:**

| Section | Isi informasi |
|---|---|
| Breadcrumb & Hero | Nama origin, lokasi, foto, ringkasan |
| Snapshot | Spesies/cultivar, altitude/rentang, processing, info utama bila tersedia |
| Geography | Wilayah, peta, kondisi pertumbuhan yang terdokumentasi |
| History & Culture | Sejarah origin, budaya lokal, kegiatan produsen/komunitas |
| Characteristics | Aroma, flavor notes, acidity, body, sweetness, aftertaste jika sumber mendukung |
| Cultivation & Processing | Kondisi pertumbuhan, panen, proses pengolahan yang terverifikasi |
| Geographical Indication | Nama/status indikasi geografis hanya jika didukung dokumen resmi |
| References & Credits | Sumber informasi spesifik, kredit foto/peta dan tanggal pembaruan |
| Related Origins | Origin lain dan artikel terkait |

Jika suatu field tidak memiliki bukti, sembunyikan atau tampilkan “Data belum tersedia”. Jangan membuat skor numerik atau radar chart rasa tanpa penilaian/data yang sah. Karakter rasa dapat berbeda menurut kebun, varietas, batch, proses dan roasting.

**Optional feature — Comparison:** bandingkan dua origin melalui field yang sepadan dan terdokumentasi (wilayah, spesies, altitude, processing, profil sensorik). Client-side, bukan halaman navbar baru; tidak memberi ranking kualitas otomatis.

### 4.4 ABOUT — Project, FAQ, Feedback & Contact

**Objective:** menjelaskan platform, pengembang, misi, dan jalur partisipasi pengunjung. Gabungkan semua informasi pendukung di sini.

| Order | Section | Isi/behavior |
|---|---|---|
| 1 | About the Project | Latar belakang dan identitas proyek |
| 2 | Mission & Vision | Tujuan edukasi dan promosi kekayaan kopi Indonesia |
| 3 | Behind the Project | Profil pengembang, GitHub/portfolio yang disediakan |
| 4 | Editorial Principles | Cara seleksi sumber, verifikasi, pembaruan serta koreksi |
| 5 | FAQ | Tujuan website, cara menjelajahi origin, sumber, koreksi dan usulan |
| 6 | Community Feedback | Kritik, saran, ide origin/topik baru |
| 7 | Contact / Collaboration | Jalur koreksi, kontak dan formulir resmi proyek |

FAQ: accordion accessible/semantic HTML, dapat dioperasikan keyboard.
Feedback MVP: gunakan form eksternal gratis yang memang sudah disediakan pengguna atau tautan kontak valid; jangan berpura-pura mengirim respons. Tidak perlu backend/database komentar.
Feedback publik bersifat opsional. Hanya tampilkan tanggapan nyata yang sudah ditinjau, disetujui untuk dipublikasikan, dan tidak mengekspos data pribadi. Apabila belum ada tanggapan, cukup tampilkan CTA feedback; jangan membuat testimonial fiktif.

### 4.5 REFERENCES — Sources & Credibility

**Objective:** menyediakan transparansi, memudahkan penelusuran sumber, serta menunjukkan alasan informasi layak dipercaya.

Urutan section:
1. Page header: pentingnya kredibilitas.
2. Research Methodology: cara memilih, membaca, membandingkan dan memverifikasi sumber, batasan bukti.
3. Reference Directory, kelompok:
   - Coffee research & botany.
   - Official government & agricultural data.
   - History, culture & origin documentation.
   - Health research & scientific publications.
   - Maps, images & asset credits.
4. Search/filter kategori bila jumlah sumber cukup banyak.
5. Update & Corrections Policy dan link menuju About.
6. Shared footer.

ReferenceItem: title, author/institution, tahun/tanggal bila diketahui, tipe/topik sumber, URL asli/DOI, accessDate jika relevan, lisensi/atribusi khusus jika diperlukan. Setiap entry memiliki ID/anchor stabil.

Gunakan dataset referensi yang sama untuk daftar ini dan sitasi di setiap artikel/origin. Dokumen sumber pendamping menentukan sumber faktual; jangan membuat metadata rekaan atau menyebut sumber yang tidak ditemukan.

## 5. Shared component system

| Component | Pemakaian |
|---|---|
| Header, MobileNavigation, LanguageSwitcher | Seluruh halaman |
| SharedFooter | Seluruh halaman |
| Breadcrumb | Detail article dan origin |
| HeroSection, PageHeader, EditorialSection | Home dan hubs |
| ArticleCard, OriginCard, CardGrid | Preview, listing, related content |
| SearchBar, FilterBar, EmptyState | Learn, Origins, References bila relevan |
| CoffeeAtlas, MapMarkerPopup | Origins |
| JourneyTimeline | Home dan artikel proses |
| TableOfContents, ArticleBody | Artikel panjang |
| SourceCitation, ReferenceList, AssetCredit | Artikel, origin, references |
| FAQAccordion, FeedbackCTA | About |

UX requirements:
- 5 menu utama konsisten, active state mengikuti route, mobile menu dapat dibuka/ditutup secara aksesibel.
- Language switch mempertahankan topik/route jika terjemahan tersedia. Jika belum, beri status jujur; hindari mencampur bahasa UI secara tidak sengaja.
- Gunakan shared design tokens (warna, typography, spacing, radius), mengikuti design brief pendamping.
- Semantic HTML, keyboard navigation, focus indicator, alt text, contrast, prefers-reduced-motion.
- Animasi halus dan fungsional; tidak menghambat loading dan keterbacaan.
- Tampilan error/empty state bermakna; skeleton hanya untuk komponen yang memang asynchronous.
- Tidak ada tombol, filter, tautan, atau input yang terlihat aktif tetapi tidak berfungsi.

## 6. Architecture & data plan

Rekomendasi awal: **SSG/static data-driven website + client-side interactivity**.
- Next.js App Router, React, TypeScript.
- Tailwind CSS; Motion jika membutuhkan animasi.
- MD/MDX untuk artikel; JSON/TypeScript data lokal untuk origin dan referensi.
- Leaflet + GeoJSON lokal; komponen peta client-only jika membutuhkan browser.
- next-intl atau locale dictionary yang kompatibel dengan static export.
- Static export jika cocok; gunakan generateStaticParams untuk locale, artikel, dan origin; gambar dioptimalkan dengan metode kompatibel static hosting.
- GitHub, Cloudflare Pages static atau Vercel Hobby bagi proyek yang memenuhi ketentuan; subdomain gratis.
- Tidak memerlukan Express, Prisma, PostgreSQL, autentikasi, cloud CMS atau layanan berbayar pada MVP.
- Periksa kompatibilitas dependency dan ketentuan free tier saat implementasi. Jangan menambah layanan berbayar tanpa konfirmasi.

Contoh struktur direktori (sesuaikan dengan repository sebenarnya):

```text
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
      learn/
        page.tsx
        [slug]/page.tsx
      origins/
        page.tsx
        [slug]/page.tsx
      about/page.tsx
      references/page.tsx
  components/
    layout/
    sections/
    articles/
    origins/
    map/
    references/
    ui/
  content/
    articles/
      id/
      en/
  data/
    origins.json
    regions.json
    references.json
    faq.json
  messages/
    id.json
    en.json
  lib/
    content/
    search/
    i18n/
  types/
public/
  images/
  maps/
```

### Data contracts (konseptual, bukan data aktual)

| Entity | Field utama |
|---|---|
| CoffeeOrigin | id, slug, localized name/summary, regionId, province, coordinates optional, species/cultivars, altitudeMeters optional min/max, processing, sensoryDescription, history/culture, geographicalIndication, cover, sourceIds/fieldSources, featured, updatedAt |
| Region | id, localized name, geographical identifier, optional geometry reference |
| ArticleMeta | id, slug, locale, title, excerpt, category, tags, cover, sourceIds, relatedOriginIds, featured, updatedAt |
| Source | id, title, author/institution, publicationDate, URL/DOI, category, accessDate, license, reuseNotes |
| ImageAsset | src, localized alt, sourceUrl, author, license, attribution |
| FAQItem | id, localized question, localized answer |
| PublicFeedback (optional) | id, approved displayName optional, approved message, locale, review/publication date |

Struktur data dapat diubah sesuai kebutuhan dan type safety. Simpan field netral (ID, koordinat dan metadata faktual) sekali, pisahkan teks terjemahan. Gunakan type locale id/en dan ID/slug yang stabil. Validasi sourceIds, optional/missing values, unit data, valid coordinate ranges, dan urutan GeoJSON [longitude, latitude]. Metadata faktual harus berasal dari sumber pendamping, bukan contoh dummy.

## 7. Feature priority & implementation plan

### Phase 1 — Foundation
- [ ] Audit repository, source brief, design brief dan aset yang tersedia.
- [ ] Setup layout, locale routing, navigation, footer, design tokens.
- [ ] Siapkan model, loader JSON/MDX, validation, translations.
- [ ] Buat shell lima halaman dengan layout responsif dan section yang konsisten.

### Phase 2 — Core MVP
- [ ] Home dengan preview data dan CTA.
- [ ] Learn: kategori, search/filter, reusable article detail, inline citation.
- [ ] Origins: directory, search/filter, peta interaktif marker/popup, reusable origin detail.
- [ ] About: project info, FAQ, feedback link, kontak.
- [ ] References: directory sumber, atribusi, tautan sitasi.
- [ ] Isi konten awal ID/EN yang terverifikasi; data/terjemahan yang belum siap harus memiliki fallback yang jujur.

### Phase 3 — Release quality
- [ ] Uji desktop/tablet/mobile, keyboard access, readability, empty states, gambar dan fallback map.
- [ ] Uji link, navigasi, locale, filter kombinasi, marker dan popup.
- [ ] SEO: unique title/description, social metadata, sitemap.xml, robots.txt, canonical/hreflang sesuai locale routes.
- [ ] Optimasi gambar, bundle, image dimensions, lazy loading ketika tepat.
- [ ] Jalankan lint/type-check/build sesuai project; pastikan static deploy berhasil jika arsitektur tersebut digunakan.
- [ ] README singkat: cara menjalankan, build, deploy, menambah origin/artikel, translation, referensi, serta batas penggunaan hosting gratis.

### Phase 4 — Optional enhancements (setelah MVP, tetap gratis)
- Coffee Comparison client-side.
- Coffee Glossary dengan search.
- Coffee Knowledge Quiz berdasarkan sumber, tanpa login.
- Coffee Journey visual timeline / scroll-driven animation ringan.
- Statistik produksi dan grafik karakteristik jika tersedia data valid, dengan tahun, satuan dan sumber.
- Profil komunitas/petani dan artikel tambahan berbasis izin/sumber.
- Community feedback publik yang nyata dan disetujui.
- Downloadable dataset JSON jika lisensinya mengizinkan redistribusi. Tidak perlu API runtime.

Out of scope MVP: admin CMS, database cloud, authentication, rating, komentar live, AI recommender, checkout, paid map/API, domain berbayar. Jika diperlukan nanti, usulkan terlebih dahulu.

## 8. Acceptance criteria (MVP)

1. Kelima halaman utama tersedia, mudah dicapai, berbeda fungsi, dan berisi section sesuai brief.
2. Home memberi edukasi ringkas dan CTA yang mengarahkan pengguna ke pembahasan detail.
3. Artikel dan origin baru dapat ditambah via content/data menggunakan template tanpa membuat desain/page khusus satu per satu.
4. Search/filter, result count, reset, dan empty states bekerja; marker dan katalog konsisten.
5. Peta memakai koordinat valid dan memiliki fallback daftar yang dapat digunakan.
6. Klaim penting dan profil dapat ditelusuri ke sumber, termasuk kredit aset. Tidak ada data rekaan, dummy citation, atau testimoni palsu pada rilis.
7. Mendukung UI ID/EN dan terjemahan konten inti yang diterbitkan; bagian belum siap tidak ditampilkan seolah sudah diterjemahkan.
8. Responsive, aksesibel, tidak ada horizontal overflow yang tidak disengaja, tombol dan link benar-benar bekerja.
9. Website berhasil dibangun dan bisa di-host dengan target Rp0 menggunakan free tier yang memenuhi persyaratan; tidak bergantung pada paid service atau backend yang tidak diperlukan.
10. Laporkan hasil pengujian, perubahan yang dilakukan, dan keterbatasan nyata; jangan mengklaim deployment/test berhasil bila belum dilakukan.

**End of brief.** Prioritaskan kualitas pengalaman membaca, eksplorasi kopi Indonesia, transparansi data, dan kesederhanaan pemeliharaan. Gunakan dokumen sumber serta desain yang terpisah untuk konten aktual dan visual final.
