# Simulasi SKD CPNS

Aplikasi latihan Seleksi Kompetensi Dasar (SKD) CPNS mengikuti **struktur resmi
SKD 2026** (TWK 30 · TIU 35 · TKP 45 = 110 soal, 100 menit) — bank soal 4.291
yang diputar otomatis (setiap sesi dapat soal berbeda, anti soal berulang),
**Latihan per Bab** dengan 32 bab (TIU 18, TKP 6, TWK 8), halaman hasil lengkap
dengan pembahasan dan analisis per kategori, serta menu **Materi & Kisi-Kisi**
untuk semua tipe soal (mudah → tersulit, lengkap dengan cara cepat).

## Menjalankan di komputer lokal

### Persyaratan

- Node.js versi 20 atau lebih baru ([nodejs.org](https://nodejs.org)) **atau**
  Bun versi 1.1+ ([bun.sh](https://bun.sh)).
- Windows / macOS / Linux.

### Langkah

```bash
# 1) Masuk ke folder aplikasi (hasil ekstrak zip)
cd simulasi-skd-cpns

# 2) Pasang dependensi (pilih salah satu)
npm install        # kalau pakai Node.js/npm
bun install        # kalau pakai Bun

# 3) Jalankan mode pengembangan
npm run dev        # atau: bun run dev

# 4) Buka http://localhost:3000 di browser
```

Catatan Windows: skrip `dev` memakai `tee`. Kalau `npm run dev` error di
Windows, jalankan langsung `npx next dev -p 3000`.

### Mode produksi (opsional, lebih cepat)

```bash
npm run build
bun run start      # memakai output standalone; butuh Bun
# atau jalankan server hasil build dengan Node:
node .next/standalone/server.js
```

## Latihan per Bab

Menu **Latihan per Bab** mengambil 10 soal acak dari satu bab (tanpa timer):

- **TIU (18 bab)**: sinonim & antonim, analogi kata & kalimat, pola kalimat,
  operasi hitung, pecahan, desimal, persen-diskon-bunga, pola bilangan &
  deret, perbandingan kuantitatif, perbandingan senilai & tidak senilai,
  membaca tabel & data, soal cerita (jarak/umur/rata-rata), silogisme,
  penalaran analitis, dan 4 bab figural.
- **TKP (6 bab)**: pelayanan publik, profesionalisme & etika, jejaring kerja,
  teknologi informasi & komunikasi, sosial budaya, anti radikalisme.
- **TWK (8 bab)**: Pancasila & pengamalannya, UUD NRI 1945 & lembaga negara,
  nasionalisme & sejarah perjuangan, pilar NKRI & Bhinneka Tunggal Ika,
  integritas & etika ASN, bela negara, gagasan utama, kalimat efektif &
  kebahasaan.

Hasil latihan bab ikut tercatat di riwayat tes.

## Data latihan (riwayat, sesi, rotasi soal)

- Semua data latihan tersimpan **di browser kamu** (localStorage), bukan di
  server. Tidak ada data yang dikirim keluar.
- localStorage dipisah **per domain**: riwayat di versi online tidak otomatis
  muncul di versi lokal (`localhost:3000`) — versi lokal mulai kosong, dan data
  di versi online tetap ada di sana.
- Untuk memindahkan data: buka aplikasi di tempat datanya berada → klik
  **Ekspor** di kartu "Riwayat Tes" (mengunduh file JSON) → buka aplikasi di
  perangkat/versi tujuan → klik **Impor** dan pilih file JSON-nya. Riwayat
  digabung tanpa duplikat, dan urutan rotasi soal ikut dipulihkan.
- Hapus riwayat: tombol **Hapus** di kartu yang sama (hanya berlaku di
  perangkat itu).

## Struktur penting

```
src/lib/bank/      Bank & generator 4.291 soal (verbal, numerik, figural,
                   TWK, TKP karakter, skolastik) dengan kunci + pembahasan
src/lib/babs.ts    Daftar 32 bab latihan + pool soal per bab
src/lib/quiz.ts    Penyusunan sesi (rotasi anti berulang), penilaian,
                   penyimpanan, ekspor/impor data
src/lib/materi/    Materi & kisi-kisi per tipe soal
src/components/    HomeView, BabMenuView, TestView, ResultView, MateriView
```

Aplikasi ini untuk latihan belajar mandiri — bukan hasil seleksi resmi BKN.
