import type { Bagian } from "./types";

export const STRATEGI_MATERI: Bagian = {
  id: "strategi",
  judul: "Strategi SKD & Manajemen Waktu",
  kelompokLabel: "Strategi pengerjaan",
  deskripsi:
    "Struktur SKD resmi, angka ambang batas, cara membagi waktu, dan aturan main yang sering tidak dibaca peserta (misalnya tidak ada penalti jawaban salah di TWK/TIU).",
  topik: [
    {
      id: "struktur-skd",
      judul: "Struktur SKD & Nilai Ambang Batas",
      tingkat: "Mudah",
      penjelasan: [
        "Aplikasi ini mensimulasikan SKD klasik 50 soal dalam 60 menit: TIU 30 soal (Verbal 10, Numerik 10, Figural 10), TWK 12 soal, dan TBM 8 soal. Format ini melatih tiga kemampuan inti yang tetap diuji di SKD: verbal, numerik, figural, penalaran, dan wawasan kebangsaan.",
        "Format SKD resmi terkini (KepmenPANRB No. 321 Tahun 2024) berbeda komposisinya: 110 soal dalam 100 menit — TWK 30 soal, TIU 35 soal (verbal, numerik, figural), dan TKP 45 soal (Tes Karakteristik Pribadi, soal pilihan 5 opsi bernilai 1–5). Nilai tiap jawaban benar TWK/TIU bernilai 5 poin, nilai maksimum total 550. Angka ambang batas (passing grade) umum untuk formasi umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166 — artinya kira-kira minimal 13 benar dari 30 soal TWK dan 16 benar dari 35 soal TIU. Angka pasti dapat berbeda antar tahun dan formasi, jadi selalu cek pengumuman resmi BKN dan instansi yang kamu pilih.",
        "TBM yang dilatih di aplikasi ini (silogisme, penalaran analitis) tidak lagi menjadi subtes SKD terpisah pada format terbaru, tetapi kemampuan penalarannya masih sangat terpakai di TIU dan di Seleksi Kompetensi Bidang (SKB). Jadi latihan TBM tetap investasi yang berharga, bukan waktu yang sia-sia.",
      ],
      caraCepat: {
        intro:
          "Target nilai paling aman: TWK kuat (maksimal), TIU stabil di atas ambang, TKP dijawab semua (tidak ada penalti).",
        langkah: [
          "TWK 30 soal × 5 poin = maks 150 → ini blok yang paling bisa dimaksimalkan lewat belajar hafalan, kerjakan sampai mendekati sempurna.",
          "TIU 35 soal × 5 poin = maks 175 → target minimal 16 benar (80 poin); prioritaskan verbal dan figural yang cepat, lalu numerik.",
          "TKP 45 soal × 1–5 poin = maks 225 → selalu pilih SATU opsi di semua soal (kosong = 0 poin), dan pilih opsi yang paling konstruktif menurut nilai ASN.",
          "Klasik 50 soal/60 menit (aplikasi ini) ≈ 72 detik per soal — pakai itu sebagai ritme latihan.",
          "Cek pengumuman resmi tiap tahun: ambang batas dan komposisi soal bisa berubah.",
        ],
      },
    },
    {
      id: "strategi-waktu",
      judul: "Manajemen Waktu & Aturan Main",
      tingkat: "Sedang",
      penjelasan: [
        "Dalam format klasik 50 soal/60 menit kamu punya sekitar 72 detik per soal; dalam format resmi terbaru 110 soal/100 menit sekitar 54 detik per soal. Karena itu strategi pengerjaannya sama: kerjakan soal MUDAH dan CEPAT dulu (verbal, figural polos, TWK hafalan), tandai yang membuat macet, dan kembali ke sana kalau masih ada waktu. Satu soal numerik tersulit memakan waktu tiga soal mudah — pertukaran itu buruk.",
        "Aturan main yang wajib diingat: SKD TWK/TIU tidak mengurangi nilai untuk jawaban salah, dan TKP tidak punya penalti kosong (jawaban kosong = 0, tetapi menjawab salah pun 0 — berarti selalu lebih baik menebak daripada kosong). Jadi di akhir waktu, SOAL KOSONG HARUS SUDAH TIDAK ADA. Di aplikasi ini kebiasaan itu bisa dilatih: mode simulasi memberi timer dan penilaian otomatis, lalu halaman hasil menunjukkan soal mana yang salah dan kenapa.",
      ],
      contoh: [
        {
          soal:
            "Ritme waktu yang disarankan pada format klasik (50 soal, 60 menit) untuk peserta yang numeriknya paling lambat adalah ...",
          options: [
            "Numerik dulu sampai tuntas, baru verbal dan TWK",
            "Verbal + figural + TWK cepat (~40 menit), sisanya numerik + TBM",
            "Semua soal dibaca satu per satu dari nomor 1 sampai 50",
            "Menebak semua numerik langsung di awal",
          ],
          jawaban:
            "Verbal + figural + TWK cepat (~40 menit), sisanya numerik + TBM",
          jawabanIdx: 1,
          langkah: [
            "Kumpulkan poin dari soal cepat dulu: verbal dan figural polos bisa 20–30 detik per soal.",
            "TWK hafalan dikerjakan langsung tanpa ragu — itu blok poin termurah.",
            "Sisa waktu fokus ke numerik dan penalaran, termasuk soal yang ditandai ragu.",
            "Dua menit terakhir: pastikan tidak ada kotak jawaban kosong.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Tiga kebiasaan yang menghemat paling banyak waktu: tandai-jangan-macet, hitung mundur per blok, dan kosong = nol.",
        langkah: [
          "Soal lebih dari 90 detik dan belum kelihatan pintu keluarnya → tandai, lompati.",
          "Bagi waktu per blok (verbal ~10 menit, numerik ~20, figural ~10, TWK ~8, TBM ~10, sisanya cadangan — versi 50 soal).",
          "Gunakan cara cepat dari materi di atas: tabel selisih untuk deret, faktor untuk diskon, deviasi untuk rata-rata, kotak untuk analitis.",
          "Di akhir 2 menit: isi semua jawaban yang masih kosong — tidak ada penalti salah.",
          "Setelah sesi, buka halaman hasil: lihat kategori terlemah, baca pembahasannya, dan baca materi topik itu di menu ini sebelum latihan berikutnya.",
        ],
      },
    },
  ],
};
