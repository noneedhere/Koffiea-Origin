# Indonesian Coffee Encyclopedia — Official Source Research Guide

> Dokumen pendamping project brief untuk AI Antigravity. Fokus: sumber informasi resmi, artikel ilmiah, data terbuka, dan aset legal yang dapat digunakan tanpa biaya. Bukan brief desain atau instruksi untuk langsung membangun website.
>
> Riset awal: 21 Desember 2026. Tautan dan ketentuan berikut berasal dari riset sebelumnya. Periksa kembali akses, versi data, lisensi, dan ketentuan saat hendak menggunakan sumber. Endpoint yang memerlukan akun/API key belum diuji langsung.

## 1. Tujuan dan instruksi untuk AI

Website merupakan platform edukasi kopi dengan fokus pada kekayaan kopi Indonesia, menggunakan Bahasa Indonesia dan Inggris. Halaman utama: Home, Learn, Origins, About, References. Target biaya awal: Rp0.

- Utamakan lembaga pemerintah, lembaga penelitian, database ilmiah, dan penelitian peer-reviewed.
- Gunakan fakta yang benar-benar didukung sumber; tulis artikel secara orisinal berdasarkan sintesis sumber, bukan salinan atau terjemahan panjang.
- Cantumkan URL asli atau DOI di dekat klaim yang didukung. Catat institusi/penulis, tahun, tanggal akses, lisensi, dan keterbatasan.
- Jangan menganggap konten gratis dibaca sebagai open data. Periksa lisensi per dokumen, dataset, foto, ilustrasi, dan tabel; izin atas kode tidak otomatis mencakup data.
- Jangan mengarang altitude, koordinat, cultivar, flavor notes, skor sensorik, musim panen, status IG, statistik, DOI, atau URL.
- Jangan menggunakan layanan berbayar, trial yang memerlukan kartu/billing, scraping yang melanggar terms, atau mengakses paywall secara tidak sah.
- Prioritaskan JSON, MDX, CSV, dan GeoJSON lokal yang hak penggunaannya telah dipastikan. API eksternal hanya jika diperlukan; simpan key di lingkungan privat, bukan frontend atau GitHub.
- Untuk klaim kesehatan, sajikan populasi, desain penelitian, hasil, risiko, dan keterbatasan; bedakan asosiasi dan kausalitas. Jangan memberi dosis personal, klaim penyembuhan, atau promosi konsumsi.
- Apabila sumber tidak cukup, tandai field sebagai belum tersedia. Jangan mengisi kekosongan dengan tebakan AI.
- Jangan mengembangkan website pada tahap pencarian sumber ini. Hasilkan inventaris sumber dan daftar klaim yang sudah/belum diverifikasi.

## 2. Prioritas sumber (mulai dari sini)

