# PRD & Workflow — Website Statis PKK Kelurahan Selili

---

## 1. Ringkasan Proyek

| Item | Keterangan |
|---|---|
| Nama Proyek | Website Profil PKK Kelurahan Selili |
| Jenis Website | Statis (HTML/CSS/JS), tanpa database, tanpa backend |
| Tujuan | Media informasi & profil digital organisasi PKK Kelurahan Selili |
| Target Pengguna | Warga kelurahan, kader PKK, pemerintah kelurahan/kecamatan, masyarakat umum |
| Platform Pengembangan | Antigravity (AI coding agent) |
| Hosting Target | Static hosting (Netlify/Vercel/GitHub Pages/hosting kelurahan) |

---

## 2. Latar Belakang & Tujuan

PKK (Pemberdayaan dan Kesejahteraan Keluarga) Kelurahan Selili membutuhkan media digital untuk:
1. Memperkenalkan profil, visi-misi, dan struktur organisasi PKK kepada masyarakat.
2. Mendokumentasikan dan mempublikasikan kegiatan/program kerja 10 Pokok PKK.
3. Menjadi sarana transparansi dan branding organisasi di tingkat kelurahan.
4. Memudahkan warga mengakses informasi tanpa perlu bertanya langsung.

Karena kebutuhan hanya menampilkan informasi (bukan transaksi/manajemen data dinamis), website dibuat **statis sepenuhnya** — tanpa database, tanpa CMS, tanpa backend server. Update konten dilakukan langsung lewat kode (HTML) atau file data statis (JSON/Markdown yang dibaca oleh JS saat build).

---

## 3. Goals & Non-Goals

### Goals
- Website ringan, cepat, mudah di-hosting gratis (static hosting).
- Mudah diedit ulang oleh admin non-teknis (struktur konten rapi & terdokumentasi).
- Tampilan mencerminkan identitas PKK (warna khas: hijau emerald & hijau, atau menyesuaikan seragam PKK).
- Responsif (mobile-first, karena mayoritas warga akan akses lewat HP).
- SEO dasar agar mudah ditemukan di pencarian lokal.

### Non-Goals
- Tidak ada sistem login/admin panel.
- Tidak ada database (MySQL/Firebase/dst).
- Tidak ada form yang menyimpan data ke server (form kontak cukup pakai mailto/WhatsApp link atau layanan pihak ketiga seperti Formspree jika dibutuhkan).
- Tidak ada fitur komentar/interaksi real-time.

---

## 4. Struktur Halaman (Sitemap)

```
/
├── index.html                → Beranda
├── profil.html                → Profil & Sejarah PKK Selili
├── visi-misi.html             → Visi, Misi, dan Tujuan
├── struktur-organisasi.html   → Struktur Kepengurusan
├── program-kerja.html         → 10 Program Pokok PKK (Pokja I–IV)
├── kegiatan.html              → Galeri Kegiatan / Berita Terbaru
├── kegiatan-detail.html       → Template detail 1 kegiatan
├── galeri.html                → Galeri Foto
├── kontak.html                → Kontak & Lokasi Sekretariat
└── assets/
    ├── css/
    ├── js/
    ├── img/
    └── data/                  → file JSON statis (data kegiatan, pengurus, dll)
```

---

## 5. Detail Konten per Halaman

### 5.1 Beranda (index.html)
- Hero banner (foto kegiatan/logo PKK + tagline)
- Sambutan singkat Ketua PKK Kelurahan
- Ringkasan 4 Pokja & 10 Program Pokok (ikon + link)
- Kegiatan terbaru (3–4 kartu, link ke halaman kegiatan)
- Statistik singkat (jumlah kader, jumlah RT/RW terlibat, dll — opsional)
- Call to action ke Kontak/Sosial media

### 5.2 Profil
- Sejarah singkat PKK Kelurahan Selili
- Logo & filosofi lambang PKK
- Lokasi & wilayah kerja (kelurahan, kecamatan, kota)

### 5.3 Visi & Misi
- Visi organisasi
- Misi (poin-poin)
- Tujuan & sasaran program

### 5.4 Struktur Organisasi
- Bagan struktur (Ketua, Wakil, Sekretaris, Bendahara, Ketua Pokja I–IV)
- Foto & nama pengurus (opsional, data dari file JSON statis)

