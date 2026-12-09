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
- `title_en` (String, Nullable) - *Judul versi Bahasa Inggris (opsional)*
- `slug` (String) - *URL friendly, contoh: aplikasi-web-inaproc-plus*
- `category` (String) - *Web Dev, UI/UX, Security, dll.*
- `short_description` (Text)
- `short_description_en` (Text, Nullable) - *Deskripsi singkat versi Bahasa Inggris (opsional)*
- `content` (LongText) - *Penjelasan detail (metode STAR)*
- `content_en` (LongText, Nullable) - *Konten detail versi Bahasa Inggris (opsional)*
- `image_url` (String/Lokal path) - *Thumbnail proyek*
- `github_url` (String, Nullable)
- `live_url` (String, Nullable)
- `is_featured` (Boolean) - *Tampil di halaman depan*

### B. Tabel `experiences` (Pengalaman Kerja & Organisasi)
Menyimpan riwayat asisten praktikum, organisasi, dan magang.
- `id` (Primary Key)
- `title_role` (String) - *Contoh: Asisten Laboratorium Keamanan Sistem Informasi*
- `title_role_en` (String, Nullable) - *Role/jabatan versi Bahasa Inggris (opsional)*
- `company_organization` (String)
- `start_date` (Date)
- `end_date` (Date, Nullable) - *Kosong jika 'Sekarang'*
- `description` (Text) - *Poin-poin tanggung jawab*
- `description_en` (Text, Nullable) - *Deskripsi versi Bahasa Inggris (opsional)*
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
- `title_en` (String, Nullable) - *Judul versi Bahasa Inggris (opsional)*
- `issuer` (String) - *Penyelenggara, misal: Telkom University*
- `issuer_en` (String, Nullable) - *Penerbit/penyelenggara versi Bahasa Inggris (opsional)*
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
- `role_title_en` (String, Nullable) - *Jabatan/peran versi Bahasa Inggris (opsional)*
- `hero_headline` (String)
- `hero_headline_en` (String, Nullable) - *Headline hero versi Bahasa Inggris (opsional)*
- `hero_description` (Text)
- `hero_description_en` (Text, Nullable) - *Deskripsi hero versi Bahasa Inggris (opsional)*
- `is_open_to_work` (Boolean) - *Default: true*
- `open_to_work_text` (String) - *Default: "Open to Work"*
- `open_to_work_text_en` (String, Nullable) - *Teks badge status versi Bahasa Inggris (opsional)*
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

- `/` -> **Full Bento Grid Layout (Tema Bento Modern + Framer Motion):**
  Seluruh konten utama disusun ringkas dan padat dalam satu kesatuan grid responsif (`grid-cols-1 md:grid-cols-6 lg:grid-cols-12`, `gap-4 sm:gap-5`):
  - **Kartu Intro Utama** (`lg:col-span-8`): Menampilkan `role_title`, `full_name`, `hero_headline`, `hero_description`, serta CTA **Lihat Proyek** (`/projects`) dan **Unduh CV** (`cv_url` dari `/api/profile`).
  - **Kartu Foto Profil Khusus** (`lg:col-span-4`): Foto portrait transparan (`avatar_url` dengan `object-contain object-bottom`), *radial gradient glow* halus di belakang foto, badge status `is_open_to_work`, dan fallback inisial.
  - **Kartu Jejaring, Spesialisasi & Statistik** (`lg:col-span-5`): Tautan `github_url`, `linkedin_url`, `email`, tag `specializations`, serta ringkasan statistik jumlah proyek, keahlian, pengalaman, dan sertifikasi.
  - **Kartu Tech Stack / Skills** (`lg:col-span-7`): Menampilkan ikon (`icon_file` / `icon_svg`) dan nama `skills` dari `GET /api/skills` dalam animasi *marquee* 2 baris halus (pause saat hover) atau grid kompak.
  - **Kartu Proyek Unggulan** (`lg:col-span-12`): Menampilkan 2–4 proyek unggulan (`is_featured`, atau fallback proyek terbaru) lengkap dengan thumbnail, kategori, link ke `/projects/[slug]`, GitHub/Live URL, serta tautan **Lihat Semua Proyek →** menuju `/projects`.
  - **Kartu Experience & Achievements Ringkas** (`lg:col-span-7`): Menampilkan hingga 3 pengalaman terbaru dalam format mini-timeline serta 3 penghargaan/sertifikasi terbaru, ditambah tautan **Selengkapnya →** menuju `/about`.
  - **Kartu Quick Contact Form** (`lg:col-span-5`): Formulir kontak ringkas (`name`, `email`, `message`) yang langsung mengirim ke `POST /api/messages` dengan validasi, loading state, dan notifikasi sukses/gagal.
- `/projects` -> **Katalog Proyek Lengkap:** Menampilkan seluruh proyek dari `GET /api/projects` dengan filter kategori (`GET /api/project-categories`) dalam kartu bergaya Bento Modern (*glassmorphism*, `rounded-3xl`).
- `/projects/[slug]` -> **Detail Proyek:** Halaman dinamis bertema Bento Modern untuk membahas satu proyek secara mendalam, dengan tombol kembali ke `/projects`.
- `/about` -> **Tentang, Pengalaman & Sertifikasi Lengkap:** Menampilkan seluruh riwayat pengalaman (`GET /api/experiences`), keahlian per kategori (`GET /api/skills`), dan daftar penghargaan/sertifikasi (`GET /api/achievements`).
- `/contact` -> **Halaman Kontak:** Formulir kontak penuh (`POST /api/messages`) dan tautan profil profesional.

