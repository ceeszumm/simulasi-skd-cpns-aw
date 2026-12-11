import type { Bagian } from "./types";

// Bagian 1 dari 2 materi TIU Numerik: hitungan dasar, deret, persen, diskon, bunga.
// Bagian 2 (waktu/jarak, umur, rasio, rata-rata, perbandingan, tabel) ada di numerik2.ts.

export const TIU_NUMERIK_1: Bagian = {
  id: "numerik",
  judul: "TIU · Numerik (Bagian 1: Hitungan, Deret, Persen)",
  kelompokLabel: "Tes Intelektual Umum — bagian Numerik",
  deskripsi:
    "Tipe soal paling banyak di TIU sekaligus paling pemboros waktu kalau dikerjakan dengan cara biasa. Urutannya dari paling mudah ke paling sulit: hitungan dasar, deret angka, persen, diskon, sampai bunga majemuk. Setiap topik memuat penjelasan umum dulu, contoh, lalu cara cepat di bagian bawah.",
  topik: [
    {
      id: "hitungan-dasar",
      judul: "Hitungan Dasar (Urutan Operasi)",
      tingkat: "Mudah",
      penjelasan: [
        "Soal hitungan dasar memadukan tambah, kurang, kali, bagi, dan tanda kurung dalam satu rangkaian, misalnya 125 + 48 × 3 − 90 : 2. Aturan baku yang harus dipatuhi: kerjakan isi tanda kurung terlebih dahulu, lalu perkalian dan pembagian (dari kiri ke kanan), baru penjumlahan dan pengurangan. Kebanyakan kesalahan di soal mudah bukan karena hitungan salah, tetapi karena urutan operasi dilanggar.",
        "Di aplikasi ini, keluarga soal ini muncul sebagai soal dua operasi dan soal berantai. Waktu ideal pengerjaannya sekitar 20–30 detik per soal: cukup hitung dengan teliti, tidak perlu menulis banyak.",
      ],
      contoh: [
        {
          soal: "125 + 48 × 3 − 90 : 2 = ...",
          options: ["224", "179", "474", "154"],
          jawaban: "224",
          langkah: [
            "Kerjakan perkalian dan pembagian dulu: 48 × 3 = 144 dan 90 : 2 = 45.",
            "Soal berubah menjadi 125 + 144 − 45.",
            "125 + 144 = 269, lalu 269 − 45 = 224.",
          ],
          jebakan:
            "Kalau dikerjakan dari kiri mentah-mentah — (125 + 48) × 3 − 45 = 474 — hasilnya justru salah dan tersedia sebagai opsi pengecoh. Selalu beri tanda pada kali/bagi lebih dulu.",
        },
        {
          soal: "70 − 6 × 8 : 4 = ...",
          options: ["58", "128", "22", "46"],
          jawaban: "58",
          langkah: [
            "6 × 8 : 4 dikerjakan dari kiri: 6 × 8 = 48, lalu 48 : 4 = 12.",
            "70 − 12 = 58.",
          ],
          jebakan:
            "Opsi 128 muncul dari salah urutan: (70 − 6) × 8 : 4. Tanda kurung tidak ada, jadi pengurangan TIDAK boleh didahulukan.",
        },
      ],
      caraCepat: {
        intro:
          "Hitungan dasar paling cepat dikerjakan dengan beberapa trik mental: perkalian 11, perkalian 5, dan hafalan pecahan-persen umum.",
        langkah: [
          "Perkalian dengan 11: 35 × 11 → tulis 3 dan 5 di ujung, sisipkan jumlahnya di tengah → 3 (3+5) 5 = 385.",
          "Perkalian dengan 5: kali 10 lalu bagi 2. Contoh 84 × 5 = 840 : 2 = 420.",
          "Kuadrat bilangan dekat 100: 98² = (100 − 2)² = 10.000 − 400 + 4 = 9.604.",
          "Hafal pasangan pecahan-persen: 1/2 = 50%, 1/4 = 25%, 1/5 = 20%, 1/8 = 12,5%, 1/3 ≈ 33,3%, 1/6 ≈ 16,7%.",
          "Pembagian bertahap: 480 : 16 = 480 : 4 : 4 = 120 : 4 = 30.",
        ],
      },
    },
    {
      id: "deret-dasar",
      judul: "Deret Angka Dasar",
      tingkat: "Sedang",
      penjelasan: [
        "Deret angka adalah deretan bilangan yang mengikuti satu pola tetap, dan kamu diminta melanjutkan pola itu. Empat pola dasar yang paling sering keluar: deret aritmetika (selisih tetap, misal +5 terus), deret geometri (rasio tetap, misal ×3 terus), deret Fibonacci (dua suku sebelumnya dijumlahkan), dan deret kuadrat (1, 4, 9, 16, 25 — hasil kuadrat bilangan berurutan).",
        "Cara paling aman menganalisis deret adalah membuat tabel selisih: kurangkan tiap suku dengan suku di depannya, tulis hasilnya di baris kedua. Dari baris selisih itu pola asli (tetap, naik, turun, bergantian) langsung terlihat.",
      ],
      contoh: [
        {
          soal: "7, 12, 17, 22, 27, ...",
          options: ["31", "32", "34", "37"],
          jawaban: "32",
          langkah: [
            "Hitung selisih: 12−7=5, 17−12=5, 22−17=5, 27−22=5 → selisih tetap (deret aritmetika +5).",
            "Suku berikutnya 27 + 5 = 32.",
          ],
        },
        {
          soal: "2, 6, 18, 54, ...",
          options: ["108", "150", "162", "168"],
          jawaban: "162",
          langkah: [
            "Selisihnya tidak tetap (4, 12, 36). Coba rasio: 6:2 = 3, 18:6 = 3, 54:18 = 3 → deret geometri ×3.",
            "54 × 3 = 162.",
          ],
        },
        {
          soal: "1, 4, 9, 16, 25, ...",
          options: ["30", "32", "36", "49"],
          jawaban: "36",
          langkah: [
            "Tabel selisih: 3, 5, 7, 9 → selisih naik tetap bertambah 2 (bilangan ganjil berurutan).",
            "Selisih berikutnya 11, jadi 25 + 11 = 36. Ini deret kuadrat: 1², 2², 3², 4², 5², 6².",
          ],
          jebakan:
            "Opsi 49 (7²) terlihat menarik karena juga bilangan kuadrat. Kuadrat yang benar setelah 5² adalah 6² = 36; 49 melompati satu suku.",
        },
      ],
      caraCepat: {
        intro:
          "Cek pola dengan urutan prioritas 30 detik: selisih → rasio → Fibonacci → pangkat. Berhenti begitu satu pola cocok untuk SEMUA pasangan suku.",
        langkah: [
          "Langkah 1 — tulis selisih antar suku. Tetap = aritmetika; naik/turun teratur = deret tingkat dua.",
          "Langkah 2 — bagikan suku berikut dengan suku sebelumnya. Rasio tetap = geometri.",
          "Langkah 3 — jumlahkan dua suku terakhir; cocok dengan suku berikutnya = Fibonacci.",
          "Langkah 4 — bandingkan dengan kuadrat (1,4,9,16,25,36,49), kubus (1,8,27,64,125), atau pangkat dua plus/kurang konstanta.",
          "Uji pola ke dua pasang suku terakhir sebelum menjawab — pola yang hanya cocok sekali biasanya jebakan.",
        ],
      },
    },
    {
      id: "deret-sulit",
      judul: "Deret Campuran & Deret Jebakan",
      tingkat: "Sulit",
      penjelasan: [
        "Deret sulit menggabungkan dua operasi atau dua pola sekaligus. Bentuk yang paling sering muncul: pola ×k ± c (misal ×2 lalu dikurangi 1 terus), deret selang-seling (dua pola bergantian pada posisi ganjil dan genap), dan deret naik-turun (naik lalu turun dengan jumlah tetap). Deret seperti ini terlihat \"acak\" kalau kamu hanya menghitung selisih antar tetangga — karena selisihnya memang berubah-ubah.",
        "Kunci menembusnya: begitu tabel selisih tidak menunjukkan pola, jangan memaksakan satu pola untuk seluruh deret. Pecah soalnya: pisahkan suku posisi ganjil dan posisi genap (1, 3, 5 vs 2, 4, 6), atau cek apakah ada operasi tetap dari satu suku ke suku berikutnya.",
      ],
      contoh: [
        {
          soal: "2, 3, 5, 9, 17, ...",
          options: ["24", "29", "33", "34"],
          jawaban: "33",
          langkah: [
            "Selisih: 1, 2, 4, 8 → setiap selisih dikali 2 (atau: tiap suku = suku sebelumnya × 2 − 1).",
            "17 × 2 − 1 = 33. Cek: 9 × 2 − 1 = 17 ✓ dan 5 × 2 − 1 = 9 ✓.",
          ],
          jebakan:
            "Opsi 34 menggoda karena \"17 + 17\" terasa wajar. Tapi pola 2n−1 terbukti cocok di semua pasangan suku, bukan hanya satu.",
        },
        {
          soal: "1, 4, 3, 8, 5, 12, ...",
          options: ["7", "9", "16", "15"],
          jawaban: "7",
          langkah: [
            "Selisih antar tetangga kacau (3, −1, 5, −3, 7) → pecah deret menjadi dua posisi.",
            "Posisi ganjil: 1, 3, 5 → naik +2, lanjutannya 7.",
            "Posisi genap: 4, 8, 12 → naik +4.",
            "Karena suku yang diminta berada di posisi ganjil (ke-7), jawabannya 7.",
          ],
          jebakan:
            "Opsi 16 adalah lanjutan pola posisi genap (4, 8, 12, 16). Kalau tidak memerhatikan POSISI suku yang ditanya, kamu akan mengambil pola yang salah.",
        },
        {
          soal: "120, 108, 97, 87, 78, ...",
          options: ["68", "69", "70", "71"],
          jawaban: "70",
          langkah: [
            "Selisih: −12, −11, −10, −9 → selisih teratur mengecil satu per satu.",
            "Selisih berikutnya −8, jadi 78 − 8 = 70.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Deret campuran cepat ditembus dengan tiga kuis: (1) selisihnya bergantung? (2) ada operasi tetap ×k ± c? (3) dua pola terpisah ganjil-genap?",
        langkah: [
          "Buat tabel selisih dua baris: baris pertama selisih antar suku, baris kedua selisih dari baris pertama. Pola dua tingkat langsung terlihat.",
          "Cek pola ×k ± c: dari 9 ke 17 bisa jadi ×2−1; dari 3 ke 5 bisa jadi ×2+... uji dengan suku lain untuk memastikan.",
          "Deret selang-seling: bulatkan suku posisi ganjil, bulatkan posisi genap, analisis dua baris itu terpisah.",
          "Deret naik-turun: cari jumlah/tanda naik-turun yang tetap (misal +4 lalu −1 berulang).",
          "Deret mundur (selisih mengecil menuju nol, misal −12, −11, −10) sering diabaikan — selalu periksa apakah selisih MENURUN teratur.",
        ],
      },
    },
    {
      id: "persen",
      judul: "Persen & Kenaikan-Turunan",
      tingkat: "Sedang",
      penjelasan: [
        "Persen artinya per seratus: 15% berarti 15 dari setiap 100, atau 0,15 kali nilai. Soal persen di SKD biasanya berbentuk \"berapa persen dari suatu angka\", \"naik berapa persen\", atau kombinasi kenaikan dan penurunan harga. Dasar yang wajib: 10% dari sebuah angka diperoleh dengan menggeser koma satu tempat ke kiri (10% dari 480 = 48).",
        "Jebakan persen paling terkenal adalah kenaikan lalu penurunan dengan persen yang sama. Naik 20% kemudian turun 20% TIDAK kembali ke harga awal, karena penurunan 20% dihitung dari harga yang sudah naik. Ingat prinsip: persen selalu dihitung dari nilai tempat ia berdiri saat itu, bukan dari nilai awal.",
      ],
      contoh: [
        {
          soal: "15% dari 480 adalah ...",
          options: ["68", "72", "76", "80"],
          jawaban: "72",
          langkah: [
            "10% dari 480 = 48 (geser koma satu langkah).",
            "5% = setengah dari 10% = 24.",
            "15% = 48 + 24 = 72.",
          ],
        },
        {
          soal:
            "Harga barang Rp100.000 naik 20%, kemudian turun 20%. Harga akhir barang tersebut adalah ...",
          options: [
            "Rp100.000 (kembali seperti semula)",
            "Rp96.000",
            "Rp104.000",
            "Rp98.000",
          ],
          jawaban: "Rp96.000",
          langkah: [
            "Naik 20%: 100.000 × 1,2 = 120.000.",
            "Turun 20% dari 120.000 (bukan dari 100.000!): 120.000 × 0,8 = 96.000.",
            "Jadi harga akhir 4% di bawah harga awal.",
          ],
          jebakan:
            "Insting pertama hampir selalu \"kembali ke Rp100.000 karena naik dan turunnya sama\". Itu pengecoh paling klasik di soal persen.",
        },
      ],
      caraCepat: {
        intro:
          "Semua soal persen bisa diselesaikan dengan menggeser koma dan pecahan populer — tanpa kalkulator.",
        langkah: [
          "10% = geser koma satu tempat (10% dari 480 = 48); 1% = geser dua tempat.",
          "5% = setengah dari 10%; 2,5% = seperempat dari 10%.",
          "Pecahan populer: 25% = 1/4, 12,5% = 1/8, 20% = 1/5, 33⅓% = 1/3, 16⅔% = 1/6, 66⅔% = 2/3, 75% = 3/4.",
          "Persen dari persen: 20% dari 30% = 0,2 × 0,3 = 6%.",
          "Kenaikan-turunan berantai: kalikan faktornya (naik 20% = ×1,2; turun 20% = ×0,8). Faktor gabungan 1,2 × 0,8 = 0,96 → akhirnya 96% dari harga awal.",
        ],
      },
    },
    {
      id: "diskon",
      judul: "Diskon & Diskon Berantai",
      tingkat: "Sedang",
      penjelasan: [
        "Soal diskon menanyakan harga yang harus dibayar atau besarnya potongan. Rumus dasarnya sederhana: harga bayar = harga awal × (100% − diskon). Yang membedakan tingkat kesulitannya adalah diskon berantai, misalnya \"diskon 30% + 10%\". Diskon berantai TIDAK boleh dijumlahkan langsung: 30% + 10% ≠ 40%. Diskon kedua dihitung dari harga yang sudah dipotong diskon pertama.",
        "Karena itu nilai potongan efektif diskon berantai selalu LEBIH KECIL daripada jumlah diskonnya. Diskon 30% + 10% potongannya efektif 37%, bukan 40%. Selisihnya kecil (3%), tetapi di soal pilihan ganda selisih itulah yang menentukan opsi mana yang benar.",
      ],
      contoh: [
        {
          soal:
            "Sebuah tas berharga Rp250.000 dijual dengan diskon 30% + 10%. Harga yang harus dibayar adalah ...",
          options: [
            "Rp150.000",
            "Rp157.500",
            "Rp162.000",
            "Rp175.000",
          ],
          jawaban: "Rp157.500",
          langkah: [
            "Diskon pertama: 250.000 × 0,7 = 175.000 (bayar 70%).",
            "Diskon kedua dihitung dari 175.000: 175.000 × 0,9 = 157.500.",
            "Jadi total potongan Rp92.500 (37%), bukan Rp100.000 (40%).",
          ],
          jebakan:
            "Opsi Rp150.000 (potongan 40%) sengaja disediakan untuk kamu yang menjumlahkan 30% + 10%. Ini jebakan nomor satu di soal diskon berantai.",
        },
      ],
      caraCepat: {
        intro:
          "Ubah setiap diskon menjadi faktor bayar, lalu kalikan sekali jalan: diskon 30% = ×0,7, diskon 10% = ×0,9.",
        langkah: [
          "Faktor gabungan 0,7 × 0,9 = 0,63 → langsung 250.000 × 0,63 = 157.500 tanpa dua langkah.",
          "Potongan efektif = 100% − persen gabungan (100% − 63% = 37%).",
          "Diskon dua tahap selalu lebih kecil dari jumlah diskonnya; kalau opsi \"jumlah diskon\" tersedia, itu hampir pasti pengecoh.",
          "Perhatikan juga kata \"diskon 30% lalu diskon tambahan 10% untuk anggota\" — kalau pelanggan bukan anggota, diskon kedua tidak berlaku (baca detail soal).",
        ],
      },
    },
    {
      id: "bunga",
      judul: "Bunga Tabungan & Pinjaman",
      tingkat: "Sedang",
      penjelasan: [
        "Bunga tunggal dihitung selalu dari modal awal dengan rumus: bunga = modal × persen bunga × waktu (dalam tahun). Modal Rp2.000.000 dengan bunga 8% per tahun selama setengah tahun menghasilkan bunga Rp80.000, berapa pun bulan berjalan. Bunga majemuk berbeda: bunga periode berikutnya dihitung dari saldo terbaru, sehingga nilainya membesar seperti bola salju.",
        "Di SKD, yang paling sering keluar adalah bunga tunggal. Soal majemuk biasanya hanya dua periode supaya masih bisa dihitung manual, dan justru di situlah jebakannya: banyak peserta menghitungnya seolah bunga tunggal.",
      ],
      contoh: [
        {
          soal:
            "Nyala menabung Rp2.000.000 dengan bunga tunggal 8% per tahun. Besar bunga setelah 6 bulan adalah ...",
          options: ["Rp80.000", "Rp96.000", "Rp160.000", "Rp208.000"],
          jawaban: "Rp80.000",
          langkah: [
            "Ubah waktu ke tahun: 6 bulan = 0,5 tahun.",
            "Bunga = 2.000.000 × 8% × 0,5 = 2.000.000 × 0,08 × 0,5.",
            "2.000.000 × 0,08 = 160.000 per tahun; setengah tahun = 80.000.",
          ],
          jebakan:
            "Opsi Rp160.000 adalah bunga satu tahun penuh. Perhatikan satuan waktu: 6 bulan ≠ 1 tahun.",
        },
        {
          soal:
            "Tabungan Rp1.000.000 berbunga majemuk 10% per tahun. Besar tabungan setelah 2 tahun adalah ...",
          options: [
            "Rp1.200.000",
            "Rp1.210.000",
            "Rp1.220.000",
            "Rp1.331.000",
          ],
          jawaban: "Rp1.210.000",
          langkah: [
            "Tahun pertama: 1.000.000 × 1,1 = 1.100.000.",
            "Tahun kedua dihitung dari saldo baru: 1.100.000 × 1,1 = 1.210.000.",
            "Bandingkan dengan bunga tunggal: hanya Rp1.200.000 — selisihnya Rp10.000.",
          ],
          jebakan:
            "Rp1.200.000 (jawaban bunga tunggal) tersedia sebagai pengecoh. Kata kunci di soal adalah MAJEMUK — bunga tahun kedua ikut menghitung bunga tahun pertama.",
        },
      ],
      caraCepat: {
        intro:
          "Bunga tunggal cukup satu langkah: modal × persen × (bulan : 12). Bunga majemuk dua periode: modal × (1 + p)².",
        langkah: [
          "Tunggal: 2.000.000 × 8% × 6/12 → kalikan persen dengan pecahan bulan langsung (8% × 0,5 = 4%) → 80.000.",
          "Majemuk: ×(1,1)² = ×1,21 → 1.000.000 × 1,21 = 1.210.000.",
          "Bulan bukan kelipatan yang enak? Turunkan ke per bulan: 8% per tahun = 8/12 % per bulan ≈ 0,67% per bulan.",
          "Selalu cek dua kata: TUNGGAL atau MAJEMUK — satu kata ini membedakan jawaban benar dan salah.",
        ],
      },
    },
  ],
};