### 5.5 Program Kerja (10 Program Pokok PKK)
Dikelompokkan per Pokja:
- **Pokja I**: Penghayatan & Pengamalan Pancasila, Gotong Royong
- **Pokja II**: Pendidikan & Keterampilan, Pengembangan Kehidupan Berkoperasi
- **Pokja III**: Pangan, Sandang, Perumahan & Tata Laksana Rumah Tangga
- **Pokja IV**: Kesehatan, Kelestarian Lingkungan Hidup, Perencanaan Sehat

### 5.6 Kegiatan / Berita
- List kegiatan (kartu: foto, judul, tanggal, ringkasan)
- Halaman detail per kegiatan
- Data kegiatan disimpan di `assets/data/kegiatan.json` agar mudah ditambah tanpa edit HTML

### 5.7 Galeri Foto
- Grid foto kegiatan (lightbox saat diklik)

### 5.8 Kontak
- Alamat sekretariat PKK Kelurahan Selili
- Nomor WhatsApp/telepon
- Embed Google Maps
- Link media sosial (Instagram/Facebook jika ada)

---

## 6. Rekomendasi Tech Stack

| Layer | Pilihan |
|---|---|
| Struktur | HTML5 semantik |
| Styling | Tailwind CSS (CDN atau build) atau CSS custom |
| Interaktivitas | Vanilla JavaScript (tanpa framework berat) |
| Data konten dinamis (kegiatan, pengurus) | File JSON statis di `assets/data/`, di-fetch via JS saat halaman dimuat |
| Ikon | Lucide/Font Awesome via CDN |
| Font | Google Fonts (misal: Poppins/Inter) |
| Hosting | Netlify / Vercel / GitHub Pages |

> Alasan pakai JSON statis untuk data kegiatan/pengurus: memudahkan update konten tanpa perlu edit banyak file HTML, tapi tetap 100% statis (tidak butuh server/database).

---

## 7. Non-Functional Requirements

- **Performa**: Load time < 3 detik di koneksi 4G biasa, gambar dikompresi & lazy-load.
- **Responsif**: Mobile-first, breakpoint minimal untuk HP, tablet, desktop.
- **Aksesibilitas**: Kontras warna cukup, alt text di semua gambar.
- **SEO dasar**: Meta title/description tiap halaman, struktur heading rapi, sitemap.xml sederhana.
- **Kompatibilitas**: Berfungsi baik di Chrome, Safari, dan browser HP umum.
- **Maintainability**: Struktur folder & penamaan file konsisten, komentar kode secukupnya.

---

## 8. Identitas Visual (Branding)

- Warna utama: hijau emerald khas PKK + hijau (opsional sesuai preferensi kelurahan) + putih sebagai netral.
- Logo PKK ditempatkan di header/navbar.
- Gaya visual: hangat, ramah keluarga, komunitas — bukan korporat.
- Gunakan foto-foto kegiatan asli (placeholder dulu jika belum ada foto).

---

## 9. Workflow Pengembangan

### Tahap 1 — Persiapan (Discovery)
1. Kumpulkan bahan: logo PKK, data pengurus, foto kegiatan, alamat sekretariat, kontak.
2. Tentukan warna & gaya visual final.
3. Susun daftar kegiatan yang ingin ditampilkan pertama kali (minimal 3–5).

### Tahap 2 — Desain & Struktur
1. Tentukan sitemap final (bisa pakai sitemap di atas atau disederhanakan).
2. Siapkan wireframe sederhana tiap halaman (boleh manual/sketsa).
3. Susun struktur folder project.

### Tahap 3 — Development (via Antigravity)
1. Jalankan prompt master (lihat Bagian 10) di Antigravity untuk generate struktur project awal.
2. Iterasi per halaman: minta Antigravity membangun tiap halaman satu per satu sesuai spesifikasi di Bagian 5.
3. Masukkan data JSON untuk kegiatan & pengurus.
4. Pasang gambar/logo asli menggantikan placeholder.

### Tahap 4 — Testing
1. Cek tampilan di berbagai ukuran layar (HP, tablet, desktop).
2. Cek semua link internal berfungsi.
3. Cek kecepatan loading & kompresi gambar.
4. Review isi konten bersama pengurus PKK (typo, keakuratan data).

### Tahap 5 — Deployment
1. Push kode ke GitHub.
2. Deploy ke Netlify/Vercel/GitHub Pages (gratis, cocok untuk static site).
3. (Opsional) Hubungkan domain kustom jika kelurahan punya domain sendiri.

### Tahap 6 — Maintenance
1. Update `assets/data/kegiatan.json` tiap ada kegiatan baru.
2. Update foto galeri secara berkala.
3. Review konten setiap pergantian periode kepengurusan.

---

