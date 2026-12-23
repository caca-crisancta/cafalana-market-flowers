# Hasil Audit dan Perbaikan Awal Cafalana Market Flowers

## Kesimpulan

Proyek tidak perlu dibuat ulang dari nol. Struktur frontend React + Vite, halaman katalog, komponen checkout, halaman Admin, modul Manager, serta beberapa modul operasional sudah tersedia. Pekerjaan sebaiknya dilanjutkan dengan memperbaiki fondasi dan mengganti penyimpanan contoh secara bertahap.

## Perbaikan yang sudah diterapkan pada versi ini

1. **Satu halaman login staf** tersedia di `/staff/login`.
2. Tautan **Login Staf** dipindahkan ke bagian paling bawah footer website. Kartu portal Admin dan Manager/Owner tidak lagi ditampilkan pada halaman utama.
3. Setelah login, sistem mengarahkan akun berdasarkan role:
   - Admin → `/admin`.
   - Manager → `/manager`.
   - Owner → `/owner`.
4. Aturan akses dashboard disamakan antara frontend dan backend:
   - Admin hanya dapat membuka Dashboard Admin.
   - Manager dapat membuka Dashboard Admin dan Dashboard Manager.
   - Owner dapat membuka Dashboard Admin, Dashboard Manager, dan Dashboard Owner.
5. Login backend sekarang menerbitkan JWT yang berlaku 8 jam. Browser memvalidasi token melalui `GET /api/auth/me` ketika sesi dipulihkan.
6. Middleware backend disiapkan untuk memeriksa JWT, role dashboard, dan permission sebelum endpoint privat dibuat.
7. Percobaan login dibatasi sementara menjadi 10 kali per 15 menit per alamat IP.
8. Konfigurasi CORS dibatasi ke origin yang ditentukan di `.env`.
9. Rute lama `/admin/login` dan `/manajemen/login` tetap diarahkan ke halaman login staf yang baru.
10. Dashboard Manager sekarang memakai halaman ringkasan manajemen yang sebelumnya sudah tersedia, bukan hanya halaman placeholder sederhana.
11. Rute internal yang masih memakai awalan `/manajemen` diperbaiki menjadi `/manager`.

## Kondisi yang ditemukan dan belum diintegrasikan

### A. Data pesanan dan katalog

- Katalog frontend masih mengambil data awal dari `src/data/products.ts` dan penyimpanan browser.
- `GET /api/barang` sudah ada, tetapi frontend belum mengambil data barang dari endpoint tersebut.
- `StoreContext` masih menyimpan pesanan pada `localStorage`, bukan pada MySQL.
- Fungsi checkout saat ini membuat pesanan lokal ketika tombol WhatsApp ditekan. Pesanan belum tersimpan di database server dan belum dapat dibaca oleh Admin dari perangkat lain.
- ID produk frontend berbentuk kode teks, sedangkan `barang.id_barang` pada MySQL berupa integer. Pemetaan produk perlu ditentukan sebelum endpoint checkout dibuat.

### B. Checkout sesuai keputusan Cafalana

Form checkout pada file sumber masih memuat tanggal dan waktu yang diminta pelanggan serta satu pesan kartu ucapan untuk seluruh pesanan. Ini belum sesuai keputusan terakhir, yaitu:

- Pelanggan tidak mengisi tanggal pengiriman dan jam pengiriman.
- Tanggal pengiriman, jam pengiriman, waktu penerimaan, dan nama penerima aktual ketika barang diserahkan menjadi data internal yang diisi Admin pada Google Sheets.
- Kartu ucapan harus dipilih per produk/baris produk yang memenuhi syarat, dengan biaya tambahan Rp10.000.
- Kartu ucapan tidak tersedia untuk kategori bunga papan ucapan, bunga papan berdukacita, bunga papan pernikahan, dan standing flower.
- Checkout tetap menampilkan ringkasan dan meneruskan pelanggan ke WhatsApp. Pelanggan tidak wajib membuat akun atau login.

Bagian checkout tersebut belum diubah pada tahap perbaikan login ini agar integrasi database dan struktur item dapat dikerjakan sekaligus, tidak setengah-setengah.

