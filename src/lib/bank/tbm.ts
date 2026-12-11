// Bank soal TBM (Tes Bakat Skolastik): silogisme + penalaran analitis.
// Soal analitis dibangun dari solusi acak lalu diverifikasi dengan brute-force
// agar hanya punya satu jawaban benar.

import type { Question } from "../questions";
import { mulberry32, rngInt, rngPick, rngShuffle, type Rnd } from "./rng";

const BASE = 300000;

// ---------- SILOGISME ----------

interface SetSil {
  X: string[]; // subkelas
  Y: string; // kelas
  Z: string; // kelas lebih luas
  V: string; // kegiatan yang tidak dilakukan
  part: string; // predikat yang hanya dimiliki sebagian
  subj: string[]; // subjek kalimat
}

const SETS: SetSil[] = [
  { X: ["kucing", "anjing", "kelinci"], Y: "hewan berkaki empat", Z: "makhluk hidup", V: "mengendarai mobil", part: "peliharaan", subj: ["Puspa", "Momo", "Bobi"] },
  { X: ["majalah", "koran", "buku"], Y: "bacaan", Z: "media informasi", V: "terbang", part: "berbahasa Indonesia", subj: ["Benda di meja itu", "Benda yang kubaca", "Benda milik kakak"] },
  { X: ["sepeda", "becak", "delman"], Y: "kendaraan", Z: "sarana transportasi", V: "terbang", part: "beroda tiga", subj: ["Alat di garasi itu", "Benda di depan rumah", "Benda yang kutumpangi"] },
  { X: ["dokter", "guru", "sopir"], Y: "manusia", Z: "makhluk hidup", V: "bertelur", part: "bekerja malam", subj: ["Pak Aldo", "Bu Sinta", "Mas Rudi"] },
  { X: ["mawar", "melati", "anggrek"], Y: "tanaman", Z: "makhluk hidup", V: "berjalan", part: "berwarna merah", subj: ["Bunga di pot itu", "Bunga di halaman", "Bunga yang dihadiahkan"] },
  { X: ["pensil", "pena", "spidol"], Y: "alat tulis", Z: "alat", V: "mengeong", part: "berisi tinta", subj: ["Benda di tas itu", "Benda yang kupakai menulis", "Benda di meja"] },
  { X: ["kemeja", "kaos", "jaket"], Y: "pakaian", Z: "barang", V: "berjalan", part: "berkerah", subj: ["Benda di lemari itu", "Baju yang kugenakan", "Benda dalam koper"] },
  { X: ["gitar", "piano", "drum"], Y: "alat musik", Z: "alat", V: "berlayar", part: "dimainkan dengan dipetik", subj: ["Benda di panggung itu", "Benda milik kakak", "Benda di studio"] },
  { X: ["elang", "beo", "pipit"], Y: "burung", Z: "hewan", V: "menyusui anaknya", part: "bisa menirukan suara manusia", subj: ["Cici", "Rio", "Lola"] },
  { X: ["kupu-kupu", "nyamuk", "lebah"], Y: "serangga", Z: "hewan", V: "membaca buku", part: "menghasilkan madu", subj: ["Hewan kecil itu", "Hewan yang mendarat di bunga", "Hewan di taman itu"] },
];

