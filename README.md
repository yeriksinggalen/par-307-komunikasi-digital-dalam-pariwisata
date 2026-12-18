# PAR 307 · Komunikasi Digital dalam Pariwisata

[**Buka simulasi**](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/) · 14 pertemuan reguler

## Mulai dari satu percobaan

1. Pilih topik pada tabel atau gunakan **Cari topik** di dalam simulasi. Baca pertanyaan fokus dan ikuti tiga konsep yang ditampilkan.
2. Buka **Bandingkan dua percobaan**. Catat kondisi awal dan hasil A. Ubah satu pilihan di simulasi, lalu catat hasil B dengan ukuran yang sama.
3. Jelaskan perubahan berdasarkan bukti. Unduh catatan pribadi sebelum memuat ulang atau berpindah halaman. Catatan ini tidak dikirim ke forum.

Komentar dan ulasan yang sengaja dikirim dapat dibaca publik. Gunakan nama samaran dan hindari NIM, nomor kontak, serta data pribadi.

## Peta belajar

| Pertemuan | Alur konsep | Pertanyaan pengamatan |
| --- | --- | --- |
| [P01 · Kanal informasi](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p01) | Kebutuhan → Kanal → Rujukan resmi | Kapan wisatawan perlu beralih dari media sosial ke sumber resmi? |
| [P02 · Perjalanan wisatawan](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p02) | Inspirasi → Perencanaan → Kunjungan | Di mana informasi yang kurang jelas menghambat keputusan berkunjung? |
| [P03 · Titik kontak](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p03) | Pesan → Pemeriksaan → Pembaruan | Jika dua kanal berbeda, informasi mana yang perlu diverifikasi dahulu? |
| [P04 · Cerita destinasi](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p04) | Objek → Konteks → Cerita | Bagaimana membedakan cerita yang menarik dari klaim tanpa bukti? |
| [P05 · Etika dan akses](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p05) | Izin → Aksesibilitas → Kelayakan | Mengapa materi berizin masih bisa sulit diakses pengunjung? |
| [P06 · Media sosial](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p06) | Tujuan → Format → Respons | Apa yang berubah jika tujuan beralih dari pengenalan ke tindakan? |
| [P07 · Kalender editorial](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p07) | Pilar konten → Kapasitas → Jadwal | Bagaimana menjaga variasi pesan ketika kapasitas produksi turun? |
| [P09 · Komunitas](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p09) | Komentar → Kebutuhan → Respons | Kapan tanggapan publik perlu dilanjutkan melalui kanal pribadi? |
| [P10 · Komunikasi krisis](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p10) | Laporan → Verifikasi → Klarifikasi | Informasi apa yang sudah aman disampaikan tanpa berspekulasi? |
| [P11 · Kreator](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p11) | Audiens → Transparansi → Kecocokan | Mengapa kreator dengan pengikut terbanyak belum tentu paling sesuai? |
| [P12 · Strategi kampanye](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p12) | Sasaran → Kanal → Ajakan | Apakah ajakan bertindak sesuai dengan kesiapan audiens? |
| [P13 · Produksi konten](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p13) | Naskah → Pemeriksaan → Publikasi | Apa yang perlu diperbaiki sebelum video layak ditayangkan? |
| [P14 · Analitik dan KPI](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p14) | Interaksi → Penyebut → Rasio | Bagaimana pemilihan penyebut mengubah interpretasi kinerja? |
| [P15 · Evaluasi](https://yeriksinggalen.github.io/par-307-komunikasi-digital-dalam-pariwisata/#p15) | Hasil → Batas bukti → Keputusan | Hasil mana yang dapat dikaitkan dengan kampanye dan mana yang masih belum pasti? |

## Konteks kasus

Prototipe interaktif untuk Komunikasi Digital dalam Pariwisata, Universitas Katolik Indonesia Atma Jaya. Empat belas pertemuan reguler P01–P07 dan P09–P15 mengikuti topik dalam RPS; tidak memuat asesmen atau soal. TourCom hanya aplikasi pendamping.

## Jalankan
Buka di GitHub Pages. Untuk pengembangan lokal jalankan `python3 -m http.server 8000` dan buka <http://localhost:8000/>. Jalankan unit test melalui `npm test` (Node.js 20+). Setiap bab dapat dibuka langsung dengan fragmen `#p01` sampai `#p15` (kecuali `#p08`).

Semua data yang bisa diubah pada simulasi adalah angka dan asumsi pembelajaran, bukan pengukuran destinasi. Fakta kegiatan aktual merujuk kepada sumber resmi, terpisah dari simulator. Isian percobaan tetap di tab. Forum publik menggunakan layanan terpisah. Kredit foto tersedia pada halaman `credits.html`.

## Catatan pemeliharaan
- Foto disajikan sebagai WebP responsif (`assets/<nama>-720.webp`, `-1280.webp`) dengan JPG sebagai cadangan. Saat menambah foto, buat ketiga berkas tersebut; `npm test` memeriksanya.
- Setelah mengubah CSS atau JS, naikkan angka `?v=` di `index.html`, `credits.html`, dan impor `app.js` agar peramban tidak memakai berkas lama.