### Navigasi & Animasi Interaktif
- **Dynamic Island Navbar & Footer:** Menu navigasi mengarah ke `/`, `/projects`, `/about`, dan `/contact` dengan `brand_name` dari `/api/profile`. Saat di-scroll (`scrollY > 48`), Navbar beranimasi mengambang menjadi kapsul Dynamic Island di tengah atas dengan *sliding active pill* (`layoutId`) berbasis rute aktif.
- **Scroll Progress & GPU Motion:** Dilengkapi `ScrollProgressBar` di bagian atas layar, *staggered entrance* pada Full Bento Grid, animasi hover kartu (`BentoCard`), serta efek *spotlight* berbasis koordinat kursor.

### Performa & Loading State
- **Caching & Revalidasi (ISR):** Pemanggilan `fetch` API pada rute `/`, `/about`, `/projects`, dan `/projects/[slug]` menggunakan `next: { revalidate: 60 }` agar perpindahan halaman lebih cepat tanpa menembak API ulang di setiap klik.
- **Skeleton Loading (`loading.tsx`):** Setiap rute utama (`/`, `/about`, `/projects`, `/projects/[slug]`) dilengkapi komponen `loading.tsx` berbasis Tailwind CSS (termasuk dukungan *dark mode*) sebagai indikator transisi halaman.

### Tema (Light / Dark Mode) & Full Bilingual (ID / EN)
- **Light / Dark Mode Toggle:** Menggunakan `@custom-variant dark (&:where(.dark, .dark *));` di `globals.css`, `ThemeProvider` berbasis `useSyncExternalStore` (`localStorage` key `portfolio-theme` dengan fallback preferensi sistem), inline script inisialisasi di `<head>` (`layout.tsx` + `suppressHydrationWarning`) untuk mencegah kedipan tema saat refresh, serta tombol toggle Sun/Moon di `Navbar` (mode normal, Dynamic Island, dan mobile).
- **Full Bilingual (`ID | EN`):** Menggunakan `LanguageProvider` (`localStorage` key `portfolio-lang`, default `id`), kamus terjemahan UI (`lib/i18n.ts`), helper `pickLocalized()` (fallback otomatis ke teks utama jika kolom `*_en` kosong) dan `formatLocalizedDate()`, serta switcher `ID | EN` di `Navbar` yang mencakup seluruh teks statis dan konten database di halaman `/`, `/projects`, `/projects/[slug]`, `/about`, dan `/contact`.

---

## 5. Manajemen Admin (Filament Admin Panel)

- **Profil Akun Admin (`/admin/profile`):** Admin dapat memperbarui **nama**, **email**, dan **password** langsung dari Filament Admin Panel melalui halaman profil kustom (`App\Filament\Pages\Auth\EditProfile`).
- **Validasi Keamanan & Notifikasi:** Dilengkapi verifikasi **Password Saat Ini** (`current_password`, wajib saat mengubah email atau password), **Konfirmasi Password Baru**, serta notifikasi sukses setelah perubahan disimpan.
- **Profile & Site Settings (`ProfileSettingResource`):** Admin dapat mengelola profil publik portofolio (nama, brand, role, headline/deskripsi hero, status *Open to Work*, spesialisasi, upload foto profil ke `public/profile`, upload CV `.pdf` ke `public/cv`, serta tautan GitHub, LinkedIn, dan Email) yang langsung mengarah ke edit record utama.
- **Dashboard Admin Informatif (`AdminPanelProvider` & `App\Filament\Widgets`):**
  - Menghapus `FilamentInfoWidget` agar dashboard fokus pada manajemen portofolio.
  - **Quick Actions (`QuickActionsWidget`):** Tombol pintas di bagian atas dashboard untuk *Tambah Proyek*, *Edit Profile Settings*, *Pesan Masuk* (dengan jumlah belum dibaca), dan *Lihat Website Frontend*.
  - **Stats Overview (`PortfolioStatsOverview`):** 6 kartu statistik interaktif yang langsung mengarah ke masing-masing resource (*Projects* + jumlah *featured*, *Experiences*, *Skills*, *Achievements*, *Messages* + sorotan jumlah belum dibaca, serta *Profile & Master Data* yang menampilkan status *Open to Work*, kelengkapan Foto/CV PDF, dan jumlah kategori proyek).
  - **Grafik Distribusi (`PortfolioDistributionChart`):** Bar chart dengan filter untuk melihat sebaran *Proyek per Kategori* maupun *Skill per Kategori*.
  - **Pesan Masuk Terbaru (`LatestMessagesWidget`):** Tabel 5 pesan terbaru dari `Message` lengkap dengan aksi cepat **Tandai Dibaca** dan **Buka**.
- **Struktur Sidebar & Notifikasi (`Resource` classes):**
  - Pengelompokan seluruh resource menggunakan `$navigationGroup` ke dalam 3 grup: **Portofolio** (`Project`, `Experience`, `Skill`, `Achievement`), **Komunikasi** (`Message`), dan **Pengaturan & Master Data** (`ProfileSetting`, `ProjectCategory`, `ExperienceType`).
  - **Badge Pesan Belum Dibaca:** `MessageResource` menampilkan `getNavigationBadge()` berwarna merah (`danger`) sesuai jumlah pesan dengan `is_read = false`.
- **Dukungan Konten Bilingual (`Bahasa Inggris (Opsional)`):** `ProfileSettingResource`, `ProjectResource`, `ExperienceResource`, dan `AchievementResource` dilengkapi section collapsible khusus untuk mengisi terjemahan Bahasa Inggris (`*_en`) secara opsional; jika dikosongkan, frontend otomatis melakukan fallback ke teks utama.