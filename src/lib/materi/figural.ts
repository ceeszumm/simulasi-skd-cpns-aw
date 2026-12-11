import type { Bagian } from "./types";
import {
  C,
  boxAt,
  rowSvg,
  single,
  colonSep,
  arrowSep,
  qmark,
  arrowInner,
  cornerDotInner,
  nestedInner,
  triInCircleInner,
  starInCircleInner,
  circleInStarInner,
  triInSquareInner,
} from "../bank/svghelp";

// Materi TIU Figural. Contoh memakai perangkat SVG yang sama dengan bank soal
// supaya gambar di materi tampil persis seperti gambar di sesi tes.

const F_TEXT = `<text x="50" y="76" text-anchor="middle" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="${C}">F</text>`;

function fAt(x: number, deg: number): string {
  return boxAt(`<g transform="rotate(${deg} 50 50)">${F_TEXT}</g>`, x);
}

function fMirrorAt(x: number): string {
  return boxAt(`<g transform="translate(100,0) scale(-1,1)">${F_TEXT}</g>`, x);
}

/** Kotak ber-nested-square sebanyak n + satu titik di sudut tertentu. */
function sqDot(pos: "TL" | "TR" | "BR" | "BL", n: number, x: number): string {
  const map = { TL: [30, 30], TR: [70, 30], BR: [70, 70], BL: [30, 70] } as const;
  const [cx, cy] = map[pos];
  return boxAt(`${nestedInner(n)}<circle cx="${cx}" cy="${cy}" r="9" fill="${C}"/>`, x);
}

function seri4(a: string, b: string, c: string): string {
  return rowSvg([a, b, c, qmark(361.5)], 470);
}

function anaRow(a: string, b: string, c: string): string {
  return rowSvg([a, colonSep(113), b, arrowSep(236), c, qmark(367)], 470);
}

