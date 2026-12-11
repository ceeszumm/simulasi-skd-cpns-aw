import type { Bagian } from "./types";

export const TWK_MATERI: Bagian = {
  id: "twk",
  judul: "TWK · Kisi-Kisi Wawasan Kebangsaan",
  kelompokLabel: "Tes Wawasan Kebangsaan",
  deskripsi:
    "TWK adalah bagian yang paling bisa dipersenjatai dengan belajar terarah: materinya terbatas dan kisi-kisinya jelas. Diurutkan dari peta besar (kisi-kisi) ke blok materi yang paling sering keluar, ditutup cara cepat menghafalnya.",
  topik: [
    {
      id: "twk-peta",
      judul: "Peta Kisi-Kisi TWK",
      tingkat: "Mudah",
      penjelasan: [
        "TWK menguji tujuh blok besar: Pancasila, UUD NRI Tahun 1945, Bhinneka Tunggal Ika, NKRI, Integritas Indonesia, Bela Negara, dan Bahasa Indonesia (kebahasaan). Soalnya bukan hafalan buta tentang tanggal — bentuk yang paling sering keluar adalah pemahaman nilai dan penerapannya dalam kehidupan berbangsa serta etika ASN, misalnya bagaimana sila kerakyatan diwujudkan pejabat, atau apa dampak korupsi terhadap integritas bangsa.",
        "Dalam SKD resmi terkini (KepmenPANRB 321/2024) TWK berisi 30 soal dengan kisi-kisi Pilar Negara, Nasionalisme, Integritas, Bela Negara, dan Bahasa Indonesia — tujuh blok klasik di atas tetap menjadi payung materinya. Aplikasi ini menyediakan 264 soal TWK yang mencakup semua blok itu, lengkap dengan pembahasan, sehingga kamu bisa berlatih sambil memetakan blok mana yang paling sering salah.",
      ],
      caraCepat: {
        intro:
          "Belajar TWK paling efisien dengan urutan: UUD dan Pancasila dulu (pondasi + soal terbanyak), lalu Bhinneka/NKRI, terakhir Integritas/Bela Negara/Bahasa.",
        langkah: [
          "Buat kartu A5 per blok: satu sisi kunci istilah, sisi lain contoh soal yang pernah salah.",
          "Fokus pada tanggal dan dokumen paling populer: Sumpah Pemuda (28-10-1928), Proklamasi (17-8-1945), sidang BPUPKI (29 Mei–1 Juni 1945), Piagam Jakarta (22-6-1945), pengesahan UUD (18-8-1945), amandemen UUD 4 kali (1999–2002).",
          "Untuk soal nilai (integritas, bela negara), jawaban yang benar biasanya opsi yang berpihak pada kejujuran, tanggung jawab, dan kepentingan publik — bukan yang paling \"praktis\".",
          "Kerjakan latihan TWK di aplikasi ini per blok dan catat yang salah di kartu — dua putaran latihan biasanya cukup untuk kuasainya.",
        ],
      },
    },
    {
      id: "twk-pancasila",
      judul: "Pancasila: Rumusan, Simbol & Nilai",
      tingkat: "Sedang",
      penjelasan: [
        "Kunci inti Pancasila yang paling sering ditanya: nama Pancasila berasal dari bahasa Sanskerta (panca = lima, sila = dasar/peraturan); rumusan pertama kali disepakati dalam Piagam Jakarta 22 Juni 1945 oleh Panitia Sembilan; kelima sila adalah satuan yang bulat dan utuh — tidak boleh dipisah, dipilih sebagian, atau diubah urutannya; sila pertama berfungsi sebagai sila yuridis constitusional (menjiwai sila-sila lain).",
        "Simbol per sila pada perisai Garuda Pancasila: bintang emas bersudut lima berlatar hitam (Ketuhanan Yang Maha Esa), rantai emas berlatar merah (perikemanusiaan yang adil dan beradab), pohon beringin berlatar hitam (persatuan Indonesia), kepala banteng berlatar merah (kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan), padi dan kapas berlatar putih (keadilan sosial bagi seluruh rakyat Indonesia). Soal juga sering menanyai penerapan sila dalam perilaku ASN — jawabannya selalu opsi yang mengutamakan musyawarah, kesetaraan, dan kepentingan bersama.",
      ],
      contoh: [
        {
          soal: "Sila-sila Pancasila merupakan satuan yang bulat dan utuh, artinya ...",
          options: [
            "Tidak dapat dipisah-pisahkan dan sama pentingnya satu sama lain",
            "Boleh dipilih sebagian sesuai kebutuhan masyarakat",
            "Sila pertama paling penting daripada yang lain",
            "Urutannya dapat diubah sesuai keadaan",
          ],
          jawaban: "Tidak dapat dipisah-pisahkan dan sama pentingnya satu sama lain",
          jawabanIdx: 0,
          langkah: [
            "Kata kunci \"bulat dan utuh\" bermakna kesatuan nilai: tiap sila saling menjiwai.",
            "Konsekuensinya: tidak boleh dipisah, tidak boleh dipilih sebagian, dan urutannya tidak boleh diubah.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Hafal tabel tiga kolom: SILA — SIMBOL — LATAR WARNA. Dari satu tabel itu, mayoritas soal simbol langsung tertjawab.",
        langkah: [
          "Bintang (hitam) → sila 1; Rantai (merah) → sila 2; Beringin (hitam) → sila 3; Banteng (merah) → sila 4; Padi-kapas (putih) → sila 5.",
          "Pola warna bergantian hitam-merah-hitam-merah-putih.",
          "Tanggal golden: Piagam Jakarta 22 Juni 1945 (hari lahir Pancasila), BPUPKI 29 Mei–1 Juni 1945 (sidang perumusan dasar negara), PPKI 18 Agustus 1945 (sah sebagai dasar negara dalam UUD).",
          "Untuk soal penerapan: musyawarah, gotong royong, dan pembagian keadilan adalah kata kunci jawaban yang benar.",
        ],
      },
    },
    {
      id: "twk-uud",
      judul: "UUD NRI Tahun 1945 & Pasal Penting",
      tingkat: "Sedang",
      penjelasan: [
        "UUD NRI Tahun 1945 disahkan PPKI pada 18 Agustus 1945 dan telah diamandemen empat kali (1999, 2000, 2001, 2002). Strukturnya: Pembukaan (empat alinea, tidak dapat diubah — Pasal 37 ayat 5), batang tubuh berisi pasal-pasal, dan (sebelum amandemen) penjelasan. Pasal yang paling sering keluar: Pasal 1 ayat (1) negara Indonesia ialah negara kesatuan berbentuk republik; Pasal 1 ayat (2) kedaulatan berada di tangan rakyat; Pasal 1 ayat (3) negara adalah negara hukum; Pasal 27 dan 28A–28J tentang hak asasi; Pasal 31 hak pendidikan; Pasal 33 perekonomian (dipedomani perekonomian nasional); Pasal 34 kesejahteraan sosial; Pasal 37 cara mengubah UUD.",
        "Soal juga sering menyentuh lembaga negara dan sejarah singkat: BPUPKI dibentuk April 1945, PPKI yang kemudian menyahkan UUD, serta MPR sebagai pemegang kekuasaan konstitusi (mengubah dan menetapkan UUD). Perhatikan detail kata pada opsi — pembuat soal gemar menukar lembaga (PPKI ↔ BPUPKI ↔ KNIP) dan tanggal.",
      ],
      caraCepat: {
        intro:
          "Hafalkan angka kunci: 1 (kesatuan-republik), 2 (kedaulatan rakyat), 3 (negara hukum) di Pasal 1 — lalu rentang HAM 28A–28J dan Pasal 31/33/34 untuk bidang pendidikan-ekonomi-sosial.",
        langkah: [
          "Pasal 1: (1) NKRI berbentuk republik, (2) kedaulatan di tangan rakyat, (3) negara hukum.",
          "HAM: Pasal 28A–28J (sembilan ayat kebebasan dasar) ditambah Pasal 27 (persamaan hukum).",
          "Pendidikan 31, ekonomi 33, kesejahteraan sosial 34 — urutan abjad kejutan: Ekonomi-Eduksi-Sosial = 33-31-34.",
          "Amandemen empat kali: 1999, 2000, 2001, 2002 — satu per tahun, empat tahun berturut-turut.",
          "Tanggal sah UUD = tanggal proklamasi + 1 hari (17 → 18 Agustus 1945).",
        ],
      },
    },
    {
      id: "twk-bhinneka-nkri",
      judul: "Bhinneka Tunggal Ika & NKRI",
      tingkat: "Sulit",
      penjelasan: [
        "Semboyan Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu) berasal dari Kakawin Sutasoma karya Mpu Tantular pada era Kerajaan Majapahit, dan ditulis pada pita yang dicengkeram cakar Garuda Pancasila. Maknanya menjadi dasar integrasi nasional: keragaman suku, agama, bahasa, dan budaya disatukan dalam satu kesatuan wilayah dan identitas kebangsaan. Soal mengecoh dengan menukar pujangga atau kerajaan — Mpu Tantular/Majapahit adalah pasangan yang benar, bukan Mpu Prapanca (Nagarakretagama) atau kerajaan lain.",
        "Blok NKRI menguji konsep wilayah dan geopolitik: negara kesatuan berbentuk republik (Pasal 1 ayat 1), Indonesia sebagai negara kepulauan (archipelago) dengan pandangan wawasan nusantara, pembagian administratif dari provinsi → kabupaten/kota → kecamatan → desa/kelurahan, serta perbedaan geopolitik (pengaruh keadaan geografis terhadap politik dan persatuan) dengan geostrategi (cara mencapai tujuan nasional berdasarkan kondisi geografis). Dua kata itu sering ditukar di opsi pengecoh.",
      ],
      contoh: [
        {
          soal: "Semboyan Bhinneka Tunggal Ika berasal dari ...",
          options: [
            "Kitab Nagarakretagama karya Mpu Prapanca",
            "Kakawin Sutasoma karya Mpu Tantular",
            "Piagam Jakarta yang disusun Panitia Sembilan",
            "Kidung Harsawijaya era Kerajaan Kediri",
          ],
          jawaban: "Kakawin Sutasoma karya Mpu Tantular",
          jawabanIdx: 1,
          langkah: [
            "Ingat pasangan: Sutasoma–Tantular–Majapahit.",
            "Nagarakretagama (karya Mpu Prapanca) adalah catatan perjalanan Hayam Wuruk — sering dipakai sebagai pengecoh.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Untuk Bhinneka dan NKRI, hafal pasangan-istilah, bukan kalimat: Tantular–Sutasoma–Majapahit; semboyan–pita–cakar Garuda; geopolitik–geografis vs geostrategi–langkah.",
        langkah: [
          "Bhinneka Tunggal Ika: Sutasoma, Mpu Tantular, era Majapahit, tertulis di pita merah yang digenggam cakar Garuda.",
          "Geopolitik = pengaruh geografis terhadap politik nasional; geostrategi = strategi mencapai tujuan nasional berdasar kondisi geografis.",
          "Administratif (tertinggi → terendah): Provinsi → Kabupaten/Kota → Kecamatan → Desa/Kelurahan.",
          "Integrasi nasional = proses menyatukan keragaman ke dalam satu kesatuan wilayah/identitas — bukan penyeragaman budaya.",
        ],
      },
    },
    {
      id: "twk-integritas-bela-bahasa",
      judul: "Integritas, Bela Negara & Bahasa Indonesia",
      tingkat: "Sulit",
      penjelasan: [
        "Integritas Indonesia menguji etika ASN dan anti-korupsi: integritas berarti keutuhan antara ucapan, sikap, dan perbuatan; ASN diatur UU No. 5 Tahun 2014 dengan nilai dasar berAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif) sebagai core values ASN. Soal berbentuk kasus: pilih perilaku yang jujur, transparan, dan berpihak pada kepentingan publik; tolak gratifikasi; hindari benturan kepentingan.",
        "Bela Negara mencakup komponen kewargaan (disiplin, loyal, berkorban untuk negara), komponen kebangsaan (percaya diri sebagai bangsa, cinta tanah air), dan semangat 45. Bahasa Indonesia diuji kedudukan dan fungsinya: Pasal 36 UUD menetapkan bahasa negara adalah bahasa Indonesia; sebagai bahasa NASIONAL fungsinya lambang kebanggaan kebangsaan, bahasa identitas (penanda jati diri), alat pemersatu berbagai daerah, dan alat komunikasi antarbudaya; sebagai bahasa NEGARA ia bahasa resmi kenegaraan dan bahasa pengantar pendidikan. Pengecoh yang umum: menukar fungsi bahasa nasional dengan fungsi bahasa negara, atau menulis kedudukan bahasa Indonesia sebagai \"bahasa resmi\" padahal yang ditanya \"fungsi sebagai bahasa nasional\".",
      ],
      caraCepat: {
        intro:
          "Tiga blok ini paling cepat dikuasai lewat kata kunci: BerAKHLAK (7 nilai ASN), semangat 45, dan 4 fungsi bahasa nasional + 4 fungsi bahasa negara.",
        langkah: [
          "BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif — ingat singkatan B-A-K-H-L-A-K.",
          "Soal kasus integritas: jawaban benar selalu yang menghindari konflik kepentingan dan melaporkan, bukan yang menyembunyikan atau menguntungkan pribadi.",
          "Bela negara non-fisik: wujud paling sering ditanya adalah kerja keras, disiplin, taklif, dan kesetiaan pada negara dalam profesi masing-masing.",
          "Fungsi bahasa NASIONAL (4): lambang kebanggaan kebangsaan, lambang identitas bangsa, alat pemersatu berbagai daerah, alat penghubung antarbudaya dan antarbahasa.",
          "Fungsi bahasa NEGARA (4): bahasa resmi kenegaraan, bahasa pengantar resmi pendidikan, sarana resmi hubungan tingkat nasional, bahasa resmi hubungan antarnegara.",
          "Baca dua kata pada penanya: \"bahasa nasional\" atau \"bahasa negara\" — jawabannya bergantung kata itu.",
        ],
      },
    },
  ],
};
