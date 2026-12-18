# Personal Portfolio Website

## 1. Deskripsi Project

Website ini merupakan personal portfolio Nugraha Abi Santana yang dibuat sebagai project Web Development. Website memperkenalkan profil, kemampuan, pengalaman, pendidikan, project, sertifikasi, dan informasi kontak dalam satu halaman.

Desain mengacu pada rancangan Figma yang tersedia di folder `design_figma`, lalu diimplementasikan menggunakan HTML5, CSS, dan Vanilla JavaScript. Website mendukung tampilan desktop, tablet, dan mobile.

## 2. Teknologi yang Digunakan

- **HTML5** — Menyusun konten website dengan elemen semantik.
- **CSS3** — Mengatur layout, warna, tipografi, tampilan responsif, hover state, dan animasi.
- **Vanilla JavaScript** — Mengelola navigasi aktif, animasi saat halaman digulir, tombol kembali ke atas, serta modal project dan sertifikasi.

## 3. Struktur Halaman

Urutan bagian pada halaman:

1. Navbar
2. Hero / Home
3. About Me
4. Skills
5. Experience & Education
6. My Projects
7. Certifications
8. Contact / Footer

## 4. Fitur Website

- Layout responsif untuk desktop, tablet, dan mobile.
- Navigasi antarbagian dengan smooth scrolling dan penanda bagian aktif.
- Animasi masuk pada hero, reveal saat scroll, dan reveal pada foto About Me.
- Tombol Back to Top yang muncul setelah pengguna menggulir halaman.
- Modal project yang dibuka melalui tombol **VIEW** pada setiap kartu. Konten deskripsi, highlights, dan tautannya diatur berdasarkan project ID di `modal.js`.
- Modal sertifikasi yang dibuka dengan memilih gambar sertifikat.
- Tombol tutup, dukungan tombol Escape, dan penutupan melalui backdrop pada modal.
- Hover effects dan dukungan `prefers-reduced-motion` untuk mengurangi gerakan.
- Tautan email dan media sosial pada bagian Contact.

## 5. Struktur Project

- `index.html` — Struktur dan konten utama halaman, termasuk data sertifikasi dan markup modal.
- `styles.css` — Styling website, termasuk layout responsif dan tampilan modal.
- `script.js` — Navigasi aktif, animasi, dan tombol Back to Top.
- `modal.js` — Perilaku modal serta data deskripsi, highlights, dan tautan untuk project.
- `img/` — Foto profil, preview project, dan gambar sertifikat.
- `design_figma/` — Referensi desain desktop dan modal dari Figma.

## 6. Cara Menjalankan Website

Website ini merupakan frontend statis dan tidak memerlukan instalasi dependency atau proses build.

**Menggunakan browser**

1. Download atau clone repository, lalu buka folder project.
2. Buka `index.html` menggunakan browser.

**Menggunakan Visual Studio Code**

1. Buka folder project di Visual Studio Code.
2. Jika extension Live Server tersedia, klik kanan `index.html`.
3. Pilih **Open with Live Server**.

Font Archivo dan Archivo Black dimuat dari Google Fonts, sehingga koneksi internet diperlukan untuk memuat font tersebut. Tanpa koneksi, browser menggunakan font fallback.

## 7. Catatan

Website tidak menggunakan backend atau database. Untuk memperbarui detail modal project, edit objek `projectDetails` di `modal.js` dan gunakan key yang sama dengan atribut `data-project` pada kartu project di `index.html`.