function kap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function silogismeQ(id: number, s: SetSil, form: number, subj: string, x: string): Question {
  const X = x, Y = s.Y, Z = s.Z, V = s.V, P = s.part, a = subj;
  const O = (...t: string[]) => t.map((x2) => ({ text: x2 }));
  switch (form) {
    case 0:
      return {
        id, kelompok: "TBM", sub: "TBM",
        text: `Semua ${X} adalah ${Y}. ${a} adalah ${X}. Kesimpulan yang tepat adalah ...`,
        options: O(`${a} pasti adalah ${Y}.`, `${a} pasti bukan ${Y}.`, `${a} mungkin bukan ${X}.`, "Tidak dapat disimpulkan."),
        answer: 0,
        explanation: `Premis: semua ${X} adalah ${Y}; ${a} adalah ${X}. Dengan penarikan kesimpulan langsung, ${a} pasti ${Y}.`,
        dedupeKey: `TBM-S1:${X}:${a}`,
      };
    case 1:
      return {
        id, kelompok: "TBM", sub: "TBM",
        text: `Tidak ada ${X} yang ${V}. ${a} adalah ${X}. Kesimpulan yang tepat adalah ...`,
        options: O(`${a} pasti tidak ${V}.`, `${a} pasti ${V}.`, `${a} mungkin ${V}.`, "Tidak dapat disimpulkan."),
        answer: 0,
        explanation: `Premis: tidak ada ${X} yang ${V}; ${a} adalah ${X}. Maka ${a} pasti tidak ${V}.`,
        dedupeKey: `TBM-S2:${X}:${a}`,
      };
    case 2:
      return {
        id, kelompok: "TBM", sub: "TBM",
        text: `Semua ${X} adalah ${Y}. Semua ${Y} adalah ${Z}. ${a} adalah ${X}. Kesimpulan yang tepat adalah ...`,
        options: O(`${a} pasti adalah ${Z}.`, `${a} pasti bukan ${Z}.`, `${a} mungkin bukan ${Z}.`, `${a} pasti ${Y} tetapi bukan ${Z}.`),
        answer: 0,
        explanation: `Rantai silogisme: ${X} ⊂ ${Y} ⊂ ${Z}. Karena ${a} adalah ${X}, maka ${a} pasti ${Z}.`,
        dedupeKey: `TBM-S3:${X}:${a}`,
      };
    case 3:
      return {
        id, kelompok: "TBM", sub: "TBM",
        text: `Sebagian ${X} adalah ${P}. ${a} adalah ${X}. Kesimpulan yang tepat adalah ...`,
        options: O(`Tidak dapat disimpulkan apakah ${a} ${P} atau tidak.`, `${a} pasti ${P}.`, `${a} pasti bukan ${P}.`, `Semua ${X} pasti ${P}.`),
        answer: 0,
        explanation: `Kata "sebagian" berarti hanya sebagian ${X} yang ${P}, tidak menjamin seluruhnya. Karena ${a} adalah ${X}, kita tidak tahu ${a} termasuk bagian yang mana, sehingga tidak dapat disimpulkan.`,
        dedupeKey: `TBM-S4:${X}:${a}`,
      };
    case 4:
      return {
        id, kelompok: "TBM", sub: "TBM",
        text: `Semua ${X} adalah ${Y}. ${a} bukan ${Y}. Kesimpulan yang tepat adalah ...`,
        options: O(`${a} pasti bukan ${X}.`, `${a} pasti ${X}.`, `${a} mungkin ${X}.`, "Tidak dapat disimpulkan."),
        answer: 0,
        explanation: `Ini modus tollens: jika semua ${X} adalah ${Y}, maka yang bukan ${Y} pasti bukan ${X}. Karena ${a} bukan ${Y}, ${a} pasti bukan ${X}.`,
        dedupeKey: `TBM-S5:${X}:${a}`,
      };
    default:
      return {
        id, kelompok: "TBM", sub: "TBM",
        text: `Sebagian ${Y} adalah ${X}. Semua ${X} adalah ${Z}. Kesimpulan yang tepat adalah ...`,
        options: O(`Sebagian ${Y} pasti adalah ${Z}.`, `Semua ${Y} adalah ${Z}.`, `Tidak ada ${Y} yang ${Z}.`, `Semua ${Z} adalah ${Y}.`),
        answer: 0,
        explanation: `Bagian ${Y} yang merupakan ${X} pasti ikut menjadi ${Z} karena semua ${X} adalah ${Z}. Namun tidak semua ${Y} pasti ${Z}, jadi kesimpulannya hanya "sebagian".`,
        dedupeKey: `TBM-S6:${X}`,
      };
  }
}

/**
 * Acak posisi opsi secara deterministik (benih = id soal) agar kunci jawaban
 * tidak selalu menempati indeks 0. dedupeKey tidak terpengaruh karena berbasis
 * isi, bukan posisi.
 */