### C. Google Sheets dan keuangan

- Belum ada kode integrasi Google Sheets API pada proyek.
- Halaman Keuangan saat ini membaca data contoh dari `BusinessContext`/`localStorage`, bukan dari spreadsheet final Cafalana.
- Sesuai keputusan, Google Sheets akan menjadi sumber final dashboard keuangan. Pesanan batal tidak dihitung sebagai omzet aktif, dan pembayaran DP harus dibedakan dari pelunasan.
- Admin tetap mengisi/memperbarui data final secara manual di Sheet setelah konfirmasi melalui WhatsApp. Dashboard keuangan hanya membaca data Sheet.

### D. Dashboard dan status

- Daftar pesanan Admin masih menggunakan data lokal contoh.
- Belum ada endpoint untuk membuat, membaca, dan memperbarui pesanan MySQL.
- Owner Dashboard masih berupa halaman placeholder dan belum menampilkan analisis dari Google Sheets.
- Halaman pelacakan status pesanan pelanggan belum tersedia.
- Status yang dilihat pelanggan dan status internal Admin perlu dipetakan sesuai alur yang telah disepakati sebelum API status dibuat.

### E. Struktur database

Skema tabel yang telah dibagikan sebelumnya dapat menjadi dasar, tetapi perlu diselaraskan dengan kebutuhan aplikasi sebelum integrasi pesanan. Beberapa hal yang perlu ditangani:

- `pesanan` perlu menyimpan metode penerimaan dan kode pesanan yang dapat dicocokkan dengan Sheet.
- `detail_pesanan` perlu menyimpan pilihan kartu ucapan per item, isi kartu, dan biaya tambahannya.
- `barang` perlu memiliki identitas kategori dan informasi gambar/aktif yang dapat dipakai katalog, atau perlu dibuat pemetaan yang konsisten dari tabel yang sudah ada.
- `tanggal_pengiriman` dan data penerimaan internal tidak boleh dipaksa berasal dari form pelanggan; sumbernya adalah input Admin/Sheet.
- Data pembayaran final tetap mengikuti Sheet, bukan total pesanan yang belum dikonfirmasi dari checkout.

## Catatan keamanan dan pengujian

- Backend login memakai tabel `user` dan kolom `username`, `password`, serta `role_type` sesuai skema yang dibagikan.
- Kolom `user.password` wajib berisi hash bcrypt. Password teks biasa tidak akan cocok dengan `bcrypt.compare`.
- File `.env` tidak disertakan dalam ZIP. Gunakan `backend/.env.example` sebagai contoh dan buat `backend/.env` sendiri.
- Token JWT disimpan di `sessionStorage` untuk tahap ini. Untuk penerapan produksi, pertimbangkan cookie `HttpOnly`, HTTPS, kebijakan CSP, dan rate limiter terdistribusi.
- Pemeriksaan sintaks JavaScript backend berhasil.
- 131 file TypeScript/TSX berhasil diperiksa sintaksnya tanpa diagnostic sintaks.
- Pemeriksaan TypeScript penuh/build belum dapat dijalankan karena proses instalasi dependensi pada lingkungan audit tidak selesai. Pengujian login langsung juga masih membutuhkan `.env`, koneksi MySQL, dan akun dengan password hash bcrypt.

## Urutan pengerjaan berikutnya

1. Selesaikan penyelarasan tabel barang dan produk frontend.
2. Sambungkan katalog ke MySQL.
3. Buat endpoint checkout publik yang menghitung harga di server dan menyimpan pesanan beserta detail item ke MySQL.
4. Tampilkan pesanan baru tersebut di Dashboard Admin; status awal adalah pesanan masuk/menunggu konfirmasi WhatsApp.
5. Buat pengelolaan status Admin dan halaman pelacakan pelanggan sesuai alur yang disepakati.
6. Hubungkan dashboard keuangan secara baca-saja ke Google Sheets yang sudah dimiliki Cafalana.
7. Selesaikan Owner Dashboard, laporan, dan modul lain setelah sumber data final tersedia.
