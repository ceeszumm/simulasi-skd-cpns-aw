// ============================================================
// Daftar bab "Latihan per Bab" — TIU, TKP, dan TWK mengikuti
// struktur SKD CPNS 2026. Setiap bab memuat soal yang diberi
// tag `bab` pada saat bank dibangun (lihat src/lib/bank/*).
// ============================================================

import { QUESTIONS, type Kelompok, type Question } from "./questions";

export interface BabDef {
  id: string;
  label: string;
  kelompok: "TIU" | "TKP" | "TWK";
  /** Satu baris: apa yang dilatih di bab ini. */
  deskripsi: string;
}

export const BAB_DEFS: BabDef[] = [
  // ---------- TIU · Verbal ----------
  {
    id: "tiu-sinonim-antonim",
    label: "Sinonim & Antonim",
    kelompok: "TIU",
    deskripsi: "Kata yang maknanya sama dan berlawanan — inti soal kosakata TIU.",
  },
  {
    id: "tiu-analogi-kata",
    label: "Analogi Kata & Kalimat",
    kelompok: "TIU",
    deskripsi: "Hubungan makna antarkata (A : B = C : ...) — sebab-akibat, alat-fungsi, benda-tempat.",
  },
  {
    id: "tiu-pola-kalimat",
    label: "Pola Kalimat",
    kelompok: "TIU",
    deskripsi: "Mengenali struktur kalimat (S-P-O-K, pasif, syarat, sebab) dan pilih kalimat berpola sama.",
  },
  // ---------- TIU · Numerik ----------
  {
    id: "tiu-operasi-hitung",
    label: "Operasi Hitung",
    kelompok: "TIU",
    deskripsi: "Kombinasi kali-bagi-tambah-kurang dengan aturan urutan pengerjaan.",
  },
  {
    id: "tiu-pecahan",
    label: "Pecahan",
    kelompok: "TIU",
    deskripsi: "Tambah, kurang, sederhanakan, dan bandingkan pecahan.",
  },
  {
    id: "tiu-desimal",
    label: "Desimal",
    kelompok: "TIU",
    deskripsi: "Operasi dan perbandingan bilangan desimal serta nilai tempatnya.",
  },
  {
    id: "tiu-persen",
    label: "Persen, Diskon & Bunga",
    kelompok: "TIU",
    deskripsi: "Persentase, diskon berantai, bunga tabungan, dan upah kerja.",
  },
  {
    id: "tiu-pola-bilangan",
    label: "Pola Bilangan & Deret",
    kelompok: "TIU",
    deskripsi: "Deret aritmetika, geometri, Fibonacci, kuadrat, dan deret bercampur.",
  },
  {
    id: "tiu-perbandingan-kuantitatif",
    label: "Perbandingan Kuantitatif",
    kelompok: "TIU",
    deskripsi: "Membandingkan besaran (tinggi, berat, jumlah) dari informasi tersirat.",
  },
  {
    id: "tiu-senilai",
    label: "Perbandingan Senilai & Tidak Senilai",
    kelompok: "TIU",
    deskripsi: "Rasio, proporsi, pembagian uang, dan soal pekerja-waktu (tidak senilai).",
  },
  {
    id: "tiu-tabel",
    label: "Membaca Tabel & Data",
    kelompok: "TIU",
    deskripsi: "Menyimpulkan jumlah, selisih, rata-rata, dan nilai terbesar dari tabel.",
  },
  {
    id: "tiu-cerita",
    label: "Soal Cerita: Jarak, Umur & Rata-rata",
    kelompok: "TIU",
    deskripsi: "Kecepatan-waktu, umur, komposisi persen, dan rata-rata gabungan.",
  },
  // ---------- TIU · Penalaran (dari bank skolastik) ----------
  {
    id: "tiu-silogisme",
    label: "Silogisme",
    kelompok: "TIU",
    deskripsi: "Premis → kesimpulan yang pasti sah; kunci soal penalaran TIU.",
  },
  {
    id: "tiu-analitis",
    label: "Penalaran Analitis",
    kelompok: "TIU",
    deskripsi: "Susunan hari, posisi barisan, dan perbandingan usia dari petunjuk terbatas.",
  },
  // ---------- TIU · Figural ----------
  {
    id: "tiu-figural-seri",
    label: "Figural: Seri Gambar",
    kelompok: "TIU",
    deskripsi: "Gambar berurutan dengan pola rotasi, penambahan elemen, dan perpindahan posisi.",
  },
  {
    id: "tiu-figural-cermin",
    label: "Figural: Cermin & Rotasi",
    kelompok: "TIU",
    deskripsi: "Membedakan pencerminan dari rotasi — pengecoh paling sering dijumpai.",
  },
  {
    id: "tiu-figural-beda",
    label: "Figural: Beda Gambar",
    kelompok: "TIU",
    deskripsi: "Mencari satu gambar yang tidak sekelompok dengan yang lain.",
  },
  {
    id: "tiu-figural-analogi",
    label: "Figural: Analogi Gambar",
    kelompok: "TIU",
    deskripsi: "Hubungan dua gambar diterapkan ke pasangan gambar berikutnya.",
  },
  // ---------- TKP ----------
  {
    id: "tkp-pelayanan",
    label: "Pelayanan Publik",
    kelompok: "TKP",
    deskripsi: "Orientasi melayani: proaktif, sabar, dan solutif menghadapi warga.",
  },
  {
    id: "tkp-profesionalisme",
    label: "Profesionalisme & Etika",
    kelompok: "TKP",
    deskripsi: "Kompetensi, integritas kerja, etika ASN, dan tanggung jawab atas hasil.",
  },
  {
    id: "tkp-jejaring",
    label: "Jejaring Kerja",
    kelompok: "TKP",
    deskripsi: "Membangun kolaborasi antarunit, lintas instansi, dan dengan mitra.",
  },
  {
    id: "tkp-tik",
    label: "Teknologi Informasi & Komunikasi",
    kelompok: "TKP",
    deskripsi: "Pemanfaatan teknologi kerja, keamanan data, dan adaptasi sistem digital.",
  },
  {
    id: "tkp-sosial",
    label: "Sosial Budaya",
    kelompok: "TKP",
    deskripsi: "Toleransi, keragaman, gotong royong, dan kerja sama lintas latar.",
  },
  {
    id: "tkp-radikal",
    label: "Anti Radikalisme",
    kelompok: "TKP",
    deskripsi: "Sikap moderat, menolak intoleransi & kekerasan, menjaga kebhinekaan.",
  },
  // ---------- TWK ----------
  {
    id: "twk-pancasila",
    label: "Pancasila & Pengamalannya",
    kelompok: "TWK",
    deskripsi: "Rumusan, lambang, sejarah perumusan, dan contoh pengamalan tiap sila.",
  },
  {
    id: "twk-uud",
    label: "UUD NRI 1945 & Lembaga Negara",
    kelompok: "TWK",
    deskripsi: "Pasal-pasal penting, amendemen, kewenangan MPR/DPR/DPD, MK, MA, dan KY.",
  },
  {
    id: "twk-nasionalisme",
    label: "Nasionalisme & Sejarah Perjuangan",
    kelompok: "TWK",
    deskripsi: "Pergerakan nasional, proklamasi, Sumpah Pemuda, dan semangat kebangsaan.",
  },
  {
    id: "twk-nkri",
    label: "Pilar NKRI & Bhinneka Tunggal Ika",
    kelompok: "TWK",
    deskripsi: "Negara kesatuan, wawasan nusantara, keberagaman, dan persatuan.",
  },
  {
    id: "twk-integritas",
    label: "Integritas & Etika ASN",
    kelompok: "TWK",
    deskripsi: "Netralitas, merit system, nilai BerAKHLAK, dan antikorupsi.",
  },
  {
    id: "twk-bela",
    label: "Bela Negara",
    kelompok: "TWK",
    deskripsi: "Bentuk fisik & nonfisik, dasar hukum, dan bela negara sehari-hari.",
  },
  {
    id: "twk-gagasan",
    label: "Gagasan Utama (Ide Pokok)",
    kelompok: "TWK",
    deskripsi: "Menemukan ide pokok dan pikiran utama paragraf.",
  },
  {
    id: "twk-kalimat",
    label: "Kalimat Efektif & Kebahasaan",
    kelompok: "TWK",
    deskripsi: "Kalimat efektif, kata baku KBBI, dan makna idiom.",
  },
];

