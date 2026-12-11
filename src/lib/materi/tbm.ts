import type { Bagian } from "./types";

export const TBM_MATERI: Bagian = {
  id: "tbm",
  judul: "TBM · Silogisme & Penalaran",
  kelompokLabel: "Tes Bakat Skolastik — penalaran",
  deskripsi:
    "Silogisme dan penalaran analitis adalah soal tersulit di SKD menurut banyak peserta — bukan karena hitungannya, tetapi karena pengecohnya menyerang cara berpikir: pengetahuan umum yang menggoda, kata \"sebagian\" yang diam-diam menghancurkan kesimpulan, dan posisi kiri-kanan yang tertukar. Materi ini diurutkan dari paling mudah (ide pokok) ke paling sulit (penalaran analitis).",
  topik: [
    {
      id: "ide-pokok",
      judul: "Ide Pokok & Kalimat Utama Paragraf",
      tingkat: "Mudah",
      penjelasan: [
        "Ide pokok adalah inti pembicaraan paragraf — kalau paragraf dipadatkan menjadi satu kalimat, itulah ide pokoknya. Kalimat yang memuat ide pokok disebut kalimat utama; kalimat lainnya adalah kalimat penjelas (contoh, alasan, data pendukung). Letaknya mengikuti tipe paragraf: paragraf DEDUKTIF meletakkan ide pokok di awal (dulu inti, lalu dijelaskan), paragraf INDUKTIF di akhir (dulu contoh-data, lalu ditarik intinya), dan paragraf campuran di awal sekaligus diulang di akhir.",
        "Penanya di soal biasanya \"ide pokok paragraf tersebut adalah ...\" atau \"kalimat utama paragraf itu terdapat pada ...\". Pengecohnya adalah kalimat berisi contoh keren atau data menarik yang sering muncul di paragraf, sehingga terasa penting — padahal itu hanya penjelas.",
      ],
      contoh: [
        {
          soal:
            "(1) Membaca buku fisik memberi keuntungan yang sulit digantikan gawai. (2) Kertas tidak mengirim pemberitahuan yang memecah konsentrasi. (3) Halaman fisik juga membantu otak memetakan isi buku secara ruang. (4) Karena itu, peminjam perpustakaan di kalangan pelajar justru bertambah. Ide pokok paragraf tersebut adalah ...",
          options: [
            "Kertas tidak mengirim pemberitahuan",
            "Membaca buku fisik memberi keuntungan yang sulit digantikan gawai",
            "Peminjam perpustakaan bertambah",
            "Gawai mengganggu konsentrasi pelajar",
          ],
          jawaban: "Membaca buku fisik memberi keuntungan yang sulit digantikan gawai",
          jawabanIdx: 1,
          langkah: [
            "Kalimat (2) dan (3) adalah penjelas/alasan — keduanya mendukung kalimat (1).",
            "Kalimat (4) adalah penutup akibat, bukan inti pembicaraan.",
            "Inti paragraf ada di kalimat (1): keunggulan membaca buku fisik — paragraf deduktif.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Dua uji cepat: uji pencoret dan uji perwakilan. Ide pokok adalah kalimat yang bila dicoret, paragraf kehilangan arah; dan ia mewakili SESELURUH paragraf, bukan satu contoh.",
        langkah: [
          "Cari kata yang paling sering muncul/variasinya di paragraf — tema ide pokok berputar di situ.",
          "Buang kalimat contoh dan kalimat data (biasanya diawali \"misalnya\", \"contohnya\", atau berisi angka).",
          "Kalimat utama biasanya berada di kalimat PERTAMA (deduktif) atau TERAKHIR (induktif); paragraf campuran menaruhnya di awal dan diulang di akhir.",
          "Uji perwakilan: apakah opsi hanya membicarakan satu kalimat? Kalau ya, itu pengecoh.",
        ],
      },
    },
    {
      id: "ejaan-efektif",
      judul: "Ejaan (PUEBI) & Kalimat Efektif",
      tingkat: "Sedang",
      penjelasan: [
        "Soal ejaan SKD berkutat pada empat aturan yang paling sering salah: (1) kata depan \"di\" ditulis TERPISAH (di rumah, di meja) sedangkan awalan di- ditulis SERANGKAI (diambil, dimakan); (2) huruf kapital untuk nama gelar yang menyatu dengan nama (Gubernur Pramono) tetapi kecil bila diikuti nama sebelum gelar (Pramono gubernur Jakarta); (3) partikel -lah, -kah, -tah ditulis serangkai; (4) kata hubung di-, ke-, dari- serangkai (dimana-mana bukan bentuk baku). Soal kalimat efektif menanyakan kalimat yang hemat, logis, dan tidak berbelit — pengecohnya kalimat bertele-tele atau logikanya terbalik.",
        "Bagian ini membalikkan kebiasaan menulis chat sehari-hari: di chat kita menulis \"dimakan apa dia\" tanpa peduli bentuk, sedangkan SKD menilai bentuk bakunya. Latihan mengenali pola \"di + kata\" lebih aman daripada menghafal daftar kata.",
      ],
      contoh: [
        {
          soal: "Penulisan yang sesuai dengan kaidah ejaan adalah ...",
          options: [
            "Surat itu ditempatkan diatas meja di kantor kelurahan.",
            "Surat itu ditempatkan di atas meja di kantor kelurahan.",
            "Surat itu di tempatkan di atas meja di kantor kelurahan.",
            "Surat itu di letakkan diatas meja di kantor kelurahan.",
          ],
          jawaban: "Surat itu ditempatkan di atas meja di kantor kelurahan.",
          jawabanIdx: 1,
          langkah: [
            "\"ditempatkan\" = awalan di- + kata dasar → SERANGKAI (ada tindakan, ada subjek pelakunya).",
            "\"di atas meja\" = kata depan di + tempat → TERPISAH.",
            "Hanya opsi kedua yang memenuhi keduanya sekaligus.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Uji ganti untuk \"di\": kalau bisa diganti \"ke dalam / ke atas / kepada\", tulis TERPISAH. Kalau tidak bisa diganti apa pun (karena di- menempel sebagai awalan), tulis SERANGKAI.",
        langkah: [
          "\"di atas meja\" → \"ke atas meja\" (masuk akal) → terpisah ✓.",
          "\"ditempatkan\" → \"ke tempatkan\" (tidak masuk akal) → serangkai ✓.",
          "Nama gelar + nama = kapital dua-duanya; nama + jabatan setelahnya = jabatan huruf kecil.",
          "Kalimat efektif: cari kata berulang dan bentuk pasif berbelit — kalimat paling pendek yang tetap lengkap maknanya biasanya paling efektif.",
        ],
      },
    },
    {
      id: "silogisme",
      judul: "Silogisme (Penarikan Kesimpulan)",
      tingkat: "Sulit",
      penjelasan: [
        "Silogisme memberi dua premis dan menanyakan kesimpulan yang SAH. Karena itu satu-satunya sumber kebenaran adalah premis itu sendiri — bukan pengetahuan umummu tentang kucing, dokter, atau pekerjaan. Pola yang paling sering muncul di SKD: (1) Semua A adalah B + X adalah A → X PASTI B; (2) Tidak ada A yang V + X adalah A → X PASTI tidak V; (3) Semua A adalah B + sebagian B adalah C → TIDAK DAPAT DISIMPULKAN; (4) bentuk majemuk: Semua A adalah B + Semua B adalah C → Semua A adalah C.",
        "Dua pengecoh paling mematikan. Pertama, kebalikan arah: \"Semua kucing adalah hewan\" TIDAK berarti \"Semua hewan adalah kucing\" — membalik premis semesta (konvers) adalah kesimpulan yang salah. Kedua, kata \"sebagian\": \"sebagian B adalah C\" tidak menjamin bagian itu menyentuh A, sehingga kesimpulan apa pun yang menghubungkan A dan C sahnya tidak dapat ditarik. Opsi \"Tidak dapat disimpulkan\" sering terlihat \"lemah\", padahal justru itu jawaban paling benar pada soal jenis ketiga.",
        "Hati-hati juga dengan tingkat kepastian: \"pasti\" hanya sah bila premis menutup semua kemungkinan; \"mungkin\" bersifat aman tetapi tidak menjawab apa yang diminta. Baca kata pada penanya: \"kesimpulan yang PASTI benar\" berbeda dengan \"yang MUNGKIN benar\".",
      ],
      contoh: [
        {
          soal:
            "Semua benda di rak itu adalah buku. Kamus itu ada di rak tersebut. Kesimpulan yang tepat adalah ...",
          options: [
            "Kamus itu pasti buku.",
            "Buku itu pasti kamus.",
            "Kamus itu mungkin bukan buku.",
            "Tidak dapat disimpulkan.",
          ],
          jawaban: "Kamus itu pasti buku.",
          jawabanIdx: 0,
          langkah: [
            "Premis 1: semua benda di rak ⊂ buku (semua anggota rak adalah buku).",
            "Premis 2: kamus ∈ benda di rak.",
            "Maka kamus pasti masuk himpunan buku → \"kamus itu pasti buku\" sah.",
            "Opsi \"buku itu pasti kamus\" adalah pembalikan arah — tidak sah.",
          ],
        },
        {
          soal:
            "Semua pekerja pabrik Rajawali dibayar setiap tanggal 25. Sebagian orang yang dibayar setiap tanggal 25 bekerja di gudang. Kesimpulan yang tepat adalah ...",
          options: [
            "Sebagian pekerja Rajawali bekerja di gudang.",
            "Semua pekerja gudang adalah pekerja Rajawali.",
            "Sebagian pekerja Rajawali tidak dibayar tanggal 25.",
            "Tidak dapat disimpulkan.",
          ],
          jawaban: "Tidak dapat disimpulkan.",
          jawabanIdx: 3,
          langkah: [
            "Premis 1: pekerja Rajawali ⊂ orang yang dibayar tanggal 25.",
            "Premis 2: sebagian orang yang dibayar tanggal 25 bekerja di gudang — dan \"sebagian\" itu BISA saja seluruhnya di luar pekerja Rajawali.",
            "Tidak ada jaminan himpunan gudang menyentuh himpunan Rajawali → tidak ada kesimpulan yang sah.",
          ],
          jebakan:
            "Opsi pertama terasa \"wajar\" karena di dunia nyata pabrik memang punya gudang. Itulah godaan pengetahuan umum — dalam silogisme, dunia nyata tidak boleh ikut ditanya.",
        },
      ],
      caraCepat: {
        intro:
          "Gambar himpunan (lingkaran) atau tulis panah, lalu uji kesimpulan dengan CONTOH KONKRIT. Lima detik menggambar menghemat dua menit ragu.",
        langkah: [
          "Tulis premis sebagai panah satu arah: Semua A adalah B → A → B. Tidak ada A yang V → A ↛ V.",
          "Uji opsi: setiap \"Semua B adalah A\" atau \"Semua C adalah B\" dari A→B adalah SALAH (membalik panah).",
          "Kata \"sebagian\" = tidak menutup kemungkinan; gabungan premis yang salah satu berisi \"sebagian\" hampir selalu berujung \"tidak dapat disimpulkan\".",
          "Uji konkrit: ganti A, B, C dengan benda nyata (kucing, hewan, burung) dan lihat apakah kesimpulan bisa gagal. Bisa gagal = bukan kesimpulan sah.",
          "Patuhi dunia soal: bila premis bilang \"semua pensil di tas itu merah\", jangan protes \"padahal pensil hitam ada\" — ikuti saja premisnya.",
        ],
      },
    },
    {
      id: "analitis",
      judul: "Penalaran Analitis (Urutan Hari, Barisan, Posisi)",
      tingkat: "Sulit Sekali",
      penjelasan: [
        "Soal analitis memberi 4–5 orang atau kegiatan dan sekelompok kendala posisi: \"B tepat sebelum C\", \"A paling depan\", \"E tidak di ujung\", \"R tepat di sebelah kanan S\", \"T bekerja dua hari setelah U\". Tugasmu menyusun susunan lengkap atau menemukan posisi salah satu orang. Ini soal tersulit di TBM karena kendalanya berlapis dan pembacaannya mudah tergeser (\"tepat sebelum\" berbeda dengan \"sebelum\").",
        "Tiga konvensi yang harus dibedakan: (1) \"TEPAT sebelum/sesudah/di antara\" = menempel persis, tanpa celah; \"sebelum\" saja = di posisi mana pun yang lebih awal; (2) \"kiri/kanan\" pada barisan dilihat dari sudut pandang yang disebut soal (biasanya dari barisan itu sendiri — periksa kalimat pengantar); (3) \"di antara\" tidak selalu tepat di tengah bila jumlahnya genap. Jangan mengasumsikan — baca ulang kalimat kendalanya.",
      ],
      contoh: [
        {
          soal:
            "Lima orang — Alia, Bimo, Citra, Dodi, dan Elang — antre dari depan ke belakang. (1) Alia antre paling depan. (2) Bimo tepat di depan Citra. (3) Elang tepat di belakang Citra. (4) Dodi tidak tepat di belakang Citra. Urutan dari depan ke belakang adalah ...",
          options: [
            "Alia, Bimo, Citra, Elang, Dodi",
            "Alia, Citra, Bimo, Dodi, Elang",
            "Bimo, Citra, Alia, Dodi, Elang",
            "Alia, Bimo, Citra, Dodi, Elang",
          ],
          jawaban: "Alia, Bimo, Citra, Elang, Dodi",
          jawabanIdx: 0,
          langkah: [
            "Isi yang paling pasti dulu: Alia posisi 1.",
            "Paket berpasangan: Bimo–Citra menempel (Bimo depan Citra), dan Elang tepat di belakang Citra → paket tiga: Bimo, Citra, Elang.",
            "Sisa kotak 2–5 untuk paket itu + Dodi. Paket harus mulai di kotak 2 → Bimo 2, Citra 3, Elang 4.",
            "Dodi otomatis posisi 5. Cek kendala 4: Dodi tepat di belakang Citra? Tidak, di belakangnya Elang → kendala terpenuhi. Urutan: Alia, Bimo, Citra, Elang, Dodi.",
          ],
          jebakan:
            "Opsi keempat (Alia, Bimo, Citra, Dodi, Elang) menaruh Dodi tepat di belakang Citra — melanggar kendala (4) dan merusak kendala (3). Selalu verifikasi SEMUA kendala sebelum memilih.",
        },
      ],
      caraCepat: {
        intro:
          "Metode lima kotak: gambar 5 kotak berlabel posisi 1–5, isi kendala yang PASTI dulu, masukkan paket berpasangan, sisanya jatuh sendiri.",
        langkah: [
          "Gambar kotak sesuai banyaknya orang, beri nomor. Untuk soal hari, tulis Senin–Jumat; untuk usia, garis bilangan.",
          "Isi dulu yang posisinya PASTI (\"paling depan\", \"di hari Rabu\", \"paling tua\").",
          "Gabungkan pasangan yang menempel (tepat sebelum/sesudah/di sebelah) menjadi satu PAKET, lalu letakkan paket — bukan orangnya satu-satu.",
          "Tandai kendala larangan (\"tidak\", \"bukan\") untuk posisi yang tersisa.",
          "Verifikasi ulang: baca tiap kendala sambil menunjuk susunanmu. Satu kendala terlanggar = susunan salah.",
          "Soal \"siapa posisi ke-3\" atau \"tepat di sebelah X\" dijawab dari sketsa, bukan dari membayangkan.",
        ],
      },
    },
  ],
};
