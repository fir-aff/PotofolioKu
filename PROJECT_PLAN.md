# 🏗️ Master Plan Portfolio (Headless CMS)

## 1. Arsitektur & Tech Stack
- **Frontend (User View):** Next.js (App Router), Tailwind CSS, Framer Motion
- **Backend (API) & Admin Panel:** Laravel, Filament PHP
- **Database:** MySQL

---

## 2. Struktur Database (Entity Relationship)

Sistem akan memiliki beberapa tabel utama yang bisa dikelola (CRUD) melalui Filament Admin Panel:

### A. Tabel `projects` (Karya & Proyek)
Menyimpan data proyek seperti INAPROC+, Sistem Agregator Travel, hingga desain UI/UX.
- `id` (Primary Key)
- `title` (String) - *Contoh: Aplikasi Web INAPROC+*
- `slug` (String) - *URL friendly, contoh: aplikasi-web-inaproc-plus*
- `category` (String) - *Web Dev, UI/UX, Security, dll.*
- `short_description` (Text)
- `content` (LongText) - *Penjelasan detail (metode STAR)*
- `image_url` (String/Lokal path) - *Thumbnail proyek*
- `github_url` (String, Nullable)
- `live_url` (String, Nullable)
- `is_featured` (Boolean) - *Tampil di halaman depan*

### B. Tabel `experiences` (Pengalaman Kerja & Organisasi)
Menyimpan riwayat asisten praktikum, organisasi, dan magang.
- `id` (Primary Key)
- `title_role` (String) - *Contoh: Asisten Laboratorium Keamanan Sistem Informasi*
- `company_organization` (String)
- `start_date` (Date)
- `end_date` (Date, Nullable) - *Kosong jika 'Sekarang'*
- `description` (Text) - *Poin-poin tanggung jawab*
- `type` (Enum: Pekerjaan, Organisasi, Asisten Lab)

### C. Tabel `skills` (Keahlian)
- `id` (Primary Key)
- `name` (String) - *Contoh: Laravel, MikroTik, Figma*
- `category` (Enum: Hard Skill, Soft Skill, Tools)
- `icon_svg` (Text, Nullable) - *Kode SVG opsional untuk render ikon langsung di Next.js*
- `icon_file` (String, Nullable) - *File ikon (SVG, PNG, JPG, WEBP, GIF, ICO) di storage via upload atau drag & drop*

### D. Tabel `achievements` (Penghargaan & Sertifikasi)
- `id` (Primary Key)
- `title` (String)
- `issuer` (String) - *Penyelenggara, misal: Telkom University*
- `date_received` (Date)
- `certificate_file` (String, Nullable) - *File sertifikat (gambar/PDF) di storage*
- `credential_url` (String, Nullable) - *Tautan verifikasi atau bukti eksternal*

### E. Tabel `messages` (Pesan Masuk)
Menyimpan pesan dari form kontak portofolio.
- `id` (Primary Key)
- `name` (String)
- `email` (String)
- `message` (Text)
- `is_read` (Boolean) - *Default: false*

### F. Tabel `profile_settings` (Profil & Pengaturan Situs)
Menyimpan data profil utama portofolio yang dikelola melalui Filament Admin Panel.
- `id` (Primary Key)
- `full_name` (String)
- `brand_name` (String, Nullable) - *Nama brand di Navbar & Footer*
- `role_title` (String) - *Jabatan/peran utama, misal: Senior Fullstack Developer*
- `hero_headline` (String)
- `hero_description` (Text)
- `is_open_to_work` (Boolean) - *Default: true*
- `open_to_work_text` (String) - *Default: "Open to Work"*
- `specializations` (JSON/Array, Nullable) - *Daftar bidang spesialisasi*
- `avatar_url` (String, Nullable) - *Foto profil portrait (PNG/WebP transparan, disk `public/profile`, rekomendasi 3:4 atau 4:5)*
- `cv_url` (String, Nullable) - *File CV format `.pdf` (disk `public/cv`)*
- `github_url` (String, Nullable)
- `linkedin_url` (String, Nullable)
- `email` (String, Nullable)

---

## 3. Desain API (Laravel Endpoints)

Next.js akan melakukan *fetch* data ke alamat ini. Pastikan *output* berupa format JSON.