function shuffleSilogisme(q: Question): Question {
  const r = mulberry32(q.id * 7919 + 11);
  const texts = q.options.map((o) => o.text ?? "");
  const order = rngShuffle(r, texts);
  const ansText = texts[q.answer];
  return {
    ...q,
    options: order.map((t) => ({ text: t })),
    answer: Math.max(0, order.indexOf(ansText)),
  };
}

function buildSilogisme(): Question[] {
  const out: Question[] = [];
  let idx = 0;
  for (let f = 0; f < 6; f++) {
    for (const s of SETS) {
      for (const subj of s.subj) {
        const x = rngPick(mulberry32(idx * 31 + 7), s.X);
        out.push({ ...shuffleSilogisme(silogismeQ(BASE + idx, s, f, subj, x)), bab: "tiu-silogisme" });
        idx++;
      }
    }
  }
  return out;
}

// ---------- ANALITIS ----------

const ORANG = ["Aldi", "Bayu", "Cinta", "Dodi", "Elsa", "Feri", "Gita", "Hendra", "Ika", "Jusuf"];
const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

interface Kons {
  kind: "abs" | "after" | "before" | "not" | "right" | "left" | "notLeft" | "notRight";
  a: string;
  b?: string;
  day?: number;
}

/** Hitung banyaknya susunan yang memenuhi kendala (brute force, <=5! = 120). */
function hitungSolusi(names: string[], pred: (k: Kons, pos: Record<string, number>) => boolean, kons: Kons[]): number {
  let count = 0;
  const permute = (arr: string[], cur: string[]) => {
    if (count > 1) return;
    if (arr.length === 0) {
      const pos: Record<string, number> = {};
      cur.forEach((nm, i) => (pos[nm] = i));
      if (kons.every((k) => pred(k, pos))) count++;
      return;
    }
    for (let i = 0; i < arr.length; i++) permute([...arr.slice(0, i), ...arr.slice(i + 1)], [...cur, arr[i]]);
  };
  permute([...names], []);
  return count;
}

function teksKons(k: Kons, gaya: "hari" | "berdiri" | "usia"): string {
  switch (gaya) {
    case "hari":
      switch (k.kind) {
        case "abs": return `${k.a} berlatih pada hari ${HARI[k.day!]}`;
        case "not": return `${k.a} tidak berlatih pada hari ${HARI[k.day!]}`;
        case "after": return `${k.a} berlatih tepat satu hari setelah ${k.b}`;
        default: return `${k.a} berlatih sebelum ${k.b}`;
      }
    case "berdiri":
      switch (k.kind) {
        case "left": return `${k.a} berdiri paling kiri`;
        case "right": return `${k.a} berdiri paling kanan`;
        case "notLeft": return `${k.a} tidak berdiri paling kiri`;
        case "notRight": return `${k.a} tidak berdiri paling kanan`;
        case "after": return `${k.a} berdiri tepat di sebelah kanan ${k.b}`;
        case "before": return `${k.a} berdiri di sebelah kiri ${k.b}`;
        case "abs": return `${k.a} berdiri di posisi ke-${k.day! + 1} dari kiri`;
        default: return `${k.a} tidak berdiri di posisi ke-${k.day! + 1} dari kiri`;
      }
    default:
      return k.kind === "after" ? `${k.a} lebih tua daripada ${k.b}` : `${k.a} lebih muda daripada ${k.b}`;
  }
}

interface AnaRaw {
  text: string;
  options: string[];
  correct: string;
  explanation: string;
}

function toAnaQ(id: number, rawQ: AnaRaw, dedupe: string): Question {
  const idx = rawQ.options.indexOf(rawQ.correct);
  return {
    id,
    kelompok: "TBM",
    sub: "TBM",
    text: rawQ.text,
    options: rawQ.options.map((t) => ({ text: t })),
    answer: idx >= 0 ? idx : 0,
    explanation: rawQ.explanation,
    dedupeKey: dedupe,
  };
}