| ID | Sumber | Kegunaan | Akses / batas penggunaan |
|---|---|---|---|
| SRC-DJKI | [Katalog Produk Indikasi Geografis Indonesia 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026) | Nama resmi IG, wilayah asal, status pendaftaran, karakteristik kopi | PDF resmi gratis; lisensi redistribusi katalog/foto belum terverifikasi; gunakan referensi fakta |
| SRC-KEMENTAN | [Profil Indikasi Geografis Produk Pertanian 2020](https://repository.pertanian.go.id/server/api/core/bitstreams/0e436df0-123a-4c94-be62-6decd9d93734/content) | Lingkungan geografis, profil produk, karakter kopi Indonesia | PDF resmi gratis; cek perubahan dokumen IG dan administrasi terbaru; reuse belum dipastikan |
| SRC-KEW | [Plants of the World Online — Kew](https://powo.science.kew.org/) | Botani, nama ilmiah, spesies, taksonomi, distribusi alami | Gratis; lisensi per dataset/aset; [pedoman sitasi](https://powo.science.kew.org/cite-us) |
| SRC-WCR | [World Coffee Research — Varieties Catalog](https://varieties.worldcoffeeresearch.org/) | Varietas Arabica dan Robusta, genetika, karakter tanaman | Gratis; katalog CC BY-NC-ND 4.0; tidak boleh memublikasikan adaptasi atau memodifikasi katalog/data tanpa izin; gunakan sebagai rujukan fakta |
| SRC-NCA | [About Coffee — National Coffee Association](https://www.aboutcoffee.org/) | Coffee 101, sejarah, proses, roasting, brewing | Gratis dibaca; konten dilindungi hak cipta; ringkasan orisinal; [terms](https://www.aboutcoffee.org/website-terms-of-use/) |
| SRC-CQI | [Coffee Quality Institute — Materi Edukasi Indonesia](https://id.coffeeinstitute.org/education/education-resources) | Anatomi buah, pemanenan dan pengolahan pascapanen | Materi publik; cek lisensi masing-masing materi; tidak semua kursus gratis |
| SRC-ICCRI | [Pelita Perkebunan — Coffee and Cocoa Research Journal](https://ccrjournal.com/index.php/ccrj) | Penelitian agronomi, pascapanen, sensorik, ekonomi kopi Indonesia | Jurnal open access; cek hak reuse per artikel; [copyright policy](https://www.ccrjournal.com/index.php/ccrj/about/submissions) |
| SRC-BPS | [Badan Pusat Statistik](https://www.bps.go.id/) | Statistik produksi, luas areal, ekspor/impor dan daerah | Publikasi/tabel publik; [terms](https://www.bps.go.id/id/term-of-use); cek ketentuan dataset/API |
| SRC-FAO | [FAOSTAT](https://www.fao.org/faostat/en/) | Produksi, perdagangan, dan pertanian global | CC BY 4.0 secara default, dengan ketentuan tambahan FAO dan pengecualian pihak ketiga |
| SRC-PUBMED | [PubMed](https://pubmed.ncbi.nlm.nih.gov/) dan [PubMed Central](https://pmc.ncbi.nlm.nih.gov/) | Literatur ilmiah kopi dan kesehatan | Abstrak/metadata publik; akses penuh dan lisensi berbeda per artikel |

## 3. Coffee Fundamentals, History, Processing, dan Brewing

| ID | URL langsung / judul | Penerapan dan catatan |
|---|---|---|
| BOT-01 | [Coffea arabica — Kew](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:747038-1) | Nama ilmiah, habitat, distribusi alami Arabica |
| BOT-02 | [Coffea canephora — Kew](https://powo.science.kew.org/taxon/747068-1) | Validasi taksonomi Robusta |
| BOT-03 | [Coffea liberica — Kew](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77368785-1) | Validasi taksonomi Liberika |
| BOT-04 | [Coffea dewevrei — Kew](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:747092-1) | Validasi taksonomi Excelsa |
| BOT-05 | [Davis et al. (2025), Genomic data define species delimitation in Liberica coffee — Nature Plants](https://doi.org/10.1038/s41477-025-02073-y) | Open access CC BY 4.0, kecuali materi pihak ketiga yang ditandai; rujukan pemisahan C. liberica, C. dewevrei dan C. klainei. Cocokkan dengan taksonomi Kew terbaru |
| BOT-06 | [WCR — Unduh katalog varietas](https://varieties.worldcoffeeresearch.org/build-your-own) | PDF varietas; lisensi CC BY-NC-ND 4.0, lihat [halaman lisensi PDF revisi 2025](https://cdn2.assets-servd.host/worldcoffee-research/production/pdf/catalogEnglish/Combined/arabica-1757089598.pdf?dm=1757089598#page=2) |
| HIST-01 | [NCA — History of Coffee](https://www.aboutcoffee.org/origins/history-of-coffee/) | Sejarah global; bedakan legenda dan bukti terdokumentasi |
| HIST-02 | [Coffee Priangan in the Nineteenth Century — Historia, UPI (2018)](https://ejournal.upi.edu/index.php/historia/article/view/12227/7314) | Sejarah kopi Jawa dan konteks kolonial; CC BY-SA 4.0 |
| HIST-03 | [The Story of Coffee — Erasmus Huis, Google Arts & Culture](https://artsandculture.google.com/story/the-story-of-coffee-erasmus-huis/mgWRK6tz4TOlJA?hl=en) | Konteks sejarah dan budaya; gratis dilihat, hak gambar/karya terpisah |
| PROC-01 | [NCA — Lifecycle of Coffee](https://www.aboutcoffee.org/origins/lifecycle-of-coffee/) | Perjalanan dari tanaman ke produk, budidaya, panen, pengolahan dan roasting |
| PROC-02 | [NCA — Coffee Processes](https://www.aboutcoffee.org/beans/processes/) | Pengetahuan proses kopi; tulis ringkasan orisinal |
| PROC-03 | [CQI — Processing Methods Comparison](https://www.coffeeinstitute.org/education-resources/lessons-in-coffee-processing-processing-methods-comparison) | Validasi natural, washed, honey, metode lainnya; periksa konteks dan izin video/ilustrasi |
| PROC-04 | [Mulyara et al. (2021), Sensory Properties and Volatile Compound Profile of Anaerobic Fermented Gayo Arabica Coffee in Non-Washed Processing](https://doi.org/10.22302/iccri.jur.pelitaperkebunan.v37i3.464) | Penelitian sampel dan proses tertentu; tidak mewakili semua kopi Gayo; reuse gambar/tabel belum dipastikan |
| PROC-05 | [Sensory Profile on Robusta Coffee by RATA — Pelita Perkebunan (2023)](https://www.ccrjournal.com/index.php/ccrj/article/download/546/482) | Penelitian sensorik Robusta; periksa sampel, lokasi, metode, dan lisensi |

Catatan botani: bedakan spesies, varietas/cultivar, origin geografis, metode proses, roast level, dan jenis minuman. Referensi industri seperti NCA bersifat pendamping, bukan sumber tunggal klaim ilmiah kesehatan. Verifikasi panduan brewing dan jenis minuman pada artikel resmi spesifik sebelum menulisnya.

## 4. Indonesian Coffee Origins — sumber profil resmi

Gunakan [daftar IG terdaftar DJKI](https://www.dgip.go.id/menu-utama/indikasi-geografis/listing?category=ip_clinic&keyword=kopi) dan [Profil IG Kementerian Pertanian 2020](https://repository.pertanian.go.id/server/api/core/bitstreams/0e436df0-123a-4c94-be62-6decd9d93734/content) sebagai fondasi. Periksa status dan dokumen persyaratan terbaru; PDF publik bukan izin menyalin seluruh konten.

| ID | Origin | Lokasi | Sumber langsung |
|---|---|---|---|
| IDN-01 | Kopi Arabika Gayo | Aceh | [DJKI, katalog 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=6) |
| IDN-02 | Kopi Arabika Sumatera Mandailing | Sumatera Utara | [DJKI, katalog 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=13) |
| IDN-03 | Kopi Arabika Java Preanger | Jawa Barat | [DJKI, katalog 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=83) |
| IDN-04 | Kopi Arabika Java Ijen-Raung | Jawa Timur | [DJKI, katalog 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=129) |
| IDN-05 | Kopi Arabika Kintamani Bali | Bali | [DJKI, panduan dan dokumen deskripsi](https://www.dgip.go.id/unduhan/download/panduan-permohonan-indikasi-geografis-22-2019) |
| IDN-06 | Kopi Arabika Toraja | Sulawesi Selatan | [DJKI, katalog 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=187) |
| IDN-07 | Kopi Arabika Flores Bajawa | Nusa Tenggara Timur | [DJKI, perubahan dokumen deskripsi](https://www.dgip.go.id/berita-resmi/964/download) |
| IDN-08 | Kopi Arabika Baliem Wamena | Papua Pegunungan | [DJKI, berita resmi IG](https://dgip.go.id/berita-resmi/1600/download#page=5); [profil Kementan, 2020](https://repository.pertanian.go.id/server/api/core/bitstreams/0e436df0-123a-4c94-be62-6decd9d93734/content#page=186) |
| IDN-09 (opsional) | Kopi Robusta Temanggung | Jawa Tengah | [DJKI, katalog 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=101) |
| IDN-10 (opsional) | Kopi Liberika Tungkal Jambi | Jambi | [DJKI, katalog 2026](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=51) |

Catatan:
- Mandheling sebagai nama dagang tidak otomatis identik dengan cakupan IG Kopi Arabika Sumatera Mandailing.
- Dokumen historis Wamena menggunakan pembagian provinsi lama; sesuaikan dengan administrasi terbaru.
- Altitude, cultivar, kondisi pertumbuhan, proses, sejarah, dan karakter sensorik wajib didukung dokumen spesifik. Karakter rasa bergantung pada lot, varietas, roasting, dan metode pengolahan.
- Jangan membuat radar chart atau skor sensorik generik jika data pengukuran yang sebanding tidak tersedia.
- Gunakan lokasi publik representatif; jangan menyebut titik tengah sebagai koordinat perkebunan yang sebenarnya.

## 5. Coffee & Health — sumber ilmiah

| ID | Publikasi | Topik dan batasan | Akses |
|---|---|---|---|
| HEALTH-01 | [Poole et al. (2017), Coffee consumption and health: umbrella review of meta-analyses — The BMJ](https://doi.org/10.1136/bmj.j5024) | Kesehatan jangka panjang; banyak bukti observasional sehingga hubungan tidak berarti sebab-akibat | Open access CC BY-NC; cek ketentuan penerbit |
| HEALTH-02 | [Gardiner et al. (2023), The effect of caffeine on subsequent sleep — Sleep Medicine Reviews](https://doi.org/10.1016/j.smrv.2023.101764) | Systematic review/meta-analysis tentang tidur; interpretasikan sesuai populasi dan konteks | Open access; cek varian lisensi CC |
| HEALTH-03 | [A systematic review and meta-analysis of the acute effect of caffeine on attention (2025)](https://pubmed.ncbi.nlm.nih.gov/40335666/) | Studi terkontrol pada orang dewasa sehat. Jangan menggeneralisasikan kepada semua usia | Abstrak publik; lisensi teks lengkap belum dipastikan |
| HEALTH-04 | [Wake up and smell the coffee: caffeine supplementation and exercise performance — umbrella review](https://pubmed.ncbi.nlm.nih.gov/30926628/) | Kajian literatur tentang performa fisik; bedakan kafein murni dari kopi; tanpa saran konsumsi | Abstrak publik; cek akses/lisensi penuh |
| HEALTH-05 | [FDA — Caffeine and Health](https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much) | Efek samping, perbedaan populasi dan sensitivitas, risiko kafein | Informasi pemerintah publik; cek hak setiap aset |
| HEALTH-06 | [EFSA — Caffeine](https://www.efsa.europa.eu/en/topics/topic/caffeine) | Penilaian bukti keamanan kafein dan konteks kesehatan | Informasi resmi publik; cek ketentuan reuse |
| HEALTH-07 | [USDA FoodData Central](https://fdc.nal.usda.gov/) | Komposisi minuman berdasarkan item/sampel; bukan ukuran universal maupun rekomendasi personal | CC0 |

Gunakan sumber kesehatan untuk konten edukasi seimbang; verifikasi full text yang tersedia secara legal sebelum mengambil kesimpulan. Tidak perlu membuat fitur dosis, kalkulator konsumsi, atau promosi manfaat kafein.

## 6. Statistik, dataset, API, dan peta

### Dataset utama (prioritaskan file lokal)

| ID | Sumber langsung | Penggunaan | Lisensi / catatan |
|---|---|---|---|
| DATA-01 | [BPS — Statistik Tanaman Perkebunan Tahunan Indonesia 2025](https://www.bps.go.id/id/publication/2026/08/31/917571f773e8dde67bf24f13/statistik-tanaman-perkebunan-tahunan-indonesia-2025-kelapa-sawit-kopi-kakao-karet-teh-dan-komoditas-perkebunan-unggulan.html) | Luas area, produksi dan perdagangan | PDF; cek terms BPS dan catatan statistik |
| DATA-02 | [BPS — Produksi Tanaman Perkebunan Menurut Provinsi](https://www.bps.go.id/id/statistics-table/2/MjU2NiMy/produksi-tanaman-perkebunan-menurut-provinsi-dan-jenis-tanaman--ribu-ton-.html) | Grafik produksi provinsi | Tabel publik; periksa satuan, tahun, definisi |
| DATA-03 | [FAO — Crop production, yield, harvested area](https://data.fao.org/catalog/iso/d24a448b-3b62-4c09-8c1d-4a39bb599876) | Data global; filter komoditas Coffee, green | CSV/JSON; CC BY 4.0 default dengan [ketentuan tambahan](https://www.fao.org/contact-us/terms/db-terms-of-use/en/). Jangan gunakan untuk promosi usaha/produk/jasa |
| DATA-04 | [Our World in Data — Coffee production CSV](https://ourworldindata.org/grapher/coffee-bean-production.csv) | Alternatif unduhan data historis yang lebih praktis | CSV; cek metadata, definisi, sumber FAO, serta hak dataset asal. [Halaman grafik dan metodologi](https://ourworldindata.org/grapher/coffee-bean-production) |
| DATA-05 | [Ditjen Perkebunan — Laporan Kinerja 2025](https://ditjenbun.pertanian.go.id/template/uploads/2026/03/LAKIN-DITJENBUN-2025.pdf) | Konteks statistik dan industri Indonesia | PDF resmi; lisensi reuse belum dipastikan |
| GEO-01 | [Natural Earth — Admin 1 states/provinces](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/) | Basemap lokal untuk Origins | Public domain; [terms](https://www.naturalearthdata.com/about/terms-of-use/). Periksa kemutakhiran batas provinsi |
| GEO-02 | [geoBoundaries — Indonesia ADM1 metadata endpoint](https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM1/) | Batas administratif alternatif; ambil GeoJSON melalui metadata | Lisensi layer individual; verifikasi boundaryLicense, boundarySource, boundaryYearRepresented, gjDownloadURL; endpoint Indonesia belum diuji langsung |

### API gratis (opsional; tidak wajib bagi MVP)

| API | Dokumentasi / akses | Metode dan ketentuan |
|---|---|---|
| BPS WebAPI | [Dokumentasi](https://webapi.bps.go.id/documentation/) · [registrasi/terms](https://webapi.bps.go.id/developer/) | JSON, registrasi dan persetujuan API key, gratis sesuai terms; rate limit dinamis; caching wajar diperbolehkan; atribusi wajib, penggunaan komersial memerlukan persetujuan; verifikasi ketersediaan tabel kopi |
| FAOSTAT | [Portal FAOSTAT](https://www.fao.org/faostat/en/) · [API docs](https://www.fao.org/faostat/en/docs/redoc-static.html) | Unduh CSV/JSON atau query resmi; autentikasi sesuai endpoint; cek kuota dan ketentuan data. Prioritaskan unduh manual |
| USDA FoodData Central | [API guide](https://fdc.nal.usda.gov/api-guide/) | GET /foods/search, GET /food/{fdcId}; data.gov API key, default 1.000 request/jam/IP; CC0; gunakan data yang sesuai dengan artikel ilmiah |
| Wikidata | [Data access](https://www.wikidata.org/wiki/Help:Data_access) · [SPARQL](https://query.wikidata.org/) | Structured data CC0; baca referensi tiap pernyataan; validasi silang dengan lembaga resmi; gunakan secara wajar dan cek batas layanan |
| Europe PMC | [Developer resources](https://dev.europepmc.org/developers) · [Open-access subset](https://dev.europepmc.org/downloads/openaccess) | Pencarian metadata akademik melalui API REST; lisensi per artikel; jadikan alat riset, bukan auto-publisher |
| geoBoundaries | [API documentation](https://www.geoboundaries.org/api) | Public API tanpa API key; periksa license tiap layer dan tahun wilayah, lalu gunakan GeoJSON lokal bila sesuai |

**Hindari:** database statistik langganan ICO untuk MVP (lihat [ICO terms](https://shop.ico.org/?page_id=50)), API premium, map tiles berbayar, dan dataset GitHub/Kaggle tanpa provenance maupun lisensi yang jelas.

**Proses data:** unduh secara sah → filter field yang diperlukan → verifikasi unit, periode, metadata, dan definisi → catat versi serta lisensi → normalisasi ke file lokal → tambahkan sumber pada grafik/peta. Jangan menyamakan data nasional/provinsi dengan volume produksi suatu origin. Data peta sebaiknya disederhanakan dan dibatasi ke Indonesia agar ringan; cek batas provinsi Papua terbaru.

## 7. Sumber aset visual legal (tautan saja sebagai titik awal pencarian)

| Sumber | Kegunaan | Ketentuan resmi |
|---|---|---|
| [Wikimedia Commons — coffee plantations in Indonesia](https://commons.wikimedia.org/wiki/Category:Coffee_plantations_in_Indonesia) | Foto perkebunan Indonesia | [Reuse guidelines](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) — per file |
| [Wikimedia Commons — Coffea arabica](https://commons.wikimedia.org/wiki/Coffea_arabica) | Foto botani | Per file |
| [Unsplash](https://unsplash.com/) | Fotografi ilustratif/hero | [License](https://unsplash.com/license); pilih aset gratis, bukan Unsplash+ |
| [Pexels](https://www.pexels.com/) | Foto/video | [License](https://www.pexels.com/license/) |
| [Pixabay](https://pixabay.com/) | Foto, ilustrasi | [Content license](https://pixabay.com/service/license-summary/) |
| [Openverse](https://openverse.org/) | Mesin pencari aset berlisensi terbuka | Cek halaman aset asli dan lisensinya |
| [Biodiversity Heritage Library — Coffee (1924)](https://www.biodiversitylibrary.org/item/133344) | Ilustrasi botani historis | [Reuse guidelines](https://about.biodiversitylibrary.org/ufaqs/can-i-reuse-publish-something-i-find-in-the-bhl/); cek status per item |
| [Rijksmuseum Collection](https://www.rijksmuseum.nl/en/collection) | Arsip sejarah kopi Indonesia | Filter item public domain; hak per item |
| [Smithsonian Open Access](https://www.si.edu/openaccess) | Arsip museum dan ilustrasi ilmiah | CC0 untuk aset yang ditandai Open Access; [FAQ](https://www.si.edu/openaccess/faq) |

Simpan atribusi: judul, kreator, URL item asli, lisensi dan tautannya, perubahan jika ada, serta tanggal akses. Jangan memakai foto perkebunan negara/daerah lain sebagai dokumentasi suatu origin Indonesia tanpa label ilustrasi. Tidak ada foto individual yang otomatis disetujui hanya karena tercantum di situs tersebut.

## 8. Mapping sumber ke halaman

| Halaman / section | ID referensi utama |
|---|---|
| Home — Introduction to Coffee | SRC-KEW, SRC-NCA, BOT-01 s.d. BOT-05 |
| Home — Indonesian Coffee Heritage | SRC-DJKI, SRC-KEMENTAN, HIST-02, HIST-03 |
| Learn — Coffee Fundamentals | BOT-01 s.d. BOT-06, SRC-NCA |
| Learn — From Seed to Cup / Brewing | PROC-01 s.d. PROC-05, SRC-CQI; verifikasi sumber spesifik tambahan untuk jenis minuman |
| Learn — History & Culture | HIST-01 s.d. HIST-03, SRC-DJKI |
| Learn — Coffee & Health | HEALTH-01 s.d. HEALTH-07 |
| Origins — Directory & Detail Profiles | IDN-01 s.d. IDN-10, SRC-DJKI, SRC-KEMENTAN, SRC-ICCRI |
| Origins — Map & Production | GEO-01, GEO-02, DATA-01 s.d. DATA-05 |
| About / References | Bibliografi seluruh sumber, editorial policy, tanggal akses, lisensi, atribusi |

## 9. Standar metadata dan contoh sitasi

Untuk setiap klaim, gunakan source ID dan URL/DOI asli. Catat field:

- sourceId, title, organization/author, publicationYear, url/doi, sourceType
- accessedAt, verifiedAt, license, licenseUrl, reuseRestrictions
- supportedClaims, page/section, limitations, datasetVersion, unit (jika relevan)
- assetAuthor, assetPageUrl, assetLicense, modificationNotes (untuk gambar)

Contoh fakta yang sudah terdukung: Kopi Arabika Java Ijen-Raung berasal dari wilayah Bondowoso, Situbondo, dan Banyuwangi, Jawa Timur; DJKI mencatat tanggal pendaftaran 10 September 2013.
Sitasi: DJKI (2026), Katalog Produk Indikasi Geografis Indonesia, [halaman profil Java Ijen-Raung](https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=129). Diakses 21 Desember 2026. Reuse lisensi katalog belum terverifikasi; gunakan fakta dengan narasi sendiri.

### Status dan prioritas riset lanjutan

1. Mulai dari katalog DJKI dan Kementerian Pertanian; validasi 8 origin awal.
2. Susun artikel dasar dengan Kew, WCR, NCA, CQI, dan ICCRI.
3. Pilih satu seri statistik BPS dan satu seri global FAOSTAT; cek periode dan satuan.
4. Pilih satu dataset geospasial berlisensi jelas. Verifikasi koordinat dan batas administrasi.
5. Gunakan jurnal yang dapat dibaca secara legal untuk artikel kesehatan; tulis kesimpulan seimbang sesuai bukti.
6. Cari aset berlisensi sesuai kebutuhan, bukan sekadar mengambil gambar dari Google Images.
7. Jika data belum lengkap (seasonality, altitude, cultivar, skor flavor, koordinat, cerita petani), hilangkan sementara atau tandai belum terverifikasi.
8. Finalisasi daftar sumber dengan status VERIFIED / NEEDS_REVIEW / NOT_FOUND sebelum pengembangan website.

Rujukan lisensi umum: [Creative Commons Licenses](https://creativecommons.org/share-your-work/use-remix/cc-licenses/). CC0 dan CC BY umumnya paling fleksibel. CC BY-SA memiliki kewajiban ShareAlike; NC membatasi penggunaan komersial dan ND membatasi publikasi adaptasi, termasuk terjemahan. Ketentuan tambahan serta materi pihak ketiga tetap harus diperiksa.

