# Cafalana Market Flowers

Website katalog dan pemesanan Cafalana Market Flowers dengan frontend React + Vite, backend Express, dan database MySQL.

## 1. Menjalankan frontend

Dari folder utama proyek:

```bash
npm install
cp .env.example .env
npm run dev
```

Untuk Windows PowerShell, jika `cp` tidak tersedia, buat file `.env` secara manual dan isi `VITE_API_URL=http://localhost:3001`.

## 2. Menjalankan backend

Buka terminal kedua:

```bash
cd backend
npm install
```

Salin `backend/.env.example` menjadi `backend/.env`, lalu sesuaikan koneksi MySQL. Isi `JWT_SECRET` dengan teks acak rahasia minimal 32 karakter. Jangan mengirim atau mengunggah file `.env` ke orang lain.

Jalankan backend:

```bash
npm run dev
```

Backend berjalan pada `http://localhost:3001`. Periksa koneksi database melalui `http://localhost:3001/api/health`.

## 3. Login staf

Semua staf masuk melalui satu halaman: `/staff/login`. Sistem menentukan dashboard awal berdasarkan `role_type` pada tabel MySQL `user`:

- `admin` → `/admin`
- `manager` → `/manager`
- `owner` → `/owner`

Hak akses lintas-dashboard mengikuti aturan berikut: Admin hanya dapat membuka dashboard Admin; Manager dapat membuka dashboard Admin dan Manager; Owner dapat membuka ketiganya. Pemeriksaan di frontend hanya untuk navigasi/tampilan. Endpoint privat tetap harus memakai middleware JWT dan pemeriksaan role/permission di backend.

Password pada kolom `user.password` harus berupa hash bcrypt, bukan password teks biasa.

## 4. Catatan status integrasi

- Login staf sudah diarahkan ke backend MySQL dan menggunakan JWT dengan masa berlaku 8 jam.
- Data katalog, pesanan, dan sebagian besar data dashboard pada versi ini masih memakai data awal/localStorage. Belum boleh dianggap sebagai sistem produksi.
- Endpoint checkout yang menyimpan pesanan ke MySQL belum dibuat.
- Integrasi Google Sheets belum dibuat. Dashboard keuangan masih membaca data contoh dari frontend, bukan spreadsheet final.
- Sebelum mengaktifkan sistem untuk pelanggan, tahap berikutnya adalah menyambungkan katalog/checkout dan daftar pesanan Admin ke MySQL, lalu menghubungkan dashboard keuangan secara baca-saja ke Google Sheets yang sudah dimiliki Cafalana.

## 5. HTTPS

`http://localhost` hanya untuk pengembangan lokal. Saat dipublikasikan, website dan API harus menggunakan HTTPS. Atur `VITE_API_URL`, `CORS_ORIGINS`, dan konfigurasi hosting sesuai domain HTTPS yang digunakan.