// A1: penjadwalan latihan
const A1: TplA = {
  count: 130,
  make: (r) => {
    const names = rngShuffle(r, ORANG).slice(0, 5);
    const urutan = rngShuffle(r, names); // urutan[i] latihan pada hari ke-i
    const pos: Record<string, number> = {};
    urutan.forEach((nm, i) => (pos[nm] = i));
    const pred = (k: Kons, p: Record<string, number>) => {
      switch (k.kind) {
        case "abs": return p[k.a] === k.day;
        case "not": return p[k.a] !== k.day;
        case "after": return p[k.a!] === p[k.b!] + 1;
        default: return p[k.a!] < p[k.b!];
      }
    };
    const kandidat: Kons[] = [];
    const pairs = rngShuffle(r, names.flatMap((a) => names.filter((b) => b !== a).map((b) => [a, b] as [string, string])));
    for (const [a, b] of pairs) if (pos[a] < pos[b]) kandidat.push({ kind: "before", a, b });
    for (const [a, b] of pairs) if (pos[a] === pos[b] + 1) kandidat.push({ kind: "after", a, b });
    for (const nm of names) {
      kandidat.push({ kind: "abs", a: nm, day: pos[nm] });
      for (let d = 0; d < 5; d++) if (d !== pos[nm]) kandidat.push({ kind: "not", a: nm, day: d });
    }
    let chosen: Kons[] = [];
    for (const k of kandidat) {
      const next = [...chosen, k];
      if (hitungSolusi(names, pred, next) === 1) {
        chosen = next;
        break;
      }
      chosen = next;
      if (chosen.length > 6) break;
    }
    if (chosen.length === 0 || hitungSolusi(names, pred, chosen) !== 1) {
      return A1.make(mulberry32(rngInt(r, 1, 999999)));
    }
    const target = rngPick(r, names);
    const jawab = HARI[pos[target]];
    const wrong = HARI.filter((h) => h !== jawab);
    const opts = rngShuffle(r, [jawab, ...rngShuffle(r, wrong).slice(0, 3)]);
    const konsText = chosen.map((k) => teksKons(k, "hari")).join("; ");
    return {
      text: `Lima siswa bernama ${names.join(", ")} mengikuti latihan rutin satu kali dalam seminggu pada hari yang berbeda, mulai Senin sampai Jumat, satu orang per hari. Diketahui ${konsText}. ${target} berlatih pada hari ...`,
      options: opts,
      correct: jawab,
      explanation: `Dari seluruh petunjuk, susunan latihan Senin sampai Jumat adalah: ${urutan.map((nm, i) => `${nm} (${HARI[i]})`).join(", ")}. Jadi ${target} berlatih pada hari ${jawab}.`,
    };
  },
};

// A2: foto berjejer
const A2: TplA = {
  count: 130,
  make: (r) => {
    const names = rngShuffle(r, ORANG).slice(0, 5);
    const urutan = rngShuffle(r, names); // urutan[0] = paling kiri
    const pos: Record<string, number> = {};
    urutan.forEach((nm, i) => (pos[nm] = i));
    const pred = (k: Kons, p: Record<string, number>) => {
      switch (k.kind) {
        case "left": return p[k.a] === 0;
        case "right": return p[k.a] === 4;
        case "notLeft": return p[k.a] !== 0;
        case "notRight": return p[k.a] !== 4;
        case "after": return p[k.a] === p[k.b!] + 1;
        case "before": return p[k.a] < p[k.b!];
        case "abs": return p[k.a] === k.day;
        default: return p[k.a] !== k.day;
      }
    };
    const kandidat: Kons[] = [];
    const pairs = rngShuffle(r, names.flatMap((a) => names.filter((b) => b !== a).map((b) => [a, b] as [string, string])));
    for (const [a, b] of pairs) if (pos[a] < pos[b]) kandidat.push({ kind: "before", a, b });
    for (const [a, b] of pairs) if (pos[a] === pos[b] + 1) kandidat.push({ kind: "after", a, b });
    kandidat.push({ kind: "left", a: urutan[0] });
    kandidat.push({ kind: "right", a: urutan[4] });
    for (const nm of names) {
      kandidat.push({ kind: "abs", a: nm, day: pos[nm] });
      if (pos[nm] !== 0) kandidat.push({ kind: "notLeft", a: nm });
      if (pos[nm] !== 4) kandidat.push({ kind: "notRight", a: nm });
    }
    let chosen: Kons[] = [];
    for (const k of kandidat) {
      const next = [...chosen, k];
      if (hitungSolusi(names, pred, next) === 1) {
        chosen = next;
        break;
      }
      chosen = next;
      if (chosen.length > 6) break;
    }
    if (chosen.length === 0 || hitungSolusi(names, pred, chosen) !== 1) {
      return A2.make(mulberry32(rngInt(r, 1, 999999)));
    }
    const tanyaKanan = r() < 0.5;
    const jawab = tanyaKanan ? urutan[4] : urutan[0];
    const wrong = names.filter((n) => n !== jawab);
    const opts = rngShuffle(r, [jawab, ...rngShuffle(r, wrong).slice(0, 3)]);
    const konsText = chosen.map((k) => teksKons(k, "berdiri")).join("; ");
    return {
      text: `Lima teman bernama ${names.join(", ")} berfoto berjajar satu baris. Diketahui ${konsText}. Orang yang berdiri paling ${tanyaKanan ? "kanan" : "kiri"} adalah ...`,
      options: opts,
      correct: jawab,
      explanation: `Susunan dari kiri ke kanan adalah ${urutan.join(", ")}. Jadi yang paling ${tanyaKanan ? "kanan" : "kiri"} adalah ${jawab}.`,
    };
  },
};

