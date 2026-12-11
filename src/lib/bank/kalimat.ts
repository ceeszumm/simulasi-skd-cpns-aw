// Bank soal "Pola Kalimat" — TIU verbal.
// Setiap soal menyajikan kalimat acuan dan meminta kalimat berpola sama.
// Semua kalimat dikurasi manual per pola sehingga kunci jawaban pasti sah.

import type { Question } from "../questions";
import { mulberry32, rngShuffle } from "./rng";

interface Pola {
  label: string;
  contoh: string[];
}

const POLA: Pola[] = [
  {
    label: "S-P-O (subyek-predikat-objek)",
    contoh: [
      "Ayah membaca koran.",
      "Adik menonton film.",
      "Pak Tani memanen padi.",
      "Ibu menanak nasi.",
      "Kakak mencuci piring.",
    ],
  },
  {
    label: "S-P-O-K (subyek-predikat-objek-keterangan)",
    contoh: [
      "Ibu memasak rendang di dapur.",
      "Bapak menyiram bunga di halaman.",
      "Siswa membaca buku di perpustakaan.",
      "Petani menjual padi di pasar.",
      "Penjaga menyapu halaman sekolah.",
    ],
  },
  {
    label: "kalimat pasif",
    contoh: [
      "Surat itu dikirim oleh Rina.",
      "Nasi dimasak oleh ibu di dapur.",
      "Lomba diadakan oleh sekolah.",
      "Bunga itu disiram oleh adik.",
      "Lagu itu dinyanyikan oleh paduan suara.",
    ],
  },
  {
    label: "kalimat perintah (imperatif)",
    contoh: [
      "Tutuplah pintu itu perlahan!",
      "Simpanlah bukumu di tas!",
      "Basuhlah tanganmu sebelum makan!",
      "Rapikanlah tempat tidurmu pagi ini!",
      "Buanglah sampah pada tempatnya!",
    ],
  },
  {
    label: "kalimat tanya (interogatif)",
    contoh: [
      "Kapan rapat dimulai?",
      "Siapa penulis novel itu?",
      "Di mana kamu menyimpan kunci?",
      "Mengapa bus ini berhenti?",
      "Apa isi surat dari sekolah itu?",
    ],
  },
  {
    label: "kalimat seru (eklamatif)",
    contoh: [
      "Alangkah indahnya pemandangan itu!",
      "Betul-betul luar biasa pertunjukan tadi!",
      "Aduh, sakit sekali lututku!",
      "Hebat sekali prestasimu!",
      "Cantik sekali batik buatanmu!",
    ],
  },
  {
    label: "kalimat sebab-akibat",
    contoh: [
      "Ani pulang lebih awal karena merasa lelah.",
      "Lomba ditunda karena cuaca buruk.",
      "Rudi mendapat hadiah karena rajin belajar.",
      "Kelas itu memenangkan lomba karena latihan rutin.",
      "Tanaman itu mati karena tak pernah disiram.",
    ],
  },
  {
    label: "kalimat syarat (jika ...)",
    contoh: [
      "Jika hujan turun, acara akan ditunda.",
      "Jika kamu rajin, orang tuamu akan bangga.",
      "Jika beban terlalu berat, tanyakan bantuan.",
      "Jika lampu merah menyala, kendaraan berhenti.",
      "Jika tugas selesai, kita pulang bersama.",
    ],
  },
  {
    label: "kalimat perbandingan (lebih ... daripada)",
    contoh: [
      "Motornya lebih cepat daripada sepeda itu.",
      "Kopi ini lebih pekat daripada yang tadi.",
      "Anak itu lebih rajin daripada temannya.",
      "Buku ini lebih tebal daripada buku itu.",
      "Menulis lebih melelahkan daripada membaca.",
    ],
  },
  {
    label: "kalimat larangan",
    contoh: [
      "Dilarang berbicara keras-keras di perpustakaan.",
      "Dilarang parkir di depan pintu darurat.",
      "Dilarang membawa makanan ke dalam laboratorium.",
      "Dilarang merobek halaman buku perpustakaan.",
      "Dilarang membuang sampah ke sungai ini.",
    ],
  },
];

export function buildPolaKalimat(): Question[] {
  const out: Question[] = [];
  const n = POLA.length;
  let id = 3600;
  for (let f = 0; f < n; f++) {
    const contoh = POLA[f].contoh;
    for (let s = 0; s < contoh.length; s++) {
      const acuan = contoh[s];
      const jawaban = contoh[(s + 1) % contoh.length];
      // tiga pengecoh dari keluarga pola lain (pola jelas berbeda)
      const keluargaLain = [(f + 1) % n, (f + 4) % n, (f + 7) % n].filter((k) => k !== f);
      const decoys = keluargaLain.map(
        (k) => POLA[k].contoh[(s + f) % POLA[k].contoh.length]
      );
      const r = mulberry32(360000 + id * 101);
      const opts = rngShuffle(r, [jawaban, ...decoys]);
      const labelLain = keluargaLain.map((k) => POLA[k].label).join(", ");
      out.push({
        id,
        kelompok: "TIU",
        sub: "Verbal",
        bab: "tiu-pola-kalimat",
        text: `Perhatikan pola kalimat berikut.\nAcuan: "${acuan}"\nKalimat yang polanya SAMA dengan kalimat acuan adalah ...`,
        options: opts.map((t) => ({ text: t })),
        answer: opts.indexOf(jawaban),
        explanation: `Kalimat acuan berpola ${POLA[f].label}. Kalimat "${jawaban}" dibangun dengan pola yang sama. Pilihan lain berpola berbeda (${labelLain}).`,
        dedupeKey: `PK:${f}:${s}`,
      });
      id++;
    }
  }
  return out;
}
