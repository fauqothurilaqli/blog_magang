# DESIGN.md

## Identity
- **Project:** Blog Magang Muhammad Fauqo Thuril Aqli
- **Author & Context:** Mahasiswa Universitas Pendidikan Ganesha (Undiksha) yang menjalani magang di **Kumtura Digital Solution** (Agustus 2026 – Desember 2026), berfokus pada pengembangan **Page Builder** dan **Template Undangan Digital**.
- **Personality:** Tenang, jujur, terstruktur, personal. Seperti jurnal dokumentasi kerja yang ditulis langsung oleh pelakunya, bukan landing page startup SaaS.
- **Voice:** Bahasa Indonesia yang lugas, langsung ke pokok cerita, menyebut nama orang, tempat, dan kegiatan nyata. Tanpa kalimat klise marketing, tanpa statistik buatan, tanpa tanda em dash (`—`).

## Palette (Solid Colors Only, No Gradients)
Diambil dari foto lanskap danau dan padang rumput di Hero beranda:
- **Canvas:** `#ffffff` (latar utama)
- **Surface:** `#f4f6f4` (permukaan kartu dan blok sekunder)
- **Border:** `#dce4dc` (garis pemisah tipis)
- **Ink Primary:** `#18221c` (teks utama)
- **Ink Muted:** `#526058` / `slate-600` (teks sekunder dan metadata)
- **Primary (Lake Blue):** `#1f4e78` (aksi utama, penanda aktif, aksen struktural)
- **Accent (Meadow Green):** `#4f772d` (aksen kedua untuk interaksi dan sorotan)
- **Deep Pine:** `#182c1f` (blok kontras gelap untuk penekanan khusus)
- **Soft Sage:** `#dce8d2` (latar sorotan ringan)

## Typography
- **Headings (`h1`–`h6`):** `Onest` (tegas, geometris, modern)
- **Body & UI:** `Instrument Sans` (bersih, mudah dibaca di teks panjang maupun kartu)
- **Rule:** Hindari label eyebrow huruf kapital berjarak lebar (`tracking-widest uppercase`) yang berulang di setiap bagian. Biarkan ukuran dan bobot judul membangun hierarki.

## Geometry & Elevation
- **Layout:** Full-width (`w-full px-6 sm:px-10 lg:px-14`), tidak menyisakan ruang kosong berlebihan di sisi layar desktop.
- **Shape System:**
  - Kartu konten, galeri, filter, dan panel informasi memakai **sudut tegas (`rounded-none`)** dengan border solid `1px`.
  - Elemen navigasi kapsul (`liquid-glass-pill`) menjadi satu-satunya elemen `rounded-full` untuk membedakan navigasi mengambang dari konten halaman.
- **Glassmorphism Cap:** Hanya digunakan pada **1 elemen** (navbar utama `liquid-glass-nav`) agar foto Hero tetap terlihat menembus di bagian atas, lalu otomatis beralih ke kaca terang buram saat berada di atas latar putih.
- **Shadow Restraint:** Sebagian besar komponen duduk rata (`flat`) dengan border tipis; bayangan hanya dipakai tipis pada elemen yang benar-benar melayang di atas foto (navbar dan kartu di atas Hero).

## Content & Component Rules
- Semua angka yang ditampilkan harus berasal dari data nyata (`allLogs.length`, `allPhotos.length`, `teamMembers.length`). Tidak ada angka persentase buatan, tanda `+` marketing, atau progress bar statis.
- Tidak ada ikon dekoratif (sparkle, bintang rating, avatar palsu, panah `↗` di setiap tombol). Ikon hanya untuk fungsi nyata (menu mobile, tombol kembali, zoom galeri).
- Setiap bagian di halaman harus punya fungsi konten yang jelas dan tidak mengulang informasi yang sudah ditampilkan di bagian lain.
