# Anabulia — PetCare

Anabulia merupakan aplikasi web layanan perawatan hewan
peliharaan yang dikembangkan sebagai Tugas Besar Praktikum
Web Tahun Akademik 2026/2027.

Aplikasi ini membantu pengguna menemukan layanan perawatan
hewan, mendaftarkan hewan peliharaan, melakukan booking,
serta memberikan rating dan ulasan. Administrator dapat
mengelola kategori, layanan, dan persetujuan booking.

## Informasi Project

- Tema: PetCare
- Kelompok: 2
- Nama Aplikasi: Anabulia
- Mentor: [Isi nama mentor]
- Live Website: https://pw2026-anabulia.vercel.app
- Repository: https://github.com/DeniFirmansyah1512/pw2026-anabulia

## Anggota Kelompok

| No | Nama | NPM | Peran |
| --- | --- | --- | --- |
| 1 | Deni [Nama lengkap] | [NPM] | Ketua dan Developer |
| 2 | Rifki [Nama lengkap] | [NPM] | Developer |
| 3 | Halim [Nama lengkap] | [NPM] | Developer |
| 4 | Fadli [Nama lengkap] | [NPM] | Developer |

## Fitur Utama

### Pengunjung

- Melihat daftar layanan perawatan hewan.
- Melakukan pencarian layanan.
- Memfilter layanan berdasarkan kategori.
- Melihat detail, harga, durasi, dan ulasan layanan.
- Melihat informasi ras anjing dari API eksternal.
- Melakukan registrasi dan login.

### User

- Mengelola data hewan peliharaan.
- Membuat booking layanan.
- Melihat riwayat dan status booking.
- Memberikan rating dan ulasan layanan.
- Melihat informasi akun.

### Admin

- Melihat ringkasan dashboard.
- Mengelola kategori layanan.
- Mengelola data layanan.
- Melakukan pencarian dan pagination.
- Menyetujui atau menolak booking.
- Mengelola layanan melalui REST API.

## Tech Stack

| Teknologi | Kegunaan |
| --- | --- |
| Next.js | Framework aplikasi web |
| JavaScript | Bahasa pemrograman |
| Tailwind CSS | Styling dan responsive design |
| PostgreSQL | Database relasional |
| Supabase | Hosting database |
| Prisma ORM | Pengelolaan dan akses database |
| Better Auth | Autentikasi dan session |
| The Dog API | Sumber data ras anjing |
| Postman | Pengujian REST API |
| Vercel | Deployment aplikasi |
| Git dan GitHub | Version control dan kolaborasi |

## Entity Relationship Diagram (ERD)

![ERD Anabulia](docs/erd.png)

Model utama pada database:

- Kategori
- Layanan
- Hewan
- Booking
- Ulasan

Sistem juga menggunakan tabel autentikasi Better Auth.
Relasi many-to-many diterapkan antara Layanan dan Kategori.

## Pembagian Fitur

| Anggota | Tanggung Jawab |
| --- | --- |
| Deni | Setup project, database, autentikasi, role, proteksi dashboard, deployment, beranda, tentang, ras anjing, dokumentasi |
| Rifki | Navbar, footer, halaman 404, CRUD kategori, CRUD layanan, pencarian, pagination, ringkasan dashboard |
| Halim | Seed data, katalog layanan, live search, filter, detail layanan, REST API, ulasan, Postman |
| Fadli | CRUD hewan, form booking, validasi jadwal, riwayat booking, persetujuan dan penolakan booking |

## Akun Demo

Akun berikut digunakan khusus untuk pengujian
dan demonstrasi aplikasi.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@anabulia.com | Admin12345 |
| User | user@anabulia.com | User12345 |

## Dokumentasi REST API

Base URL lokal:

http://localhost:3000/api/layanan

| Method | Endpoint | Akses | Keterangan |
| --- | --- | --- | --- |
| GET | /api/layanan | Publik | Mengambil daftar layanan |
| GET | /api/layanan/[id] | Publik | Mengambil detail layanan |
| POST | /api/layanan | Admin | Menambahkan layanan |
| PATCH | /api/layanan/[id] | Admin | Memperbarui layanan |
| DELETE | /api/layanan/[id] | Admin | Menghapus layanan |

Contoh pencarian dan filter:

GET /api/layanan?cari=mandi

GET /api/layanan?kategori=Grooming

### HTTP Status Code

| Status | Keterangan |
| --- | --- |
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 400 | Input tidak valid |
| 401 | Belum terautentikasi |
| 403 | Tidak memiliki izin akses |
| 404 | Data tidak ditemukan |
| 409 | Konflik atau duplikasi data |
| 500 | Kesalahan pada server |

