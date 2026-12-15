# Anabulia (PetCare)

Aplikasi web layanan perawatan hewan peliharaan. Pengunjung dapat melihat dan mencari layanan, pengguna dapat mendaftarkan hewannya lalu membuat booking, dan admin mengelola layanan serta menyetujui booking.

**Link aplikasi:** https://pw2026-anabulia.vercel.app
**Mentor:** (Kang Aidill)
**Nama tim:** (Kelompok bebas), Kelompok 2

## Anggota

| Nama | NPM | Peran |
| --- | --- | --- |
| Deni | 243040064 | Ketua, autentikasi, deploy |
| Rifki | 243040054 | Dashboard dan CRUD |
| Halim | 243040051 | Katalog dan REST API |
| Fadli | 243040042 | Data hewan dan booking |

## Tech stack

- Next.js 16 (App Router, JavaScript) dan Tailwind CSS
- PostgreSQL di Supabase, diakses lewat Prisma
- Better Auth untuk login dan role
- Deploy di Vercel

## ERD

![ERD Anabulia](docs/erd.png)

## Pembagian fitur

| Anggota | Fitur | Model |
| --- | --- | --- |
| Deni | Login dan role, layout, beranda, tentang, halaman ras anjing, deploy | User |
| Rifki | Dashboard, CRUD layanan dan kategori | Layanan, Kategori |
| Halim | Katalog, live search, filter, detail, ulasan, REST API layanan | Ulasan |
| Fadli | Data hewan, booking, persetujuan admin | Hewan, Booking |

## Akun demo

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@anabulia.com | Admin12345 |
| User | user@anabulia.com | User12345 |

## Menjalankan di laptop

1. Clone repo, lalu `npm install`.
2. Salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL`, `DIRECT_URL`, `BETTER_AUTH_SECRET`, dan `BETTER_AUTH_URL`.
3. Siapkan database: `npx prisma migrate deploy`, lalu `npx prisma db seed`.
4. Jalankan `npm run dev` dan buka http://localhost:3000.

## Catatan

AI Log, daftar fitur eksplorasi (bonus), dan dokumentasi API menyusul pada versi README berikutnya.