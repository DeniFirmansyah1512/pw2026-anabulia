
# Anabulia — PetCare

Anabulia merupakan aplikasi web layanan perawatan hewan
peliharaan yang dikembangkan sebagai Tugas Besar Praktikum
Web Tahun Akademik 2026/2027.

Aplikasi ini membantu pengguna menemukan layanan perawatan
hewan, mendaftarkan hewan peliharaan, melakukan booking,
serta memberikan rating dan ulasan. Administrator dapat
mengelola kategori, layanan, persetujuan booking,
mengunggah gambar layanan, serta mengunduh laporan booking
dalam format PDF.

## Informasi Project

- Tema: PetCare
- Kelompok: 2
- Nama Aplikasi: Anabulia
- Mentor: Muhammad Aidil Fikri
- Live Website: https://pw2026-anabulia.vercel.app
- Repository: https://github.com/DeniFirmansyah1512/pw2026-anabulia

## Anggota Kelompok

| No | Nama | NPM | Peran |
| --- | --- | --- | --- |
| 1 | Deni Firmansyah| 243040064 | Ketua dan Developer |
| 2 | Rifki Nurohmat | 243040054| Developer |
| 3 | Halim Suryana | 243040051 | Developer |
| 4 | Fadli Muhammad Rahmatinata | 243040042| Developer |

## Fitur Utama

### Pengunjung

- Melihat daftar layanan perawatan hewan.
- Melakukan pencarian layanan.
- Memfilter layanan berdasarkan kategori.
- Melihat detail, gambar, harga, durasi, dan ulasan layanan.
- Melihat informasi ras anjing dari API eksternal.
- Melakukan registrasi dan login.
- Melakukan login menggunakan akun Google.

### User

- Mengelola data hewan peliharaan.
- Membuat booking layanan.
- Melihat riwayat dan status booking.
- Memberikan rating dan ulasan layanan.
- Melihat informasi akun.
- Melakukan logout.

### Admin

- Melihat ringkasan dashboard.
- Mengelola kategori layanan.
- Mengelola data layanan.
- Menambahkan dan mengganti gambar layanan.
- Mengatur durasi layanan menggunakan satuan menit, jam, atau hari.
- Melakukan pencarian dan pagination.
- Menyetujui atau menolak booking.
- Mengelola layanan melalui REST API.
- Mengunduh laporan seluruh booking dalam format PDF.

## Tech Stack

| Teknologi | Kegunaan |
| --- | --- |
| Next.js | Framework aplikasi web |
| React | Pembuatan komponen antarmuka pengguna |
| JavaScript | Bahasa pemrograman |
| Tailwind CSS | Styling dan responsive design |
| PostgreSQL | Database relasional |
| Supabase | Hosting database |
| Supabase Storage | Penyimpanan gambar layanan |
| Prisma ORM | Pengelolaan dan akses database |
| Better Auth | Autentikasi dan session |
| Google OAuth 2.0 | Autentikasi menggunakan akun Google |
| The Dog API | Sumber data ras anjing |
| Postman | Pengujian REST API |
| Playwright | Pengujian aplikasi secara otomatis |
| jsPDF | Pembuatan dokumen laporan PDF |
| jsPDF-AutoTable | Pembuatan tabel data pada PDF |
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
| Deni | Setup project, database, autentikasi, role, proteksi dashboard, deployment, beranda, tentang, ras anjing, dokumentasi, login Google, dan pemeriksaan akhir |
| Rifki | Navbar, footer, halaman 404, CRUD kategori, CRUD layanan, pencarian, pagination, ringkasan dashboard, dan upload gambar layanan |
| Halim | Seed data, katalog layanan, live search, filter, detail layanan, REST API, ulasan, Postman, dan automated test |
| Fadli | CRUD hewan, form booking, validasi jadwal, riwayat booking, persetujuan dan penolakan booking, serta laporan PDF |

## Akun Demo

Akun berikut digunakan khusus untuk pengujian
dan demonstrasi aplikasi.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@anabulia.com | Admin12345 |
| User | user@anabulia.com | User12345 |

Pengunjung juga dapat menggunakan fitur login Google
untuk masuk ke aplikasi melalui akun Google masing-masing.

Hak akses pengguna tetap mengikuti role yang tersimpan
pada sistem autentikasi Anabulia.

