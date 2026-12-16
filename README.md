# Laboratorium PAR 307
Prototipe interaktif untuk Komunikasi Digital dalam Pariwisata, Universitas Katolik Indonesia Atma Jaya. Empat belas pertemuan reguler P01–P07 dan P09–P15 mengikuti topik dalam RPS; tidak memuat asesmen atau soal. TourCom hanya aplikasi pendamping.

## Jalankan
Buka di GitHub Pages. Untuk pengembangan lokal jalankan `python3 -m http.server 8000` dan buka <http://localhost:8000/>. Jalankan unit test melalui `npm test` (Node.js 20+). Setiap bab dapat dibuka langsung dengan fragmen `#p01` sampai `#p15` (kecuali `#p08`).

Semua data yang bisa diubah pada simulasi adalah angka dan asumsi pembelajaran, bukan pengukuran destinasi. Fakta kegiatan aktual merujuk kepada sumber resmi, terpisah dari simulator. Tidak ada pengumpulan akun, input pengguna, cookies, atau analitik. Kredit foto tersedia pada halaman `credits.html`.

## Catatan pemeliharaan
- Foto disajikan sebagai WebP responsif (`assets/<nama>-720.webp`, `-1280.webp`) dengan JPG sebagai cadangan. Saat menambah foto, buat ketiga berkas tersebut; `npm test` memeriksanya.
- Setelah mengubah CSS atau JS, naikkan angka `?v=` di `index.html`, `credits.html`, dan impor `app.js` agar peramban tidak memakai berkas lama.
