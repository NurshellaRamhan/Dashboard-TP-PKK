# Product Requirements Document (PRD)
## Website Portofolio Pribadi — IT Professional

| | |
|---|---|
| **Dokumen** | PRD Website Portofolio Pribadi |
| **Versi** | 2.0 — Light Mode, Sky Blue Glassmorphism |
| **Tanggal** | 19 Agustus 2026 |
| **Status** | Draft |

---

## 1. Latar Belakang & Tujuan

### 1.1 Latar Belakang
Sebagai profesional di bidang IT, dibutuhkan sebuah website portofolio pribadi yang dapat menampilkan identitas profesional, proyek yang pernah dikerjakan, keahlian teknis, serta menjadi kanal kontak bagi calon klien, rekruter, atau kolaborator.

### 1.2 Tujuan Produk
- Menampilkan identitas dan personal branding secara profesional.
- Menampilkan portofolio proyek/karya secara visual dan interaktif.
- Menampilkan daftar skill teknis dan sertifikasi yang dimiliki.
- Menyediakan kanal kontak yang mudah diakses.
- Memberikan kesan **cerah, bersih, ringan, dan premium** melalui desain **light mode glassmorphism** bernuansa biru muda ala iOS/visionOS.

### 1.3 Target Pengguna
| Persona | Kebutuhan |
|---|---|
| Rekruter / HR | Melihat cepat skill, pengalaman, dan proyek relevan |
| Klien freelance | Menilai kualitas kerja lewat showcase proyek |
| Sesama developer/kolaborator | Melihat detail teknis proyek & cara menghubungi |
| Pengunjung umum | Mengenal profil dan mencari kontak/socmed |

---

## 2. Ruang Lingkup (Scope)

### 2.1 Termasuk dalam Scope
- Website statis (frontend only), tanpa CMS backend kompleks.
- Single-page application (SPA) dengan navigasi scroll/anchor antar section.
- Responsive design (desktop, tablet, mobile).
- **Light mode sebagai satu-satunya tema** (tidak ada dark mode di v2 — fokus penuh ke tampilan terang biru muda).

### 2.2 Di Luar Scope
- Sistem login/dashboard admin untuk update konten (dikelola manual via kode).
- E-commerce / pembayaran.
- Blog dengan sistem komentar kompleks (bisa jadi fase 2 jika dibutuhkan).

---

## 3. Struktur Konten (Sitemap / Section)

Website berbentuk **single page** dengan section berikut (urutan scroll):

1. **Hero / Landing**
   - Nama, headline/tagline profesional (contoh: *"IT Professional | Software Developer"*)
   - Foto profil dalam bingkai glass bulat/rounded dengan highlight cahaya lembut
   - CTA button: "Lihat Proyek" & "Hubungi Saya" (glass pill button)
   - Background: gradient langit biru muda-putih dengan **blob/orb blur mengambang** (aurora effect versi terang)

2. **About Me**
   - Deskripsi singkat diri & value proposition di dalam glass card besar
   - Statistik ringkas (opsional): jumlah proyek, tahun pengalaman, teknologi dikuasai — masing-masing dalam mini glass card
   - Link download CV (PDF)

3. **Skills**
   - Kategori skill: Frontend, Backend, Database, Tools/DevOps, Soft Skill
   - Glass card kecil per skill dengan icon outline + badge level
   - Sertifikasi (jika ada) dengan badge/logo penerbit dalam glass chip

4. **Projects / Portfolio**
   - Grid glass card proyek dengan hover **lift + glow biru muda**
   - Tiap kartu: thumbnail, judul, tech stack (tag pill kecil), deskripsi singkat
   - Klik kartu → modal glass popup: deskripsi lengkap, tautan demo, tautan repo (GitHub), screenshot tambahan

5. **Experience / Timeline** (opsional)
   - Vertical timeline dengan node bulat glass bercahaya dan glass card per item

6. **Contact**
   - Form kontak dalam **glass panel** (nama, email, pesan) → terkirim via email service (EmailJS/Formspree)
   - Input field bergaya glass (transparan, border tipis, focus glow biru muda)
   - Link sosial media & profesional (LinkedIn, GitHub, Instagram, Email) sebagai glass icon button bulat

7. **Footer**
   - Copyright, quick links, tombol scroll-to-top floating berbentuk glass bulat

---

