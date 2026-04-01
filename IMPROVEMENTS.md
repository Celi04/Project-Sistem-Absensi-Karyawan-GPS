Perubahan penting untuk tugas akhir

- Standarisasi response dan validasi input di `ScanComponent` (mengembalikan object `{ success, message, code, data }`).
- Penambahan validasi koordinat dan pengecekan shift sebelum absensi.
- Audit logging: tabel `attendance_logs` + model `AttendanceLog` menyimpan setiap percobaan scan (IP, user-agent, coords, hasil).
- Rate-limiting sederhana (short lock + per-minute counter) untuk mengurangi abuse/spam.
- Dukungan (opsional) untuk barcode bertanda tangan (format: `value|token`) untuk mitigasi replay attacks.
- Unit & integration tests untuk alur scan, rate-limiting, dan signature.
- Dockerfile, `docker-compose.yml`, dan GitHub Actions CI workflow ditambahkan untuk reproducible environment dan automated tests.
- Tema: menambahkan warna **hijau merek** (`riau-50` / `riau-500`) ke `tailwind.config.js` dan mengganti latar belakang halaman login & dashboard ke kombinasi putih + hijau muda.

**Build CSS:** setelah mengubah `tailwind.config.js`, jalankan kembali build CSS:

```bash
npm install
npm run dev # atau npm run build
```

Menjalankan test lokal

1. Pastikan dependensi terpasang: `composer install`
2. Jalankan test: `php artisan test`

Tip: CI menggunakan sqlite in-memory untuk test, sehingga `php artisan test` seharusnya berjalan tanpa konfigurasi DB tambahan.

Docker (opsional)

- Build: `docker compose build`
- Jalankan: `docker compose up -d`
- Akses container app pada port `9000` (PHP-FPM).
