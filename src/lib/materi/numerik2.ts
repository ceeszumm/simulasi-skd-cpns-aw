import type { Bagian } from "./types";

// Bagian 2 dari 2 materi TIU Numerik: soal cerita (jarak, umur, rasio, rata-rata,
// perbandingan) dan soal tabel/data yang paling mengecoh.

export const TIU_NUMERIK_2: Bagian = {
  id: "numerik2",
  judul: "TIU · Numerik (Bagian 2: Soal Cerita, Rata-rata & Tabel)",
  kelompokLabel: "Tes Intelektual Umum — bagian Numerik (lanjutan)",
  deskripsi:
    "Soal cerita (jarak-kecepatan, umur, rasio, rata-rata, perbandingan) dan soal tabel. Ini keluarga soal tersulit di TIU karena mengecoh lewat satuan, urutan, dan kata-kata halus seperti \"paling besar\" versus \"paling cepat\".",
  topik: [
    {
      id: "jarak-waktu",
      judul: "Waktu, Jarak & Kecepatan",
      tingkat: "Sedang",
      penjelasan: [
        "Hubungan dasarnya: jarak = kecepatan × waktu, atau kecepatan = jarak : waktu. Satuan yang dipakai di SKD hampir selalu km/jam dan km, tetapi soal keberangkatan campur jam dan menit — di situlah soal mulai mengecoh. Dua kebiasaan yang menyelamatkan: ubah semua satuan ke bentuk sama dulu (jam ke menit), dan gambar garis waktu sederhana dari jam berangkat ke jam tiba.",
        "Keluarga soal di aplikasi ini juga memuat soal pukul berangkat-tiba (misal kereta berangkat 07.45 dan melaju tetap selama 2 jam 40 menit) serta soal kecepatan tetap. Perhatikan apakah waktu diminta \"lama perjalanan\" atau \"pukul tiba\" — keduanya jawabannya beda bentuk.",
      ],
      contoh: [
        {
          soal:
            "Kereta berangkat pukul 07.45 dan melaju tetap selama 2 jam 40 menit. Kereta tiba pukul ...",
          options: ["10.15", "10.25", "10.35", "09.25"],
          jawaban: "10.25",
          langkah: [
            "07.45 + 2 jam = 09.45.",
            "09.45 + 40 menit: 45 + 40 = 85 menit = 1 jam 25 menit → jam 09.45 + 40 menit = 10.25.",
            "Jawaban 10.25.",
          ],
          jebakan:
            "Opsi 10.15 muncul kalau 45 menit dianggap \"hampir satu jam\" dan menitnya hilang. Menit jangan dibulatkan di soal pukul.",
        },
        {
          soal:
            "Sebuah mobil menempuh 180 km dalam 2,5 jam dengan kecepatan tetap. Kecepatan mobil itu adalah ...",
          options: ["64 km/jam", "70 km/jam", "72 km/jam", "80 km/jam"],
          jawaban: "72 km/jam",
          langkah: [
            "Kecepatan = jarak : waktu = 180 : 2,5.",
            "180 : 2,5 = 1800 : 25 = 72.",
            "Jadi 72 km/jam.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Simpan dua jangkar cepat di kepala: 60 km/jam = 1 km per menit, dan 100 km/jam = 100 km per 60 menit. Dari sana semua estimasi jadi ringan.",
        langkah: [
          "60 km/jam = 1 km/menit; 90 km/jam = 1,5 km/menit; 120 km/jam = 2 km/menit.",
          "Jarak cepat: berapa menit × km-per-menit. 90 menit pada 80 km/jam = 1,5 jam × 80 = 120 km.",
          "Konversi m/detik ke km/jam cukup ×3,6 (20 m/detik = 72 km/jam).",
          "Soal pukul: jumlahkan jam dulu, lalu menit; kalau menit melewati 60, pindahkan 60 menit = 1 jam.",
          "Cek kewajaran: kecepatan mobil di jalan raya biasanya 60–100 km/jam — kalau hasil 300 km/jam ada hitungan yang salah.",
        ],
      },
    },
    {
      id: "umur",
      judul: "Soal Umur",
      tingkat: "Sulit",
      penjelasan: [
        "Soal umur membandingkan usia dua orang di dua waktu berbeda, misalnya \"sekarang umur ayah 3 kali umur anaknya, 5 tahun lagi menjadi 2 kali\". Kunci penyelesaiannya bukan rumus, tetapi satu sifat alami: SELISIH umur dua orang selalu tetap, di tahun kapan pun. Umur ayah bisa jadi 3 kali umur anak hari ini dan 2 kali umur anak lima tahun lagi, tetapi selisihnya (misal 10 tahun) tidak pernah berubah.",
        "Dari sifat itu, semua soal umur bisa dikerjakan dengan dua langkah: tulis hubungan sekarang, tulis hubungan nanti, lalu selesaikan persamaan sederhana. Variasi populer lainnya: \"x tahun lalu\" dan \"rasio umum balik\" — polanya sama, hanya arah waktunya berlawanan.",
      ],
      contoh: [
        {
          soal:
            "Umur seorang ayah sekarang 3 kali umur anaknya. Lima tahun lagi umur ayah menjadi 2 kali umur anaknya. Umur anak sekarang adalah ...",
          options: ["3 tahun", "4 tahun", "5 tahun", "10 tahun"],
          jawaban: "5 tahun",
          langkah: [
            "Misalkan umur anak sekarang = a, maka umur ayah = 3a.",
            "Lima tahun lagi: ayah 3a + 5, anak a + 5, dan ayah = 2 × anak → 3a + 5 = 2(a + 5).",
            "3a + 5 = 2a + 10 → a = 5. Umur anak sekarang 5 tahun (ayah 15 tahun).",
            "Cek: lima tahun lagi anak 10 dan ayah 20 — benar 2 kali. Selisih 10 tahun tetap.",
          ],
          jebakan:
            "Opsi 10 tahun menggoda karena \"lima tahun lagi jadi 2 kali\" terasa seperti jawaban besar. Selalu selesaikan persamaannya, jangan menira-nirakan langsung.",
        },
      ],
      caraCepat: {
        intro:
          "Gunakan selisih umur yang tetap: kalau ayah 3 kali anak, selisihnya 2 bagian; kalau 2 kali anak, selisihnya 1 bagian. Bagian yang sama ini nilainya sama.",
        langkah: [
          "Sekarang: ayah 3 kali anak → selisih = 3 − 1 = 2 bagian.",
          "5 tahun lagi: ayah 2 kali anak → selisih = 2 − 1 = 1 bagian.",
          "Selisih sama, tapi berpindah waktu 5 tahun, jumlah bagian berkurang 2 → 1 = 1 berarti tiap 2 bagian berkurang... uji cepat: selisih berpindah dari 2 bagian ke 1 bagian, perbedaan 1 bagian = 5 tahun.",
          "Anak sekarang = 1 bagian = 5 tahun ✓. Selesaikan dalam 15 detik tanpa persamaan penuh.",
        ],
      },
    },
    {
      id: "rasio",
      judul: "Rasio & Pembagian Uang",
      tingkat: "Sedang",
      penjelasan: [
        "Rasio menyatakan perbandingan bagian, misalnya uang Andi : Bayu = 3 : 5 berarti jika totalnya dibagi 8 bagian sama besar, Andi mendapat 3 bagian dan Bayu 5 bagian. Langkah baku: jumlahkan rasio (3 + 5 = 8), cari nilai satu bagian (total : 8), lalu kalikan ke masing-masing.",
        "Soal mengecoh biasanya bermain di dua tempat: total bagian (banyak peserta salah membagi dengan 2 karena rasinya \"dua orang\") dan rasio yang diubah bentuk (misal dari 3 : 5 menjadi 6 : 10 — nilainya sama tetapi bagian lebih banyak). Percayalah pada perbandingan bagian, bukan pada jumlah orangnya.",
      ],
      contoh: [
        {
          soal:
            "Uang Andi dan Bayu berbanding 3 : 5. Jika jumlah uang mereka Rp320.000, uang Bayu adalah ...",
          options: ["Rp120.000", "Rp160.000", "Rp200.000", "Rp240.000"],
          jawaban: "Rp200.000",
          langkah: [
            "Jumlah bagian rasio = 3 + 5 = 8.",
            "Satu bagian = 320.000 : 8 = 40.000.",
            "Uang Bayu = 5 bagian × 40.000 = 200.000.",
          ],
          jebakan:
            "Opsi 120.000 adalah uang Andi. Bacalah siapa yang ditanya — soal menanyakan Bayu, bukan Andi.",
        },
      ],
      caraCepat: {
        intro:
          "Rasio = hitung bagian, bukan orang. Satu langkah pembagian, satu langkah perkalian.",
        langkah: [
          "Jumlahkan bagian rasio, bagi total → nilai satu bagian.",
          "Kalikan nilai satu bagian dengan bagian yang ditanya.",
          "Rasio bentuk lain (6 : 10, 9 : 15) sederhanakan dulu → 3 : 5, supaya angkanya kecil.",
          "Cek kewajaran: bagian yang lebih besar dalam rasio harus mendapat nilai lebih besar.",
        ],
      },
    },
    {
      id: "rata-rata",
      judul: "Rata-rata (Mean)",
      tingkat: "Sedang",
      penjelasan: [
        "Rata-rata = jumlah semua nilai : banyaknya data. Kebalikannya lebih sering dibutuhkan di SKD: jumlah total = rata-rata × banyaknya data. Soal yang muncul biasanya bukan sekadar \"hitung rata-rata ini\", melainkan \"satu data ditambah/dikeluarkan, berapa rata-rata barunya\" atau \"berapa nilai satu siswa supaya rata-rata menjadi X\".",
        "Semua variasi itu diselesaikan dengan satu alat: mengubah rata-rata menjadi total. Rata-rata baru × jumlah data baru = total baru; nilai data yang dicari = total baru − total lama.",
      ],
      contoh: [
        {
          soal:
            "Nilai empat tes Hendra: 78, 84, 90, dan 72. Rata-rata nilai tesnya adalah ...",
          options: ["79", "80", "81", "82"],
          jawaban: "81",
          langkah: [
            "Jumlahkan: 78 + 84 = 162; 162 + 90 = 252; 252 + 72 = 324.",
            "Rata-rata = 324 : 4 = 81.",
          ],
        },
        {
          soal:
            "Rata-rata nilai 5 siswa adalah 80. Jika satu siswa keluar dari kelompok, rata-rata 4 siswa yang tersisa menjadi 78. Nilai siswa yang keluar adalah ...",
          options: ["85", "86", "88", "90"],
          jawaban: "88",
          langkah: [
            "Total awal = 80 × 5 = 400.",
            "Total 4 siswa tersisa = 78 × 4 = 312.",
            "Nilai siswa yang keluar = 400 − 312 = 88.",
          ],
          jebakan:
            "Banyak peserta menjawab 82 dengan mengira rata-rata turun 2 berarti nilainya 80 + 2. Manfaatkan rumus TOTAL = rata-rata × banyak data — bukan membandingkan selisih langsung.",
        },
      ],
      caraCepat: {
        intro:
          "Trik deviasi: bandingkan tiap nilai dengan rata-rata, jumlah penyimpangannya harus nol. Dari situ nilai yang hilang cepat ketemu.",
        langkah: [
          "Contoh pertama: 78, 84, 90, 72 dibanding rata-rata kira-kira 80 → −2, +4, +10, −8; jumlahnya +4 → rata-rata asli = 80 + 4:4 = 81.",
          "Data keluar: nilai keluar = total lama − total baru = (rata2 lama × n) − (rata2 baru × (n − 1)).",
          "Data masuk: nilai masuk = rata2 baru × (n + 1) − total lama.",
          "Hafalkan pasangan itu; semua soal tambah/kurang data beres dalam dua langkah.",
        ],
      },
    },
    {
      id: "perbandingan-urutan",
      judul: "Perbandingan & Urutan (Tinggi, Cepat, Banyak)",
      tingkat: "Sulit",
      penjelasan: [
        "Soal perbandingan memberi beberapa pernyataan relatif — \"Budi lebih tinggi dari Ani\", \"Cici lebih pendek dari Ani\" — lalu menanyakan urutan atau yang paling. Penyelesaian baku: tulis setiap pernyataan sebagai simbol pertidaksamaan satu arah (>) dengan objek yang sama, lalu susun seperti rantai.",
        "Ini tipe soal yang 100% menang dengan kerapian: yang kalah di soal ini adalah mereka yang menyimpan semua pernyataan di kepala. Sekali ditulis sebagai rantai, jawabannya terlihat seperti membaca angka berurutan.",
      ],
      contoh: [
        {
          soal:
            "Budi lebih tinggi daripada Ani. Cici lebih pendek daripada Ani. Dedi lebih tinggi daripada Budi. Siapa yang paling tinggi?",
          options: ["Budi", "Ani", "Cici", "Dedi"],
          jawaban: "Dedi",
          langkah: [
            "Tulis pernyataan: Budi > Ani; Ani > Cici; Dedi > Budi.",
            "Rangkai: Dedi > Budi > Ani > Cici.",
            "Yang paling tinggi ada di ujung kiri rantai: Dedi.",
          ],
          jebakan:
            "\"Lebih pendek dari\" harus dibalik dulu menjadi > sebelum dirangkai (Cici lebih pendek dari Ani → Ani > Cici). Kalau dibaca mentah, rantainya kacau.",
        },
      ],
      caraCepat: {
        intro:
          "Ubah semua kalimat ke simbol satu arah (>) lalu rangkai seperti rantai. Selesai dalam 10 detik.",
        langkah: [
          "Buat konvensi: selalu tulis sebagai \"X > Y\" (lebih tinggi/banyak/cepat).",
          "\"Lebih pendek/rendah dari\" ditulis terbalik: X < Y menjadi Y > X.",
          "Rangkai pernyataan yang saling menyambung; mulai dari nama yang muncul paling sering.",
          "Soal menanyakan \"paling tinggi\" → ambil ujung kiri; \"paling pendek\" → ujung kanan.",
        ],
      },
    },
    {
      id: "tabel-data",
      judul: "Soal Tabel & Data (Paling Mengecoh)",
      tingkat: "Sulit Sekali",
      penjelasan: [
        "Soal tabel menyajikan data penjualan, hasil produksi, atau nilai dalam bentuk kolom dan baris, lalu menanyakan total, selisih, rata-rata, atau \"paling besar\". Soal ini mengecoh bukan lewat hitungan sulit, tetapi lewat tiga pintu: satuan (angka ditulis \"dalam ribuan\" sehingga 120 berarti 120.000), definisi pertanyaan (total berbeda dengan rata-rata; \"kenaikan paling besar\" berbeda dengan \"kenaikan paling cepat/persentase\"), dan baris/kolom yang tertukar saat membaca cepat.",
        "Karena itu aturan nomor satu soal tabel: BACA HEADER DULU. Judul tabel, satuan di bawah judul, dan label baris/kolom dibaca sebelum menyentuh angka. Dua puluh detik membaca menghemat satu soal salah.",
      ],
      contoh: [
        {
          soal:
            "Perhatikan tabel penjualan buku berikut (dalam eksemplar). Total penjualan Toko A dari Januari sampai April adalah ...",
          table: [
            ["Toko", "Januari", "Februari", "Maret", "April"],
            ["A", "120", "155", "140", "168"],
            ["B", "100", "130", "145", "160"],
          ],
          options: ["415", "535", "583", "613"],
          jawaban: "583",
          langkah: [
            "Ambil baris Toko A saja: 120 + 155 + 140 + 168.",
            "120 + 155 = 275; 275 + 140 = 415; 415 + 168 = 583.",
            "Jawaban 583 eksemplar.",
          ],
          jebakan:
            "Opsi 415 adalah total Jan–Maret (April tertinggal), dan 535 adalah total Toko B sampai Maret. Keduanya tersedia karena salah baris atau salah batas bulan.",
        },
        {
          soal:
            "Dari tabel yang sama, kenaikan penjualan Toko A paling besar terjadi antara ...",
          options: [
            "Januari ke Februari",
            "Februari ke Maret",
            "Maret ke April",
            "Januari ke April",
          ],
          jawaban: "Januari ke Februari",
          langkah: [
            "Hitung perubahan tiap fase: Jan→Feb = 155 − 120 = +35.",
            "Feb→Mar = 140 − 155 = −15 (turun, otomatis gugur).",
            "Mar→Apr = 168 − 140 = +28.",
            "Perbandingan +35 vs +28 → paling besar Januari ke Februari.",
          ],
          jebakan:
            "Soal menanyakan KENAIKAN PALING BESAR (selisih angka), bukan kenaikan paling cepat (persen). Mar→Apr naiknya 28 dari 140 (20%), Jan→Feb naiknya 35 dari 120 (±29%) — di contoh ini keduanya mengarah ke opsi sama, tetapi di soal nyata keduanya bisa berbeda. Cocokkan selalu dengan kata yang ditanya.",
        },
      ],
      caraCepat: {
        intro:
          "Soal tabel dikerjakan dengan mata sebelum kalkulator: baca header, tandai baris/kolom yang relevan, estimasi, baru hitung.",
        langkah: [
          "Langkah 1: baca judul tabel dan satuan (\"dalam ribuan\", \"dalam eksemplar\", \"persen\").",
          "Langkah 2: lingkari baris dan kolom yang benar-benar ditanya; sisanya abaikan.",
          "Langkah 3: estimasi kasar dulu (misal 120+155+140+168 ≈ 120+150+140+170 ≈ 580) untuk menyaring opsi yang jauh.",
          "Langkah 4: hitung teliti dua digit yang paling menentukan (satuannya).",
          "Waspada tiga kata pengecoh: TOTAL (jumlahkan), RATA-RATA (bagi), SELISIH (kurangkan). Kata mana yang ditulis di soal?",
          "\"Kenaikan paling besar\" = selisih absolut; \"kenaikan paling cepat\" = persen dari nilai awal.",
        ],
      },
    },
  ],
};