## Dokumentasi REST API

Base URL lokal:

http://localhost:3000

Base URL production:

https://pw2026-anabulia.vercel.app

### Daftar Endpoint

| Method | Endpoint | Akses | Keterangan |
| --- | --- | --- | --- |
| GET | /api/layanan | Publik | Mengambil daftar layanan |
| GET | /api/layanan/[id] | Publik | Mengambil detail layanan |
| POST | /api/layanan | Admin | Menambahkan layanan |
| PATCH | /api/layanan/[id] | Admin | Memperbarui layanan |
| DELETE | /api/layanan/[id] | Admin | Menghapus layanan |
| GET | /api/laporan/booking | Admin | Mengunduh laporan booking dalam format PDF |

Contoh pencarian dan filter:

```text
GET /api/layanan?cari=mandi
```

```text
GET /api/layanan?kategori=Grooming
```

Contoh endpoint laporan PDF:

```text
GET /api/laporan/booking
```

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

Proteksi halaman dan endpoint tertentu juga dapat
mengalihkan pengguna sesuai mekanisme autentikasi
dan otorisasi yang digunakan.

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

Untuk menjalankan fitur eksplorasi, lengkapi juga
environment variable yang digunakan untuk:

- Google OAuth Client ID.
- Google OAuth Client Secret.
- URL project Supabase.
- Supabase Service Role Key.

Gunakan nama environment variable sesuai file `.env.example`
dan konfigurasi autentikasi serta Supabase pada project.

Untuk development lokal, gunakan:

```env
BETTER_AUTH_URL=http://localhost:3000
```

File `.env` yang berisi kredensial asli tidak boleh
dimasukkan ke repository GitHub.

Google OAuth Client Secret dan Supabase Service Role Key
hanya digunakan pada sisi server dan tidak boleh
diekspos kepada pengguna.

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
- Login menggunakan akun Google.
- Proteksi halaman dashboard berdasarkan role.
- CRUD kategori, layanan, dan hewan.
- Pencarian, filter, dan pagination.
- Pengujian durasi layanan dalam menit, jam, dan hari.
- Booking dan validasi jadwal.
- Persetujuan dan penolakan booking.
- REST API menggunakan Postman.
- Metadata, loading, error, dan empty state.
- Responsive design pada perangkat HP dan desktop.
- Pemeriksaan console browser dan production build.
- Upload dan penggantian gambar layanan.
- Validasi format dan ukuran gambar.
- Automated test menggunakan Playwright.
- Pengunduhan laporan booking dalam format PDF.
- Proteksi akses laporan PDF berdasarkan role.
- Pengujian aplikasi pada localhost dan production Vercel.

### Pemeriksaan Kelengkapan Halaman

```bash
npm run periksa
```

### Automated Test

Instalasi browser Chromium:

```bash
npx playwright install chromium
```

Jalankan seluruh automated test:

```bash
npm run test:e2e
```

Menjalankan pengujian menggunakan UI Mode:

```bash
npm run test:e2e:ui
```

Menampilkan laporan hasil pengujian:

```bash
npx playwright show-report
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
| ChatGPT | Implementasi upload gambar, integrasi Supabase Storage, validasi format dan ukuran gambar, serta debugging responsive design | #27 |
| ChatGPT | Perbaikan logika durasi layanan agar mendukung satuan menit, jam, dan hari | #27 |
| ChatGPT | Panduan konfigurasi Playwright, penyusunan skenario automated test, dan dokumentasi pengujian | #27 |
| ChatGPT | Implementasi laporan PDF, proteksi akses admin, dan panduan pengujian | #27 |

## Fitur Eksplorasi (Bonus)

Fitur eksplorasi dikembangkan pada milestone M4 Rapikan,
Issue #27, sebagai pengembangan tambahan untuk meningkatkan
fungsionalitas, kemudahan penggunaan, kualitas pengujian,
dan kelengkapan aplikasi Anabulia.

| Anggota | Fitur Eksplorasi | Teknologi |
| --- | --- | --- |
| Deni | Login Google | Better Auth dan Google OAuth 2.0 |
| Rifki | Upload gambar layanan | Supabase Storage |
| Halim | Automated test | Playwright |
| Fadli | Laporan PDF | jsPDF dan jsPDF-AutoTable |

### 1. Login Google — Deni

Fitur login Google memungkinkan pengguna masuk ke
aplikasi Anabulia menggunakan akun Google tanpa harus
mengisi email dan password Anabulia secara manual.

Implementasi menggunakan Google OAuth 2.0 yang
diintegrasikan dengan sistem autentikasi Better Auth.

Fitur mencakup:

- Autentikasi menggunakan akun Google.
- Integrasi Google OAuth dengan Better Auth.
- Pengelolaan session pengguna.
- Pemanfaatan informasi akun Google untuk autentikasi.
- Proteksi hak akses berdasarkan role pengguna.
- Dukungan autentikasi pada localhost dan production Vercel.
- Logout melalui sistem autentikasi Anabulia.

Teknologi yang digunakan:

- Better Auth.
- Google OAuth 2.0.
- Google Cloud Console.
- Prisma ORM.
- Supabase PostgreSQL.

Lokasi kode:

- `app/login/` — halaman login.
- `app/api/auth/` — endpoint autentikasi Better Auth.
- Modul konfigurasi autentikasi Better Auth pada folder `lib/`.

Cara penggunaan:

1. Buka website Anabulia.
2. Masuk ke halaman Login.
3. Pilih tombol login menggunakan Google.
4. Pilih akun Google yang ingin digunakan.
5. Selesaikan proses autentikasi Google.
6. Pengguna masuk ke aplikasi dengan session yang valid.

Konfigurasi Google OAuth menggunakan Client ID
dan Client Secret yang disimpan pada environment variable.

Alamat aplikasi dan redirect URI Google OAuth harus
disesuaikan dengan lingkungan development maupun production.

Fitur ini mempermudah proses autentikasi pengguna
dengan memanfaatkan akun Google yang sudah dimiliki.

### 2. Upload Gambar Layanan — Rifki

Fitur upload gambar memungkinkan administrator
menambahkan dan mengganti gambar pada setiap layanan
perawatan hewan yang tersedia di Anabulia.

Gambar diunggah ke Supabase Storage dan URL gambar
disimpan pada database melalui Prisma ORM.

Fitur mencakup:

- Upload gambar ketika menambahkan layanan baru.
- Mengganti gambar pada layanan yang sudah tersedia.
- Upload menggunakan pemilihan file dan drag and drop.
- Validasi format gambar pada client dan server.
- Validasi ukuran gambar maksimal 2 MB.
- Pesan validasi sesuai penyebab kesalahan upload.
- Menampilkan gambar pada dashboard admin.
- Menampilkan gambar pada katalog layanan publik.
- Menampilkan gambar pada halaman detail layanan.
- Menampilkan placeholder ketika layanan belum memiliki gambar.
- Mempertahankan gambar lama jika admin tidak memilih
  gambar baru saat mengubah layanan.

Format gambar yang diizinkan:

| Format | MIME Type | Ukuran Maksimal |
| --- | --- | --- |
| JPG / JPEG | image/jpeg | 2 MB |
| PNG | image/png | 2 MB |
| WebP | image/webp | 2 MB |

Format selain JPG, JPEG, PNG, dan WebP, termasuk HEIC,
GIF, dan PDF, tidak diperbolehkan.

Gambar yang melebihi 2 MB juga ditolak dengan pesan
validasi yang sesuai.

Teknologi yang digunakan:

- Supabase Storage.
- Prisma ORM.
- Next.js Server Actions.
- React.
- FormData.
- Tailwind CSS.

Lokasi kode:

- `lib/supabase.js`
- `components/LayananForm.js`
- `app/dashboard/layanan/actions.js`
- `app/dashboard/layanan/page.js`
- `components/DaftarLayanan.js`
- `app/layanan/(daftar)/page.js`
- `app/layanan/[slug]/page.js`

Nama bucket Supabase Storage:

```text
gambar-layanan
```

Cara penggunaan:

1. Login sebagai administrator.
2. Buka dashboard layanan.
3. Pilih Tambah layanan atau Ubah layanan.
4. Isi informasi layanan.
5. Pilih gambar dengan format JPG, JPEG, PNG, atau WebP.
6. Pastikan ukuran gambar tidak melebihi 2 MB.
7. Pilih kategori layanan.
8. Simpan perubahan.
9. Gambar tampil pada dashboard dan halaman layanan publik.

Karena gambar disimpan pada Supabase Storage,
penambahan maupun penggantian gambar melalui dashboard
tidak memerlukan deployment ulang pada Vercel.

### 3. Automated Test — Halim

Anabulia menggunakan Playwright untuk melakukan pengujian
otomatis terhadap halaman layanan publik dan REST API.

Automated test bertujuan membantu memastikan fitur aplikasi
tetap berjalan sesuai fungsinya setelah pengembangan
atau perubahan kode dilakukan.

Pengujian meliputi:

1. Menampilkan katalog layanan.
2. Menampilkan detail, harga, dan durasi layanan.
3. Live search berdasarkan kata kunci.
4. Pencarian layanan yang tidak ditemukan.
5. REST API GET layanan dengan HTTP 200 dan JSON.
6. Halaman detail layanan tidak ditemukan dengan HTTP 404.

Teknologi yang digunakan:

- Playwright Test.
- Chromium.
- JavaScript.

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
`PLAYWRIGHT_BASE_URL`.

Contoh pengujian URL production menggunakan Windows CMD:

```cmd
set "PLAYWRIGHT_BASE_URL=https://pw2026-anabulia.vercel.app"
npm run test:e2e
```

Setelah selesai, hapus environment variable sementara:

```cmd
set "PLAYWRIGHT_BASE_URL="
```

Contoh menggunakan PowerShell:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://pw2026-anabulia.vercel.app"
npm run test:e2e
```

