import type { Bagian } from "./types";

export const TIU_VERBAL: Bagian = {
  id: "verbal",
  judul: "TIU · Logika Verbal",
  kelompokLabel: "Tes Intelektual Umum — bagian Verbal",
  deskripsi:
    "Sinonim, antonim, dan analogi. Ini tipe soal paling cepat dikerjakan di SKD: tidak perlu hitungan, cukup logika bahasa. Kuasai tekniknya dan bagian ini bisa jadi sumber skor tercepat.",
  topik: [
    {
      id: "sinonim",
      judul: "Sinonim (Persamaan Kata)",
      tingkat: "Mudah",
      penjelasan: [
        "Sinonim adalah dua kata yang maknanya sama atau sangat dekat, misalnya \"cedera — luka\" atau \"sanggup — mampu\". Di soal SKD, kamu diberi satu kata kunci lalu diminta memilih di antara empat opsi kata yang maknanya paling dekat. Kuncinya bukan menghafal ribuan kata, tetapi mengenali makna inti: kata kunci diganti oleh opsi mana tanpa mengubah makna kalimat.",
        "Soal sinonim di aplikasi ini diambil dari kosakata baku KBBI yang sering muncul di SKD, seperti akurat, ambigu, anomali, hipotesis, inovasi, dan hierarki. Semua soal sudah punya pembahasan, jadi setiap kali salah kamu langsung tahu arti kata yang belum dikuasai.",
      ],
      contoh: [
        {
          soal:
            "SINONIM — Kata yang maknanya paling dekat dengan kata DILEMA adalah ...",
          options: [
            "Masalah yang tidak mudah diselesaikan",
            "Perjanjian kerja sama",
            "Keputusan yang sudah final",
            "Pernyataan yang menyerang lawan",
          ],
          jawaban: "Masalah yang tidak mudah diselesaikan",
          langkah: [
            "Cari makna inti: dilema = keadaan bimbang karena harus memilih dua pilihan yang sama-sama sulit.",
            "Uji tiap opsi: hanya \"masalah yang tidak mudah diselesaikan\" yang menggambarkan kebuntuan memilih.",
            "Opsi lain berbicara tentang perjanjian, keputusan final, atau serangan — maknanya jauh.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Jangan mencocokkan kata tanpa arah. Pasangkan kata kunci ke satu kalimat sederhana, lalu ganti dengan tiap opsi — opsi yang kalimatnya tetap natural dan maknanya sama itulah sinonimnya.",
        langkah: [
          "Buat kalimat pendek: \"Pemerintah menghadapi DILEMA.\"",
          "Ganti dilema dengan opsi satu per satu; buang opsi yang membuat kalimat janggal.",
          "Perhatikan kelas kata: jika kata kunci verba (dibatalkan), opsi yang cocok juga harus verba (dicabut), bukan nomina.",
          "Waspada kata seangkatan (satu topik) tetapi bukan sinonim, misalnya \"hukum\" berdekatan dengan \"adil\", tetapi hukum ≠ adil.",
        ],
      },
    },
    {
      id: "antonim",
      judul: "Antonim (Lawanan Kata)",
      tingkat: "Sedang",
      penjelasan: [
        "Antonim adalah lawanan kata: besar ↔ kecil, terang ↔ gelap. Tampak mudah, tetapi soal SKD sering mengecoh dengan imbuhan. Lawan kata berimbuhan tidak selalu dibentuk dengan imbuhan yang sama: lawan \"terbang\" bukan \"mendarat-kan\", tetapi \"mendarat\". Ada juga antonim berterima (kedua kata baku) versus antonim kontekstual (lawan hanya dalam konteks tertentu).",
        "Jebakan terbesar: opsi berisi kata yang berdekatan satu bidang dengan kata kunci, tetapi bukan lawannya. Karena itu uji selalu dengan kalimat, bukan dengan firasat.",
      ],
      contoh: [
        {
          soal:
            "ANTONIM — Kata yang maknanya paling berlawanan dengan kata SANGGUP adalah ...",
          options: ["Gagap", "Malas", "Lemah", "Tidak mampu"],
          jawaban: "Lemah",
          langkah: [
            "Sanggup = mampu, kuasa mengerjakan sesuatu.",
            "Lawan yang paling tepat menurut KBBI adalah lemah (sanggup ↔ lemah).",
            "\"Tidak mampu\" hanya penyulihan kalimat, bukan kata yang setara sebagai antonim dalam soal seperti ini.",
          ],
          jebakan:
            "Opsi \"tidak mampu\" dibuat terlihat paling logis. Ingat: antonim dalam soal SKD adalah LAWAN KATA, bukan kalimat negasi dari kata kunci.",
        },
      ],
      caraCepat: {
        intro:
          "Uji lawanan lewat kalimat berlawanan, dan perhatikan bentuk imbuhan kata kunci sebelum melihat opsi.",
        langkah: [
          "Kalimat asli: \"Dia SANGGUP menyelesaikan tugas itu.\"",
          "Kalimat berlawanan: \"Dia ____ menyelesaikan tugas itu.\" — isi dengan tiap opsi, pilih yang paling tepat.",
          "Kata berimbuhan peN-/ber-/ter- biasanya dilawan kata sekelasnya, bukan oleh kata yang diberi imbuhan lain.",
          "Kalau dua opsi sama-sama terasa benar, pilih yang lebih sering dipakai sebagai pasangan populer (kaya↔miskin, panjang↔pendek, gemuk↔kurus).",
        ],
      },
    },
    {
      id: "analogi",
      judul: "Analogi Verbal (Hubungan Kata)",
      tingkat: "Sulit",
      penjelasan: [
        "Analogi menguji relasi antar kata, bukan hafalan arti. Bentuknya A : B = C : ? — artinya hubungan A dengan B harus SAMA dengan hubungan C dengan jawaban. Relasi yang paling sering keluar: sebab-akibat (hujan — banjir), alat-fungsi (sapu — menyapu), benda-tempat (pesawat — hanggar), bagian-keseluruhan (sensor — mata), causa efficiens/pembuat (lukisan — pelukis), dan adik-kakak/besar-kecil (gunung — bukit).",
        "Mengapa soal ini mengecoh: pembuat soal sengaja menyediakan opsi yang punya hubungan DENGAN kata C, tetapi relasinya berbeda arah atau beda jenis. Contoh: untuk \"garam : melarutkan air\", opsi \"air : melarutkan garam\" terbalik arahnya. Kalau kamu hanya mencari kata yang berhubungan, kamu akan tertipu. Kalau kamu menguji relasi dengan kalimat yang sama persis, kamu akan lolos.",
      ],
      contoh: [
        {
          soal: "ANALOGI — DOKTER : STETOSKOP = TUKANG SOL : ...",
          options: ["Sepatu", "Palu kayu", "Paku", "Bengkel"],
          jawaban: "Palu kayu",
          langkah: [
            "Tentukan relasi A→B: dokter bekerja MEMAKAI stetoskop (alat kerja profesi).",
            "Terapkan relasi yang sama ke C: tukang sol bekerja memakai ... → palu kayu.",
            "Cek opsi pengecoh: sepatu adalah benda yang dikerjakan (objek), bengkel adalah tempat — relasinya beda jenis.",
          ],
          jebakan:
            "\"Sepatu\" dan \"bengkel\" sangat berdekatan dengan tukang sol, sehingga terasa menggoda. Relasi yang dicari adalah ALAT KERJA, bukan objek atau tempat.",
        },
        {
          soal: "ANALOGI — HUJAN : BANJIR = MALAS : ...",
          options: ["Hujan", "Kemiskinan", "Kerja keras", "Musim"],
          jawaban: "Kemiskinan",
          langkah: [
            "Relasi A→B: hujan adalah SEBAB, banjir adalah AKIBAT.",
            "Terapkan: malas (sebab) → akibat yang wajar adalah kemiskinan.",
            "\"Kerja keras\" adalah lawan kata (bukan akibat) dan \"musim\" adalah penyebab lain — keduanya pengecoh.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Kunci analogi hanya satu: tulis relasi A→B sebagai kalimat pendek, lalu uji setiap opsi dengan KALIMAT YANG SAMA PERSIS. Opsi yang membuat kalimatnya paling tepat itulah jawabannya.",
        langkah: [
          "Buat kalimat: \"A berhubungan dengan B karena [relasi].\"",
          "Contoh kalimat: \"Dokter menggunakan stetoskop.\"",
          "Uji tiap opsi dengan kalimat yang sama: \"Tukang sol menggunakan palu kayu\" ✓ / \"Tukang sol menggunakan bengkel\" ✗ (bengkel bukan dipakai, tempat itu diduduki).",
          "Pastikan ARAH relasi sama: kalau A adalah sebab dan B adalah akibat, maka C juga harus sebab dan jawaban akibat.",
          "Kalau dua opsi masih lolos, uji relasi yang lebih spesifik (mis. \"selalu\" vs \"kadang\"): pilih relasi yang paling pasti.",
        ],
      },
    },
  ],
};