## 4. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F-01 | Navigasi antar section via navbar sticky dengan efek glass blur saat scroll | Must Have |
| F-02 | Navbar otomatis highlight section aktif saat di-scroll | Should Have |
| F-03 | Animasi fade-in/slide-in saat elemen masuk viewport (scroll reveal), menggunakan **GSAP + ScrollTrigger** | Must Have |
| F-03a | Ambient motion pada background orb/blob (looping, non-intrusive) | Should Have |
| F-03b | Stagger animation pada grid Skills & Projects saat pertama tampil | Should Have |
| F-03c | Progressive line-draw pada timeline Experience mengikuti scroll | Nice to Have |
| F-04 | Filter proyek berdasarkan kategori/tech stack | Should Have |
| F-05 | Modal/detail popup proyek dengan efek glass overlay di atas background blur | Must Have |
| F-06 | Form kontak dengan validasi input & notifikasi sukses/gagal (toast glass) | Must Have |
| F-07 | Efek hover "spotlight" (cahaya lembut mengikuti kursor) pada card glass | Nice to Have |
| F-08 | Tombol scroll-to-top floating dengan style glass bulat | Nice to Have |
| F-09 | Responsive di semua breakpoint (mobile-first) | Must Have |
| F-10 | Loading page/preloader ringan bernuansa biru muda | Nice to Have |
| F-11 | SEO dasar (meta title, description, Open Graph untuk share link) | Should Have |

---

## 5. Kebutuhan Non-Fungsional

| Aspek | Ketentuan |
|---|---|
| **Performa** | Waktu load awal < 3 detik pada koneksi 4G; optimasi gambar (WebP); batasi jumlah blur besar demi performa render |
| **Kompatibilitas Browser** | Chrome, Edge, Firefox, Safari versi terbaru (2 versi terakhir); fallback solid color untuk browser yang belum support `backdrop-filter` |
| **Aksesibilitas** | Kontras teks di atas glass **wajib diuji** (glass di atas background terang rawan kontras rendah); gunakan teks gelap pekat + sedikit shadow tipis bila perlu |
| **Keamanan** | Form kontak tervalidasi di sisi client; tidak menyimpan data sensitif di frontend |
| **Maintainability** | Struktur kode modular (HTML/CSS/JS terpisah per komponen/section); semua warna via CSS variables |
| **Hosting** | Statis, dapat di-deploy ke Netlify/Vercel/GitHub Pages |

---

## 6. Konsep Desain (UI/UX) — Light Mode Sky Blue Glassmorphism

### 6.1 Prinsip Desain
Mengusung estetika **"Liquid Glass" versi terang** — kesan ringan, lapang, dan lembut seperti awan/langit cerah, terinspirasi dari iOS Control Center versi light mode dan visionOS glass panel:

- **Frosted glass effect** kuat: `backdrop-filter: blur(20–30px)` pada card, navbar, dan modal.
- **Permukaan glass semi-transparan putih**: `background: rgba(255,255,255,0.45–0.6)` agar elemen di baliknya (gradient biru) tetap terlihat samar.
- **Border tipis terang**: `border: 1px solid rgba(255,255,255,0.6)` untuk memberi efek "tepi kaca" yang menangkap cahaya.
- **Rounded corners besar** (20–28px) di semua card, button, dan input.
- **Shadow sangat lembut** dan menyebar (`box-shadow` besar dengan opacity rendah), bukan shadow tajam — kesan elemen "mengambang".
- **Gradient background dinamis**: kombinasi biru langit, putih, dan sedikit lavender/pink pastel dalam bentuk *mesh gradient* atau *orb blur* yang bergerak halus (animasi lambat, opsional).
- **Micro-interaction**: hover scale ringan, transisi halus 250–400ms, efek glow biru muda saat hover pada tombol/card.

### 6.2 Palet Warna

| Elemen | Warna / Deskripsi |
|---|---|
| Background utama | Gradient `#EAF4FF → #F7FBFF → #E3F0FF` (biru langit ke putih) |
| Aksen orb/blob | Biru muda `#8EC5FC`, biru lebih pekat `#4FA8FF`, sedikit lavender `#D8B4FE` untuk variasi |
| Glass surface | Putih transparan `rgba(255,255,255,0.5)` + blur 24px |
| Border glass | `rgba(255,255,255,0.7)` (tepi atas) & `rgba(180,210,255,0.3)` (tepi bawah, sedikit warna biru) |
| CTA / Aksen utama | Biru cerah `#3B82F6` atau `#0A84FF` (khas iOS blue) |
| Teks utama | Navy gelap `#1E293B` (bukan hitam pekat, agar tetap lembut) |
| Teks sekunder | Abu kebiruan `#64748B` |
| Shadow | `rgba(59,130,246,0.15)` — shadow bernuansa biru, bukan abu-abu netral |