- `GET /api/profile` -> Mengembalikan data profil utama dan pengaturan situs (`profile_settings`).
- `GET /api/projects` -> Menampilkan semua proyek (bisa difilter berdasarkan kategori).
- `GET /api/project-categories` -> Menampilkan daftar kategori proyek.
- `GET /api/projects/{slug}` -> Menampilkan detail satu proyek secara spesifik.
- `GET /api/experiences` -> Menampilkan riwayat pengalaman, diurutkan dari yang terbaru.
- `GET /api/skills` -> Menampilkan daftar keahlian.
- `GET /api/achievements` -> Menampilkan daftar penghargaan.
- `POST /api/messages` -> Endpoint untuk menerima pengiriman *form* kontak dari Next.js.

---

## 4. Struktur Halaman Frontend (Next.js Routing)

- `/` -> **Single-Page Portfolio (Tema Bento Modern + Framer Motion):**
  - `#home` -> **Hero Bento Grid:** Kartu Intro Utama (`role_title`, `full_name`, `hero_headline`, `hero_description`, CTA **Lihat Proyek**, **Unduh CV** dari `cv_url`, dan **Diskusi Proyek**), **Kartu Foto Profil Khusus** (`avatar_url` *bottom-aligned* dengan *radial gradient glow* dan badge `is_open_to_work`), kartu **Fokus & Spesialisasi**, kartu **Jejaring & Kontak Cepat**, serta kartu **Ringkasan Portofolio**.
  - `#skills` -> **Keahlian & Perangkat:** Data dari `GET /api/skills` (`icon_file` & `icon_svg`) dengan filter kategori interaktif (`layoutId`).
  - `#projects` -> **Katalog Karya & Proyek:** Data dari `GET /api/projects` & `GET /api/project-categories` dengan filter kategori (`Semua`, `Web Development`, `Cybersecurity`, `UI/UX Design`, `Networking`), badge `Featured`, thumbnail zoom, serta tautan ke detail, GitHub, dan Live URL.
  - `#experience` -> **Pengalaman & Sertifikasi:** Timeline vertikal untuk `GET /api/experiences` dan grid kartu untuk `GET /api/achievements` (sertifikat & kredensial).
  - `#contact` -> **Formulir Kontak:** Mengirim pesan ke `POST /api/messages` dengan validasi, loading state, dan notifikasi sukses/gagal.
- `/projects/[slug]` -> **Detail Proyek:** Halaman dinamis bertema Bento Modern untuk membahas satu proyek secara mendalam, dengan tombol kembali ke `/#projects`.

### Navigasi & Animasi Interaktif
- **Dynamic Island Navbar:** Saat di posisi atas tampil penuh selebar layar; saat di-scroll (`scrollY > 48`) beranimasi mengambang menjadi kapsul Dynamic Island di tengah atas dengan *scroll-spy* (`IntersectionObserver`) dan sliding active pill (`layoutId`), serta tetap berfungsi baik dari `/projects/[slug]`.
- **Scroll Progress & GPU Motion:** Dilengkapi `ScrollProgressBar` di bagian atas layar, *staggered entrance* pada Hero Bento, `whileInView` reveal, serta efek *spotlight* hover berbasis koordinat kursor.

### Performa & Loading State
- **Caching & Revalidasi (ISR):** Pemanggilan `fetch` API pada rute `/`, `/about`, `/projects`, dan `/projects/[slug]` menggunakan `next: { revalidate: 60 }` agar perpindahan halaman lebih cepat tanpa menembak API ulang di setiap klik.
- **Skeleton Loading (`loading.tsx`):** Setiap rute utama (`/`, `/about`, `/projects`, `/projects/[slug]`) dilengkapi komponen `loading.tsx` berbasis Tailwind CSS (termasuk dukungan *dark mode*) sebagai indikator transisi halaman.

---

## 5. Manajemen Admin (Filament Admin Panel)

- **Profil Akun Admin (`/admin/profile`):** Admin dapat memperbarui **nama**, **email**, dan **password** langsung dari Filament Admin Panel melalui halaman profil kustom (`App\Filament\Pages\Auth\EditProfile`).
- **Validasi Keamanan & Notifikasi:** Dilengkapi verifikasi **Password Saat Ini** (`current_password`, wajib saat mengubah email atau password), **Konfirmasi Password Baru**, serta notifikasi sukses setelah perubahan disimpan.
- **Profile & Site Settings (`ProfileSettingResource`):** Admin dapat mengelola profil publik portofolio (nama, brand, role, headline/deskripsi hero, status *Open to Work*, spesialisasi, upload foto profil ke `public/profile`, upload CV `.pdf` ke `public/cv`, serta tautan GitHub, LinkedIn, dan Email) yang langsung mengarah ke edit record utama.