Koleksi pengujian Postman:

[Anabulia API Postman Collection](docs/anabulia-api.postman_collection.json)

## Cara Menjalankan Project Secara Lokal

### 1. Clone Repository

```bash
git clone https://github.com/DeniFirmansyah1512/pw2026-anabulia.git
cd pw2026-anabulia
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`.

Untuk Windows CMD:

```cmd
copy .env.example .env
```

Isi environment variable berikut menggunakan konfigurasi
database dan API milik sendiri.

| Variable | Kegunaan |
| --- | --- |
| DATABASE_URL | Koneksi database melalui transaction pooler |
| DIRECT_URL | Koneksi database melalui session pooler |
| BETTER_AUTH_SECRET | Secret autentikasi |
| BETTER_AUTH_URL | Alamat aplikasi |
| DOG_API_KEY | API key The Dog API |

Untuk development lokal, gunakan:

BETTER_AUTH_URL=http://localhost:3000

### 4. Persiapan Database Baru

```bash
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
```

Langkah migrasi dan seed digunakan untuk menyiapkan
database baru yang diizinkan untuk digunakan.

### 5. Jalankan Development Server

```bash
npm run dev
```

Buka http://localhost:3000.

### 6. Production Build

```bash
npm run build
npm run start
```

## Pengujian Aplikasi

Pengujian aplikasi meliputi:

- Registrasi, login, logout, dan session.
- Proteksi halaman dashboard berdasarkan role.
- CRUD kategori, layanan, dan hewan.
- Pencarian, filter, dan pagination.
- Booking dan validasi jadwal.
- Persetujuan dan penolakan booking.
- REST API menggunakan Postman.
- Metadata, loading, error, dan empty state.
- Responsive design pada perangkat HP dan desktop.
- Pemeriksaan console browser dan production build.

Pemeriksaan kelengkapan halaman:

```bash
npm run periksa
```

## AI Log

Implementasi dan penulisan kode pada aplikasi Anabulia
dikerjakan oleh anggota kelompok. AI digunakan sebagai
alat bantu pendamping untuk diskusi perancangan struktur,
pencarian solusi saat debugging error, pengecekan konsep,
dan perapihan dokumentasi.

Seluruh saran dan hasil diskusi dari AI diperiksa,
disesuaikan dengan kebutuhan project, dan diuji kembali
oleh anggota kelompok sebelum diterapkan ke repository.

| AI | Penggunaan | Issue terkait |
| --- | --- | --- |
| Claude | Diskusi perencanaan backlog, ERD, dan perancangan struktur project | #2–#5 |
| Claude | Diskusi skema database, seed, dan debugging error autentikasi | #6–#8 |
| Claude | Debugging error dan pengecekan logika pada dashboard serta fitur utama | #9–#22 |
| Claude | Pemeriksaan metadata dan perapihan dokumentasi pengujian API | #23–#24 |
| ChatGPT | Debugging tampilan responsive design dan penyusunan panduan pengujian | #25 |
| ChatGPT | Penyusunan dan penyempurnaan dokumentasi README | #26 |
| ChatGPT | Panduan konfigurasi Playwright, penyusunan skenario automated test, dan dokumentasi pengujian | #27 |



## Fitur Eksplorasi (Bonus)

### Automated Test — Halim

Anabulia menggunakan Playwright untuk melakukan pengujian
otomatis terhadap halaman layanan publik dan REST API.

Pengujian meliputi:

1. Menampilkan katalog layanan.
2. Menampilkan detail, harga, dan durasi layanan.
3. Live search berdasarkan kata kunci.
4. Pencarian layanan yang tidak ditemukan.
5. REST API GET layanan dengan HTTP 200 dan JSON.
6. Halaman detail layanan tidak ditemukan dengan HTTP 404.

Lokasi kode:

- `playwright.config.js`
- `tests/layanan.spec.js`

Instalasi browser pengujian:

```bash
npx playwright install chromium
```

Menjalankan automated test:

```bash
npm run test:e2e
```

Menjalankan pengujian menggunakan UI Mode:

```bash
npm run test:e2e:ui
```

Menampilkan laporan pengujian:

```bash
npx playwright show-report
```

Pengujian dapat dilakukan pada localhost maupun URL
production Vercel melalui environment variable
PLAYWRIGHT_BASE_URL.

## Penutup

Anabulia dikembangkan sebagai bagian dari Tugas Besar
Praktikum Web oleh Kelompok 2 Tahun Akademik 2026/2027.