Setelah selesai:

```powershell
Remove-Item Env:PLAYWRIGHT_BASE_URL
```

Playwright menyediakan laporan hasil pengujian dalam
format HTML, informasi pengujian berhasil dan gagal,
serta screenshot dan trace untuk membantu debugging
ketika pengujian mengalami kegagalan.

### 4. Laporan PDF — Fadli

Fitur laporan PDF memungkinkan administrator Anabulia
mengunduh seluruh data booking dalam bentuk dokumen PDF.

Laporan dibuat berdasarkan data terbaru yang tersimpan
pada database melalui Prisma ORM.

Fitur laporan mencakup:

- Informasi pemilik dan hewan peliharaan.
- Informasi ID booking.
- Informasi layanan dan jadwal booking.
- Total seluruh data booking.
- Jumlah booking berstatus Menunggu.
- Jumlah booking berstatus Disetujui.
- Jumlah booking berstatus Ditolak.
- Tabel booking dengan pagination PDF otomatis.
- Pembedaan warna berdasarkan status booking.
- Format dokumen A4 landscape.
- Waktu pencetakan laporan dalam zona waktu WIB.
- Footer dan nomor halaman laporan.
- Proteksi akses khusus administrator.

Library yang digunakan:

- jsPDF.
- jsPDF-AutoTable.

Lokasi kode:

- `app/api/laporan/booking/route.js`
- `app/dashboard/booking/page.js`

Endpoint:

```text
GET /api/laporan/booking
```

Nama file yang dihasilkan:

```text
laporan-booking-anabulia.pdf
```

Cara penggunaan:

1. Login sebagai administrator.
2. Buka dashboard booking.
3. Klik Unduh Laporan PDF.
4. Tunggu proses pembuatan dan pengunduhan laporan.
5. Buka file laporan-booking-anabulia.pdf.

Laporan mencakup seluruh data booking yang tersedia,
bukan hanya data yang ditampilkan pada halaman
pagination dashboard.

Dokumen PDF dibuat secara dinamis ketika administrator
melakukan pengunduhan sehingga informasi laporan
mengikuti kondisi database terbaru.

Pengguna biasa maupun pengunjung yang belum login
tidak diperbolehkan mengakses laporan tersebut.

## Penutup

Anabulia dikembangkan sebagai bagian dari Tugas Besar
Praktikum Web oleh Kelompok 2 Tahun Akademik 2026/2027.

Pengembangan aplikasi mencakup perancangan database,
implementasi fitur utama, autentikasi, REST API,
responsive design, pengujian aplikasi, deployment,
dokumentasi, serta pengembangan fitur eksplorasi
sebagai bentuk penerapan teknologi web.

Melalui pengembangan Anabulia, anggota kelompok
menerapkan kolaborasi menggunakan Git dan GitHub,
pembagian tanggung jawab, pengelolaan issue dan milestone,
code review, serta pengujian aplikasi secara bertahap.