### 6.3 Tipografi
- Font modern clean, mirip **SF Pro**: gunakan *Inter*, *Plus Jakarta Sans*, atau *Poppins*.
- Heading: bold, warna navy gelap, ukuran besar untuk kesan premium.
- Body text: regular/light weight, warna abu kebiruan agar tidak terlalu kontras tajam dengan background terang.

### 6.4 Komponen Kunci
- **Navbar**: floating pill/rounded, glass blur kuat, sedikit shadow biru lembut saat discroll.
- **Card proyek/skill**: glass panel putih transparan dengan hover lift + border glow biru muda.
- **Button**: 
  - *Primary*: solid biru cerah (`#0A84FF`) dengan sedikit efek glass di atasnya, teks putih.
  - *Secondary*: glass transparan dengan border biru muda, teks navy.
- **Modal**: glass overlay terang di atas background yang di-blur, muncul dengan animasi scale+fade lembut.
- **Input form**: glass transparan dengan border tipis, saat fokus border berubah biru cerah + sedikit glow.
- **Icon**: gaya outline minimalis (mirip SF Symbols) berwarna navy/biru, konsisten di seluruh section.

### 6.5 Referensi Visual
Terinspirasi dari: iOS Control Center (light mode), macOS Sonoma light glass panel, visionOS UI terang, serta tren "Liquid Glass" / "Aurora UI" versi pastel yang populer di kalangan desainer 2025–2026.

### 6.6 Catatan Penting Aksesibilitas
Karena glass di atas background terang **rawan bikin teks susah dibaca**, pastikan:
- Teks penting selalu warna gelap pekat (`#1E293B` ke atas), jangan pernah teks putih di atas glass terang.
- Opacity glass jangan terlalu tinggi (>70%) agar tidak jadi solid putih biasa, tapi jangan terlalu rendah (<30%) agar teks tetap terbaca jelas.
- Uji kontras dengan tool seperti WebAIM Contrast Checker sebelum finalisasi warna.

---

## 7. User Flow Utama

```
Landing Page (Light Sky Blue Glass)
   │
   ├── Klik "Lihat Proyek" → Scroll ke Section Projects
   │        └── Klik Kartu Proyek → Modal Glass Detail Proyek
   │                 └── Klik "Live Demo" / "GitHub" → Buka tab baru
   │
   ├── Klik "Hubungi Saya" → Scroll ke Section Contact
   │        └── Isi Form Glass → Submit → Toast Notifikasi Sukses
   │
   └── Klik Menu Navbar (About/Skills/Experience) → Scroll ke Section terkait
```

---

## 8. Rencana Teknis (High-Level)

| Komponen | Rekomendasi |
|---|---|
| Struktur | HTML5 semantic + CSS3 custom (agar bebas mengatur `backdrop-filter` dan gradient sesuai kebutuhan) |
| Interaktivitas | Vanilla JavaScript |
| **Animasi / Motion** | **GSAP (GreenSock Animation Platform)** + plugin **ScrollTrigger** untuk animasi berbasis scroll |
| Icon | Phosphor Icons (outline style) — senada estetika iOS |
| Font | Google Fonts (*Inter* / *Plus Jakarta Sans*) |
| Form kontak | Formspree / EmailJS |
| Hosting | Netlify / Vercel / GitHub Pages |
| Variabel warna | Semua warna didefinisikan via CSS custom properties (`:root`) agar mudah disesuaikan tanpa ubah banyak file |

### 8.1 Rencana Animasi Motion (GSAP)

Library **GSAP** (via CDN, gratis termasuk plugin ScrollTrigger) dipakai untuk memberi kesan "hidup" dan premium pada tema glass, dengan animasi yang halus dan performant (memakai GPU-accelerated transform, bukan animasi berat di CSS biasa).