export const BAB_GROUP_META: Record<BabDef["kelompok"], { label: string; sub: string; color: string }> = {
  TIU: {
    label: "TIU — Tes Inteligensi Umum",
    sub: "Verbal, numerik, penalaran, dan figural (35 soal di SKD 2026)",
    color: "#2563eb",
  },
  TKP: {
    label: "TKP — Tes Karakter Pribadi",
    sub: "Enam aspek karakter ASN; 45 soal di SKD 2026 (bobot skor terbesar)",
    color: "#059669",
  },
  TWK: {
    label: "TWK — Tes Wawasan Kebangsaan",
    sub: "Pancasila, UUD, nasionalisme, NKRI, integritas, bela negara, dan bahasa",
    color: "#d97706",
  },
};

// ---------- pool soal per bab ----------

const BAB_IDS = new Set(BAB_DEFS.map((b) => b.id));

export const BAB_POOLS: Record<string, Question[]> = {};
for (const b of BAB_DEFS) BAB_POOLS[b.id] = [];
for (const q of QUESTIONS) {
  if (q.bab && BAB_POOLS[q.bab]) BAB_POOLS[q.bab].push(q);
}

export const BAB_INDEX: Map<string, Question[]> = new Map(
  BAB_DEFS.map((b) => [b.id, BAB_POOLS[b.id]])
);

export function getBab(id: string): BabDef {
  const b = BAB_DEFS.find((x) => x.id === id);
  if (!b) throw new Error(`Bab ${id} tidak ditemukan`);
  return b;
}

/** Label bab untuk ditampilkan di hasil & riwayat; null bila bukan sesi bab. */
export function babLabelOf(id: string | undefined): string | null {
  if (!id || !BAB_IDS.has(id)) return null;
  return getBab(id).label;
}