// A3: perbandingan usia
const A3: TplA = {
  count: 130,
  make: (r) => {
    const names = rngShuffle(r, ORANG).slice(0, 5);
    const urutan = rngShuffle(r, names); // urutan[0] paling tua
    const pos: Record<string, number> = {};
    urutan.forEach((nm, i) => (pos[nm] = i));
    const pred = (k: Kons, p: Record<string, number>) =>
      k.kind === "after" ? p[k.a] < p[k.b!] : p[k.a] > p[k.b!];
    const pairs = rngShuffle(r, names.flatMap((a) => names.filter((b) => b !== a).map((b) => [a, b] as [string, string])));
    let chosen: Kons[] = [];
    for (const [a, b] of pairs) {
      if (pos[a] >= pos[b]) continue;
      const k: Kons = r() < 0.5 ? { kind: "after", a, b } : { kind: "before", a: b, b: a };
      const next = [...chosen, k];
      if (hitungSolusi(names, pred, next) === 1) {
        chosen = next;
        break;
      }
      chosen = next;
    }
    if (chosen.length === 0 || hitungSolusi(names, pred, chosen) !== 1) {
      return A3.make(mulberry32(rngInt(r, 1, 999999)));
    }
    const tanyaTua = r() < 0.5;
    const jawab = tanyaTua ? urutan[0] : urutan[4];
    const wrong = names.filter((n) => n !== jawab);
    const opts = rngShuffle(r, [jawab, ...rngShuffle(r, wrong).slice(0, 3)]);
    const konsText = chosen.map((k) => teksKons(k, "usia")).join("; ");
    return {
      text: `Lima anak bernama ${names.join(", ")} sedang membandingkan usia. Diketahui ${konsText}. Siapakah yang paling ${tanyaTua ? "tua" : "muda"}?`,
      options: opts,
      correct: jawab,
      explanation: `Urutan dari yang paling tua ke paling muda: ${urutan.join(", ")}. Jadi yang paling ${tanyaTua ? "tua" : "muda"} adalah ${jawab}.`,
    };
  },
};

interface TplA {
  count: number;
  make: (r: Rnd) => AnaRaw;
}

const ANA_TPLS: TplA[] = [A1, A2, A3];

export function buildTbm(): Question[] {
  const out: Question[] = [...buildSilogisme()];
  let idx = 1000; // id TBM analitis mulai dari BASE+1000
  for (const tpl of ANA_TPLS) {
    for (let i = 0; i < tpl.count; i++) {
      const r = mulberry32(303030 + idx * 4243);
      const q0 = tpl.make(r);
      out.push({ ...toAnaQ(BASE + idx, q0, `TBM-A:${idx}:${q0.correct}:${q0.options.join("|")}`), bab: "tiu-analitis" });
      idx++;
    }
  }
  return out;
}