| Elemen | Jenis Animasi | Detail |
|---|---|---|
| **Hero section** | Entrance animation (on load) | Foto profil scale+fade in, nama & tagline slide-up bertahap (stagger), tombol CTA muncul terakhir dengan sedikit bounce/elastic ease |
| **Background orb/blob** | Looping ambient motion | Orb biru muda bergerak melayang pelan (translate + scale) tanpa henti, memakai `gsap.to()` dengan `repeat: -1, yoyo: true` |
| **Navbar** | Scroll-based transform | Navbar menyusut sedikit (height/padding) dan blur makin kuat saat discroll ke bawah, via `ScrollTrigger` |
| **Section reveal** | Scroll-triggered fade/slide-in | Setiap section (About, Skills, Projects, dst) muncul dengan fade+translateY saat masuk viewport, dipicu `ScrollTrigger` per section |
| **Skill/Project cards** | Stagger entrance | Kartu-kartu muncul satu-per-satu dengan jeda singkat (`stagger: 0.1`) saat section masuk layar, bukan muncul serentak |
| **Card hover** | Micro-interaction | Scale up ringan + peningkatan intensitas glow/shadow saat hover, dianimasikan dengan `gsap.to()` on `mouseenter`/`mouseleave` |
| **Modal proyek** | Open/close transition | Modal muncul dengan scale dari 0.9→1 + fade, background dim/blur transisi bersamaan; close dengan animasi terbalik |
| **Timeline experience** | Progressive line draw | Garis vertikal timeline "tergambar" dari atas ke bawah mengikuti scroll (`ScrollTrigger` dengan `scrub`), node muncul menyusul |
| **Contact form** | Input focus feedback | Border/glow field beranimasi halus saat fokus; tombol submit ada micro-bounce saat berhasil terkirim |
| **Scroll-to-top button** | Fade + scale in/out | Muncul dengan fade+scale saat user scroll melewati threshold tertentu, hilang dengan cara sama saat kembali ke atas |

**Catatan performa:** karena kombinasi `backdrop-filter` (blur glass) + banyak animasi GSAP bisa berat di device rendah, terapkan:
- Batasi jumlah elemen yang di-blur bersamaan dalam satu viewport.
- Gunakan `will-change: transform` secukupnya (jangan berlebihan) pada elemen yang sering dianimasikan.
- Pertimbangkan `prefers-reduced-motion` media query — matikan/kurangi animasi bagi pengguna yang mengaktifkan setting aksesibilitas ini di device mereka.

---

## 9. Metrik Keberhasilan (Success Metrics)

- Website tampil sempurna di 3 device utama (desktop, tablet, mobile).
- Waktu loading halaman utama < 3 detik meski dengan banyak elemen blur.
- Kontras teks di atas glass memenuhi standar keterbacaan (minimal AA WCAG).
- Form kontak berhasil mengirim pesan dan pengunjung menerima konfirmasi visual.
- Kesan "ringan dan cerah" tersampaikan — tidak ada elemen yang terasa berat/gelap.

---

## 10. Roadmap Pengembangan (Opsional — Fase Lanjutan)

| Fase | Fitur |
|---|---|
| Fase 1 (MVP) | Semua section utama, tema light sky blue glass lengkap, form kontak fungsional |
| Fase 2 | Blog/artikel teknis, filter proyek lanjutan, multi-bahasa (ID/EN) |
| Fase 3 | CMS headless agar konten (proyek/skill) bisa diedit tanpa ubah kode |
| Fase 4 | Opsi tambahan dark mode (toggle), analytics pengunjung |

---

## 11. Lampiran — Referensi Section Wireframe (Deskriptif)

```
┌─────────────────────────────────────┐
│ [Glass Navbar biru muda blur]        │
├─────────────────────────────────────┤
│                                       │
│   HERO: Foto glass frame + Nama      │
│   Background gradient langit biru    │
│   [Lihat Proyek] [Hubungi Saya]      │
│                                       │
├─────────────────────────────────────┤
│   ABOUT: Glass card besar            │
├─────────────────────────────────────┤
│   SKILLS: Grid mini glass card       │
├─────────────────────────────────────┤
│   PROJECTS: Grid glass card proyek   │
├─────────────────────────────────────┤
│   EXPERIENCE: Timeline glass node    │
├─────────────────────────────────────┤
│   CONTACT: Glass form panel          │
├─────────────────────────────────────┤
│   FOOTER: Copyright + scroll-top     │
└─────────────────────────────────────┘
```

---

*Dokumen v2.0 ini menggantikan versi sebelumnya, dengan perubahan utama pada arah visual: dari dark navy menjadi **light mode biru muda dengan efek glass yang lebih kental dan cerah**.*