export const TIU_FIGURAL: Bagian = {
  id: "figural",
  judul: "TIU · Figural (Pola Gambar)",
  kelompokLabel: "Tes Intelektual Umum — bagian Figural",
  deskripsi:
    "Seri gambar, analogi gambar, dan gambar yang berbeda. Soal figural sebenarnya polos — yang membuatnya sulit adalah pengecoh visual: cermin yang terlihat seperti rotasi, dua pola yang berjalan bersamaan, dan elemen yang diam-diam berubah. Semua contoh di bawah memakai gambar yang sama seperti di sesi tes.",
  topik: [
    {
      id: "seri-dasar",
      judul: "Seri Gambar Dasar (Titik & Jumlah Elemen)",
      tingkat: "Mudah",
      penjelasan: [
        "Seri gambar menyajikan 3–4 gambar berurutan dan meminta gambar kelima yang mengisi tanda tanya. Empat pola dasar yang mencakup sebagian besar soal: (1) jumlah elemen bertambah/berkurang teratur — satu kotak bersarang, dua, tiga; (2) satu elemen berpindah posisi tetap — titik merah berpindah searah jarum jam di sudut kotak; (3) gambar berputar dengan sudut tetap — 90° tiap langkah; (4) elemen digambar berselang (penuh-kosong-penuh-kosong).",
        "Cara kerjanya selalu sama: bandingkan gambar pertama dengan gambar kedua, tanyakan \"apa yang berubah?\". Jawaban atas pertanyaan itu adalah polanya; gambar yang dicari hanyalah pola yang diterapkan sekali lagi.",
      ],
      contoh: [
        {
          soal:
            "Perhatikan pola gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...",
          figure: seri4(
            boxAt(cornerDotInner("TL"), 1.5),
            boxAt(cornerDotInner("TR"), 121.5),
            boxAt(cornerDotInner("BR"), 241.5)
          ),
          optionsSvg: [
            single(boxAt(cornerDotInner("BL"), 1.5)),
            single(boxAt(cornerDotInner("TL"), 1.5)),
            single(boxAt(cornerDotInner("C"), 1.5)),
            single(boxAt(cornerDotInner("TR"), 1.5)),
          ],
          jawabanIdx: 0,
          jawaban: "Opsi A — titik di sudut kiri-bawah",
          langkah: [
            "Titik berpindah satu sudut tiap gambar: kiri-atas → kanan-atas → kanan-bawah.",
            "Arahnya searah jarum jam (ke kanan dulu, lalu turun).",
            "Sudut berikutnya setelah kanan-bawah adalah kiri-bawah.",
          ],
        },
        {
          soal:
            "Perhatikan pola gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...",
          figure: seri4(
            boxAt(nestedInner(1), 1.5),
            boxAt(nestedInner(2), 121.5),
            boxAt(nestedInner(3), 241.5)
          ),
          optionsSvg: [
            single(boxAt(nestedInner(3), 1.5)),
            single(boxAt(nestedInner(4), 1.5)),
            single(boxAt(nestedInner(2), 1.5)),
            single(boxAt(nestedInner(5), 1.5)),
          ],
          jawabanIdx: 1,
          jawaban: "Opsi B — empat persegi bersarang",
          langkah: [
            "Hitung persegi: gambar 1 punya 1 persegi, gambar 2 punya 2, gambar 3 punya 3.",
            "Jumlah bertambah satu tiap langkah → gambar berikutnya berisi 4 persegi.",
            "Ukuran dan bentuknya tidak berubah, hanya bertambah menyusut ke dalam.",
          ],
        },
      ],
      caraCepat: {
        intro:
          "Urutan pemeriksaan yang paling cepat di soal seri: HITUNG dulu, baru LIHAT gerak, terakhir cek ORIENTASI.",
        langkah: [
          "Hitung elemen yang sama di tiap gambar (kotak, titik, garis). Kalau jumlahnya berubah teratur → itu pola utamanya.",
          "Kalau jumlahnya diam, cari elemen yang berpindah: ikuti satu titik/objek saja dari gambar ke gambar.",
          "Kalau jumlah dan posisi diam, periksa orientasi: berputar berapa derajat tiap langkah (biasanya 45° atau 90°).",
          "Terapkan pola yang sudah pasti itu sekali lagi — jangan menciptakan pola baru dari gambar terakhir.",
        ],
      },
    },
    {
      id: "analogi-gambar",
      judul: "Analogi Gambar (Putar, Cermin, Tambah-Hapus)",
      tingkat: "Sedang",
      penjelasan: [
        "Analogi gambar berbentuk Gambar1 : Gambar2 = Gambar3 : ?. Tugasmu menemukan TRANSFORMASI yang mengubah gambar pertama menjadi gambar kedua, lalu menerapkannya persis pada gambar ketiga. Tiga transformasi yang paling sering keluar: rotasi (putar 90°/180° searah atau berlawanan jarum jam), pencerminan (gambar dibalik seperti di cermin), dan penambahan/pengurangan elemen (satu garis hilang, satu titik muncul).",
        "Perbedaan rotasi dan cermin adalah titik gagal terbesar. Gambar yang diputar masih \"searah\" aslinya; gambar yang dicerminkan terbalik kiri-kanan. Panah yang diputar 90° searah jarum jam dari posisi ke atas akan menunjuk ke kanan; yang dicerminkan dari ke atas akan tetap ke atas (cermin tegak) atau mengikuti sumbu cerminnya.",
      ],
      contoh: [
        {
          soal:
            "Perhatikan pola gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...",
          figure: anaRow(
            boxAt(arrowInner(270), 1.5),
            boxAt(arrowInner(0), 127),
            boxAt(arrowInner(180), 247)
          ),
          optionsSvg: [
            single(boxAt(arrowInner(270), 1.5)),
            single(boxAt(arrowInner(90), 1.5)),
            single(boxAt(arrowInner(180), 1.5)),
            single(boxAt(arrowInner(0, true), 1.5)),
          ],
          jawabanIdx: 0,
          jawaban: "Opsi A — panah menunjuk ke atas",
          langkah: [
            "Gambar 1: panah ke atas. Gambar 2: panah ke kanan. Perubahan: diputar 90° SEARAH jarum jam.",
            "Gambar 3: panah ke kiri. Terapkan rotasi yang sama: kiri diputar 90° searah jarum jam → menunjuk ke atas.",
            "Jawaban: panah ke atas.",
          ],
          jebakan:
            "Opsi panah ke bawah adalah jebakan rotasi arah terbalik (berlawanan jarum jam). Tentukan arah rotasi dari pasangan pertama, bukan dari perasaan.",
        },
      ],
      caraCepat: {
        intro:
          "Selesaikan analogi gambar dalam kalimat: \"A berubah menjadi B karena ____\". Kalimat itu harus pas dipakai lagi untuk C → jawaban.",
        langkah: [
          "Tentukan dulu APA yang berubah: orientasi (putar/cermin), jumlah elemen, atau keduanya.",
          "Spesifikkan: \"diputar 90° searah jarum jam\" lebih baik daripada \"berputar\".",
          "Terapkan kalimat transformasi itu pada gambar ketiga tanpa mengubahnya.",
          "Sisihkan opsi yang mengubah hal lain (menambah titik padahal relasinya tidak menambah).",
        ],
      },
    },
    {
      id: "beda-klasifikasi",
      judul: "Gambar Berbeda & Klasifikasi",
      tingkat: "Sulit",
      penjelasan: [
        "Ada dua bentuk soal: (1) BEDA GAMBAR — dari empat gambar, satu tidak memiliki sifat yang dimiliki tiga lainnya; (2) KLASIFIKASI — tiga gambar disebut satu kelompok, kamu mencari gambar yang sifatnya senasib. Keduanya diselesaikan dengan cara sama: temukan sifat MAYORITAS (yang dimiliki tiga gambar), lalu sisanya adalah jawaban — atau sebaliknya untuk klasifikasi.",
        "Sifat yang dipakai pembuat soal biasanya berlapis: ada lingkaran atau tidak, jumlah sisi, jumlah elemen di dalam, garis silang, simetri, dan arah penuh-kosong. Jangan berhenti di sifat pertama yang kamu temukan — pastikan sifat itu benar-benar membedakan 3 lawan 1, bukan 2 lawan 2.",
      ],
      contoh: [
        {
          soal:
            "Manakah gambar yang TIDAK memiliki sifat yang sama dengan tiga gambar lainnya?",
          optionsSvg: [
            single(boxAt(triInCircleInner(), 1.5)),
            single(boxAt(triInSquareInner(), 1.5)),
            single(boxAt(starInCircleInner(), 1.5)),
            single(boxAt(circleInStarInner(), 1.5)),
          ],
          jawabanIdx: 1,
          jawaban: "Opsi B — segitiga di dalam persegi",
          langkah: [
            "Periksa sifat: gambar 1, 3, dan 4 semuanya memuat LINGKARAN.",
            "Gambar 2 tidak memuat lingkaran sama sekali (segitiga di dalam persegi).",
            "Pembagian 3 lawan 1 rapi → jawaban gambar kedua.",
          ],
          jebakan:
            "Tiga gambar juga sama-sama memiliki \"bentuk segi banyak\", tetapi pembagian itu tidak rapi 3:1. Cari sifat yang persis memisahkan satu gambar, bukan sifat yang sengaja disamakan di dua-duanya.",
        },
      ],
      caraCepat: {
        intro:
          "Buru sifat mayoritas 3:1. Daftar pemeriksaan singkat: lingkaran? jumlah sisi? jumlah elemen? garis silang? simetri? penuh-kosong?",
        langkah: [
          "Beri tanda pada tiap gambar untuk sifat yang kamu cek (misal \"punya lingkaran\": ✓✓✗✓).",
          "Sifat yang benar membagi 4 gambar menjadi 3 + 1, bukan 2 + 2.",
          "Kalau dua sifat sama-sama terlihat, pilih yang lebih \"tersembunyi\" (jumlah titik kecil, garis silang) — pembuat soal menaruh sifat kasat mata sebagai decoy.",
          "Untuk klasifikasi, arahnya dibalik: tiga gambar adalah kelompoknya, cari opsi yang ikut kelompok itu.",
        ],
      },
    },
    {
      id: "jebakan-figural",
      judul: "Jebakan Figural: Cermin vs Rotasi & Dua Pola Bersamaan",
      tingkat: "Sulit Sekali",
      penjelasan: [
        "Soal figural tersulit di SKD memakai dua senjata. Pertama, CERMIN yang menyamar jadi ROTASI: gambar huruf F atau bendera yang \"terlihat terbalik\" — banyak peserta mengira itu rotasi, padahal rotasi menjaga bentuk asli sedangkan cermin membaliknya seperti di kaca. Kedua, DUA POLA BERSAMAAN: jumlah elemen naik sementara posisi elemen bergeser; yang menang adalah yang memeriksa keduanya, bukan salah satu.",
        "Strategi anti-jebakan selalu sama: periksa SATU sifat sampai tuntas (misal hanya orientasi), catat kesimpulannya, baru periksa sifat kedua (jumlah). Jangan menilai gambar secara menyeluruh \"terlihat mirip\" — mata mudah dikibuli oleh perubahan kecil di sifat yang lain.",
      ],
      contoh: [
        {
          soal:
            "Huruf F diputar 90° tiap langkah, SEARAH jarum jam. Gambar berikutnya yang tepat adalah ...",
          figure: seri4(fAt(1.5, 0), fAt(121.5, 90), fAt(241.5, 180)),
          optionsSvg: [
            single(fAt(1.5, 270)),
            single(fMirrorAt(1.5)),
            single(fAt(1.5, 180)),
            single(fAt(1.5, 90)),
          ],
          jawabanIdx: 0,
          jawaban: "Opsi A — huruf F diputar 270° searah jarum jam",
          langkah: [
            "Pola: F diputar +90° searah jarum jam tiap gambar (0° → 90° → 180°).",
            "Gambar berikutnya: 180° + 90° = 270°.",
            "F pada 270° terlihat \"tergeletak\" menghadap kiri-atas — bentuknya masih F, tidak terbalik seperti cermin.",
          ],
          jebakan:
            "Opsi B adalah F YANG DICERMINKAN. Dilihat sekilas mirip dengan F yang diputar, tetapi kaki lengkungnya berada di sisi salah. Rotasi tidak pernah mengubah sisi kiri-kanan bentuk; cermin selalu mengubahnya.",
        },
        {
          soal:
            "Perhatikan pola gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...",
          figure: seri4(sqDot("TL", 1, 1.5), sqDot("TR", 2, 121.5), sqDot("BR", 3, 241.5)),
          optionsSvg: [
            single(sqDot("BL", 4, 1.5)),
            single(sqDot("BL", 3, 1.5)),
            single(sqDot("TL", 4, 1.5)),
            single(sqDot("BR", 4, 1.5)),
          ],
          jawabanIdx: 0,
          jawaban: "Opsi A — 4 persegi bersarang dengan titik di kiri-bawah",
          langkah: [
            "Pola pertama (jumlah): 1 → 2 → 3 persegi bersarang, berikutnya 4 persegi.",
            "Pola kedua (posisi): titik geser searah jarum jam: kiri-atas → kanan-atas → kanan-bawah, berikutnya kiri-bawah.",
            "Dua pola digabung: 4 persegi + titik di kiri-bawah.",
          ],
          jebakan:
            "Opsi B (titik kiri-bawah, tetap 3 persegi) menjebak yang hanya memerhatikan posisi; opsi C (4 persegi, titik kiri-atas) menjebak yang hanya memerhatikan jumlah. Hanya yang memeriksa KEDUA pola yang menemukan jawaban.",
        },
      ],
      caraCepat: {
        intro:
          "Untuk soal mengecoh, jangan pandang gambar menyeluruh. Kunci: daftar 2–3 sifat, periksa bergantian, tandai yang berubah.",
        langkah: [
          "Daftar sifat gambar: jumlah elemen, posisi, orientasi (putar/cermin), ukuran, penuh-kosong.",
          "Bandingkan gambar 1→2 pada SATU sifat dulu sampai polanya pasti; tulis singkat di buku (misal \"jumlah +1\").",
          "Lanjut ke sifat kedua dengan cara sama; kalau sifat kedua juga berubah teratur, itu soal dua pola.",
          "Cek opsinya satu per satu pada KEDUA pola — opsi benar harus lulus keduanya.",
          "Trik cermin: bayangkan menempelkan gambar itu di kaca. Kalau hasilnya cocok dengan opsi, opsi itu cermin, bukan rotasi.",
        ],
      },
    },
  ],
};
