// Bank soal Numerik — generator parametrik.
// Setiap ID soal selalu menghasilkan angka yang sama (RNG deterministik),
// sehingga rotasi soal antarsesi konsisten.

import type { Question } from "../questions";
import { mulberry32, rngInt, rngPick, rngShuffle, type Rnd } from "./rng";

const BASE = 100000;

// ---------- util ----------

function fmt(n: number): string {
  return n.toLocaleString("id-ID");
}

interface Raw {
  text: string;
  options: string[];
  correct: string; // teks opsi yang benar
  explanation: string;
  dedupeKey?: string;
}

/** 3 pengecoh angka di sekitar jawaban + jawaban, diacak. */
function numOptions(rnd: Rnd, ans: number, deltas = [1, -1, 2, -2, 3, -3, 5, -5, 10, -10]): string[] {
  const vals = new Set<number>([ans]);
  const out: number[] = [];
  for (const d of rngShuffle(rnd, deltas)) {
    const v = ans + d;
    if (v > 0 && !vals.has(v)) {
      vals.add(v);
      out.push(v);
    }
    if (out.length === 3) break;
  }
  let k = 11;
  while (out.length < 3) {
    const v = ans + k;
    if (!vals.has(v)) {
      vals.add(v);
      out.push(v);
    }
    k++;
  }
  const all = rngShuffle(rnd, [ans, ...out]);
  return all.map(fmt);
}

function raw(rnd: Rnd, text: string, ans: number, explanation: string, deltas?: number[]): Raw {
  return { text, options: numOptions(rnd, ans, deltas), correct: fmt(ans), explanation };
}

function finalize(rawQ: Raw): Omit<Question, "id" | "kelompok" | "sub"> {
  const idx = rawQ.options.indexOf(rawQ.correct);
  return {
    text: rawQ.text,
    options: rawQ.options.map((t) => ({ text: t })),
    answer: idx >= 0 ? idx : 0,
    explanation: rawQ.explanation,
    dedupeKey: rawQ.dedupeKey ?? `NUM:${rawQ.text}`,
  };
}

interface Tpl {
  count: number;
  bab: string;
  /** i = indeks soal dalam template (untuk enumerasi kombinasi unik) */
  make: (rnd: Rnd, i: number) => Raw;
}

// ---------- template ----------

const HITUNG_DUA_OP: Tpl = {
  bab: "tiu-operasi-hitung",
  count: 170,
  make: (r) => {
    const f = rngInt(r, 0, 5);
    let text: string;
    let ans = 0;
    let exp = "";
    if (f === 0) {
      const a = rngInt(r, 2, 12), b = rngInt(r, 2, 9), c = rngInt(r, 1, 50);
      ans = a * b + c;
      text = `Hasil dari ${a} × ${b} + ${c} = ...`;
      exp = `Perkalian dikerjakan lebih dulu: ${a} × ${b} = ${a * b}, lalu ${a * b} + ${c} = ${ans}.`;
    } else if (f === 1) {
      const a = rngInt(r, 1, 40), b = rngInt(r, 2, 9), c = rngInt(r, 2, 9);
      ans = a + b * c;
      text = `Hasil dari ${a} + ${b} × ${c} = ...`;
      exp = `Kerjakan perkalian dulu: ${b} × ${c} = ${b * c}, lalu ${a} + ${b * c} = ${ans}.`;
    } else if (f === 2) {
      const a = rngInt(r, 2, 20), b = rngInt(r, 2, 20), c = rngInt(r, 2, 9);
      ans = (a + b) * c;
      text = `Hasil dari (${a} + ${b}) × ${c} = ...`;
      exp = `Kurung dikerjakan lebih dulu: ${a} + ${b} = ${a + b}, lalu ${a + b} × ${c} = ${ans}.`;
    } else if (f === 3) {
      const a = rngInt(r, 3, 12), b = rngInt(r, 2, 9), c = rngInt(r, 1, a * b - 1);
      ans = a * b - c;
      text = `Hasil dari ${a} × ${b} − ${c} = ...`;
      exp = `${a} × ${b} = ${a * b}, lalu ${a * b} − ${c} = ${ans}.`;
    } else if (f === 4) {
      const a = rngInt(r, 4, 12), b = rngInt(r, 4, 12);
      const p = a * b;
      const divs = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((d) => p % d === 0);
      const c = divs.length ? rngPick(r, divs) : p;
      ans = p / c;
      text = `Hasil dari ${a} × ${b} ÷ ${c} = ...`;
      exp = `${a} × ${b} = ${p}; karena pembagian dan perkalian sederajat, ${p} ÷ ${c} = ${ans}.`;
    } else {
      const a = rngInt(r, 3, 20), b = rngInt(r, 1, a - 1), c = rngInt(r, 2, 9);
      ans = (a - b) * c;
      text = `Hasil dari (${a} − ${b}) × ${c} = ...`;
      exp = `${a} − ${b} = ${a - b}, lalu ${a - b} × ${c} = ${ans}.`;
    }
    return raw(r, text, ans, exp);
  },
};

const HITUNG_BERANTAI: Tpl = {
  bab: "tiu-operasi-hitung",
  count: 170,
  make: (r) => {
    const f = rngInt(r, 0, 4);
    let text: string;
    let ans = 0;
    let exp = "";
    if (f === 0) {
      const a = rngInt(r, 10, 60), b = rngInt(r, 2, 9), c = rngInt(r, 2, 9), d = rngInt(r, 1, 40);
      ans = a + b * c - d;
      text = `Hasil dari ${a} + ${b} × ${c} − ${d} = ...`;
      exp = `${b} × ${c} = ${b * c}; lalu ${a} + ${b * c} − ${d} = ${ans}.`;
    } else if (f === 1) {
      const a = rngInt(r, 2, 12), b = rngInt(r, 2, 9), c = rngInt(r, 2, 9), d = rngInt(r, 2, 9);
      ans = a * b + c * d;
      text = `Hasil dari ${a} × ${b} + ${c} × ${d} = ...`;
      exp = `${a} × ${b} = ${a * b} dan ${c} × ${d} = ${c * d}; jumlahnya ${ans}.`;
    } else if (f === 2) {
      let a = 0, b = 0, c = 0, d = 0;
      do {
        a = rngInt(r, 3, 12); b = rngInt(r, 2, 9); c = rngInt(r, 1, 9); d = rngInt(r, 1, 9);
      } while (a * b <= c * d);
      ans = a * b - c * d;
      text = `Hasil dari ${a} × ${b} − ${c} × ${d} = ...`;
      exp = `${a} × ${b} = ${a * b} dan ${c} × ${d} = ${c * d}; selisihnya ${ans}.`;
    } else if (f === 3) {
      const c = rngInt(r, 2, 9), k = rngInt(r, 2, 12), d = rngInt(r, 2, 9);
      const s = c * k;
      const a = rngInt(r, 1, s - 1);
      ans = (a + (s - a)) / c * d;
      text = `Hasil dari (${a} + ${s - a}) ÷ ${c} × ${d} = ...`;
      exp = `${a} + ${s - a} = ${s}; ${s} ÷ ${c} = ${k}; lalu ${k} × ${d} = ${ans}.`;
    } else {
      const b = rngInt(r, 2, 8), c = rngInt(r, 2, 8), a = b * c + rngInt(r, 5, 60);
      ans = a - b * c;
      text = `Hasil dari ${a} − ${b} × ${c} = ...`;
      exp = `${b} × ${c} = ${b * c}; lalu ${a} − ${b * c} = ${ans}.`;
    }
    return raw(r, text, ans, exp);
  },
};

const PERSEN: Tpl = {
  bab: "tiu-persen",
  count: 170,
  make: (r) => {
    const p = rngPick(r, [5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]);
    if (rngInt(r, 0, 1) === 0) {
      const n = rngInt(r, 1, 20) * 100;
      const ans = (p * n) / 100;
      return raw(
        r,
        `Berapa hasil dari ${p}% × ${fmt(n)}?`,
        ans,
        `${p}% dari ${fmt(n)} = ${p}/100 × ${fmt(n)} = ${fmt(ans)}.`
      );
    }
    const b = rngInt(r, 1, 20) * 20;
    const y = (b * p) / 100;
    return raw(
      r,
      `${fmt(y)} adalah ${p}% dari ...`,
      b,
      `${p}% × ${fmt(b)} = ${fmt(y)}, maka ${fmt(y)} adalah ${p}% dari ${fmt(b)}.`
    );
  },
};

const DERET_ARIT: Tpl = {
  bab: "tiu-pola-bilangan",
  count: 160,
  make: (r, i) => {
    const naik = i % 2 === 0;
    const d = 2 + (Math.floor(i / 2) % 11);
    const k = Math.floor(i / 22) % 25;
    const a0 = naik ? 1 + k * 5 : 6 * d + 2 + k * 10;
    const step = d * (naik ? 1 : -1);
    const t = [0, 1, 2, 3, 4].map((k) => a0 + k * step);
    const ans = a0 + 5 * step;
    return raw(
      r,
      `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
      ans,
      `Selisih setiap suku tetap ${step > 0 ? "+" : ""}${step}. Jadi suku berikutnya = ${fmt(t[4])} ${step > 0 ? "+" : "−"} ${Math.abs(step)} = ${fmt(ans)}.`,
      [step, -step, 1, -1, 2, -2]
    );
  },
};

const DERET_GEO: Tpl = {
  bab: "tiu-pola-bilangan",
  count: 36,
  make: (r, i) => {
    const a0 = 1 + (i % 9);
    const q = 2 + Math.floor(i / 9);
    const t = [0, 1, 2, 3].map((k) => a0 * Math.pow(q, k));
    const ans = a0 * Math.pow(q, 4);
    return raw(
      r,
      `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
      ans,
      `Setiap suku dikalikan ${q}: ${fmt(t[3])} × ${q} = ${fmt(ans)}.`,
      [1, 2, 5, 10, -1, -5]
    );
  },
};

const DERET_PLUS_KALI: Tpl = {
  bab: "tiu-pola-bilangan",
  count: 60,
  make: (r, i) => {
    const a0 = 1 + (i % 3);
    const q = 2 + (Math.floor(i / 3) % 2);
    const CLIST = [1, 2, 3, 4, 5, -1, -2, -3, -4, -5];
    const c = CLIST[Math.floor(i / 6) % 10];
    const t = [a0];
    let cur = a0;
    for (let k = 0; k < 3; k++) {
      cur = cur * q + c;
      t.push(cur);
    }
    const ans = t[3] * q + c;
    return raw(
      r,
      `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
      ans,
      `Pola: setiap suku dikalikan ${q} lalu ${c > 0 ? "ditambah" : "dikurangi"} ${Math.abs(c)}. Maka ${fmt(t[3])} × ${q} ${c > 0 ? "+" : "−"} ${Math.abs(c)} = ${fmt(ans)}.`,
      [1, -1, 2, -2, 5, -5]
    );
  },
};

const DERET_FIBO: Tpl = {
  bab: "tiu-pola-bilangan",
  count: 157,
  make: (r, i) => {
    if (i < 36) {
      const a = 1 + (i % 6);
      const b = 1 + Math.floor(i / 6);
      const t = [a, b, a + b, a + 2 * b, 2 * a + 3 * b];
      const ans = 3 * a + 5 * b;
      return raw(
        r,
        `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
        ans,
        `Pola Fibonacci: dua suku sebelumnya dijumlahkan (${fmt(t[3])} + ${fmt(t[4])} = ${fmt(ans)}).`,
        [1, -1, 2, -2, 3, -3]
      );
    }
    const j = i - 36;
    const a = 4 + (j % 11);
    const b = 15 + Math.floor(j / 11);
    const t = [a, b];
    for (let k = 0; k < 3; k++) t.push(Math.abs(t[t.length - 1] - t[t.length - 2]));
    const ans = Math.abs(t[4] - t[3]);
    return raw(
      r,
      `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
      ans,
      `Pola: setiap suku adalah selisih mutlak dua suku sebelumnya |${fmt(t[4])} − ${fmt(t[3])}| = ${fmt(ans)}.`,
      [1, -1, 2, -2, 3, -3]
    );
  },
};

const DERET_SELANG: Tpl = {
  bab: "tiu-pola-bilangan",
  count: 150,
  make: (r) => {
    const x = rngInt(r, 1, 9), d1 = rngInt(r, 1, 4);
    const y = rngInt(r, 10, 22), d2 = rngInt(r, 1, 5);
    const t = [x, y, x + d1, y + d2, x + 2 * d1];
    const ans = y + 2 * d2;
    return raw(
      r,
      `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
      ans,
      `Deret berselang-seling: suku ganjil naik ${d1} (${fmt(t[0])}, ${fmt(t[2])}, ${fmt(t[4])}) dan suku genap naik ${d2} (${fmt(t[1])}, ${fmt(t[3])}). Suku berikutnya = ${fmt(t[3])} + ${d2} = ${fmt(ans)}.`,
      [1, -1, 2, -2, d2, -d2]
    );
  },
};

const DERET_MENAIK: Tpl = {
  bab: "tiu-pola-bilangan",
  count: 72,
  make: (r) => {
    const a = rngInt(r, 1, 6), d0 = rngInt(r, 1, 3), e = rngInt(r, 1, 3);
    const t = [a];
    let diff = d0;
    for (let i = 0; i < 4; i++) {
      t.push(t[t.length - 1] + diff);
      diff += e;
    }
    const ans = t[4] + diff;
    return raw(
      r,
      `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
      ans,
      `Selisih antarsuku bertambah ${e} setiap langkah (${d0}, ${d0 + e}, ${d0 + 2 * e}, ...). Selisih berikutnya ${diff}, maka ${fmt(t[4])} + ${diff} = ${fmt(ans)}.`,
      [1, -1, 2, -2, e, -e]
    );
  },
};

const KUADRAT: Tpl = {
  bab: "tiu-pola-bilangan",
  count: 10,
  make: (r) => {
    const f = rngInt(r, 0, 3);
    if (f < 3) {
      const c = [0, 1, -1][f];
      const t = [1, 2, 3, 4, 5].map((n) => n * n + c);
      const ans = 36 + c;
      return raw(
        r,
        `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
        ans,
        `Pola: kuadrat berurutan ${c === 0 ? "" : c > 0 ? `ditambah ${c}` : `dikurangi ${Math.abs(c)}`}. 6² = 36${c === 0 ? "" : c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`} = ${fmt(ans)}.`,
        [1, -1, 2, -2, 3, -3]
      );
    }
    const k = rngInt(r, 1, 3);
    const t = [1, 2, 3, 4, 5].map((n) => n * (n + k));
    const ans = 6 * (6 + k);
    return raw(
      r,
      `Perhatikan deret berikut: ${t.map(fmt).join(", ")}, ... Bilangan berikutnya adalah ...`,
      ans,
      `Pola: n × (n + ${k}). Suku berikutnya 6 × (6 + ${k}) = ${fmt(ans)}.`,
      [1, -1, 2, -2, 3, -3]
    );
  },
};

const BARANG = ["sepatu", "jaket", "tas", "buku", "kaos", "celana", "topi", "jam tangan"];

const CERITA_DISKON: Tpl = {
  bab: "tiu-persen",
  count: 130,
  make: (r) => {
    const h = rngInt(r, 2, 20) * 20000;
    const barang = rngPick(r, BARANG);
    if (r() < 0.66) {
      const p = rngPick(r, [5, 10, 15, 20, 25, 30, 40, 50]);
      const pot = (h * p) / 100;
      const bayar = h - pot;
      if (r() < 0.5) {
        return raw(
          r,
          `Sebuah ${barang} dibanderol Rp${fmt(h)}. Saat diskon besar, harga ${barang} dipotong ${p}%. Harga yang harus dibayar adalah ...`,
          bayar,
          `Potongan = ${p}% × Rp${fmt(h)} = Rp${fmt(pot)}. Harga bayar = Rp${fmt(h)} − Rp${fmt(pot)} = Rp${fmt(bayar)}.`
        );
      }
      return raw(
        r,
        `Harga sebuah ${barang} Rp${fmt(h)} dan mendapat diskon ${p}%. Besar potongan harganya adalah ...`,
        pot,
        `Potongan = ${p}% × Rp${fmt(h)} = ${p}/100 × Rp${fmt(h)} = Rp${fmt(pot)}.`
      );
    }
    const p1 = rngPick(r, [10, 20, 30]);
    const p2 = rngPick(r, [10, 20]);
    const bayar = Math.round(h * (1 - p1 / 100) * (1 - p2 / 100));
    return raw(
      r,
      `Sebuah ${barang} seharga Rp${fmt(h)} didiskon ${p1}% lalu ditambah diskon ${p2}% dari harga setelah diskon pertama. Harga akhir ${barang} tersebut adalah ...`,
      bayar,
      `Harga setelah diskon ${p1}% = Rp${fmt(Math.round(h * (1 - p1 / 100)))}. Diskon ${p2}% berikutnya menghasilkan harga akhir Rp${fmt(bayar)}.`
    );
  },
};

const CERITA_BUNGA: Tpl = {
  bab: "tiu-persen",
  count: 110,
  make: (r) => {
    const m = rngInt(r, 1, 10) * 100000;
    const p = rngPick(r, [2, 3, 4, 5, 6, 10, 12]);
    const t = rngInt(r, 2, 5);
    const bunga = (m * p * t) / 100;
    const akhir = m + bunga;
    if (r() < 0.5) {
      return raw(
        r,
        `Ayah menabung Rp${fmt(m)} di bank dengan bunga tunggal ${p}% per tahun. Besar bunga setelah ${t} tahun adalah ...`,
        bunga,
        `Bunga = ${p}% × Rp${fmt(m)} × ${t} = ${p}/100 × Rp${fmt(m)} × ${t} = Rp${fmt(bunga)}.`
      );
    }
    return raw(
      r,
      `Simpanan Rp${fmt(m)} berbunga tunggal ${p}% per tahun. Setelah ${t} tahun, jumlah tabungan menjadi ...`,
      akhir,
      `Bunga ${t} tahun = Rp${fmt(bunga)}, sehingga jumlah akhir = Rp${fmt(m)} + Rp${fmt(bunga)} = Rp${fmt(akhir)}.`
    );
  },
};

const CERITA_JARAK: Tpl = {
  bab: "tiu-cerita",
  count: 130,
  make: (r) => {
    const v = rngPick(r, [40, 45, 50, 55, 60, 70, 80]);
    const f = rngInt(r, 0, 2);
    if (f === 0) {
      const even = v % 2 === 0;
      const t = even && r() < 0.4 ? rngInt(r, 0, 2) * 1 + 0.5 : rngInt(r, 1, 6);
      const s = v * t;
      return raw(
        r,
        `Sebuah bus bergerak dengan kelajuan tetap ${v} km/jam. Jarak yang ditempuh bus setelah ${t.toString().replace(".", ",")} jam adalah ...`,
        s,
        `Jarak = kelajuan × waktu = ${v} × ${t.toString().replace(".", ",")} = ${fmt(s)} km.`
      );
    }
    if (f === 1) {
      const t = rngInt(r, 1, 6);
      const s = v * t;
      return raw(
        r,
        `Dengan kelajuan ${v} km/jam, sebuah mobil menempuh ${fmt(s)} km. Waktu yang dibutuhkan adalah ...`,
        t,
        `Waktu = jarak ÷ kelajuan = ${fmt(s)} ÷ ${v} = ${t} jam.`
      );
    }
    const startH = rngInt(r, 5, 9);
    const startM = rngPick(r, [0, 15, 30, 45]);
    const th = rngInt(r, 1, 6);
    const tm = rngPick(r, [0, 15, 30, 45]);
    const total = startH * 60 + startM + th * 60 + tm;
    const hh = Math.floor(total / 60);
    const mm = total % 60;
    const tiba = `${hh}.${String(mm).padStart(2, "0")}`;
    const start = `${startH}.${String(startM).padStart(2, "0")}`;
    // jawaban berupa jam, bukan angka biasa — susun opsi manual
    const wrong = new Set<string>();
    while (wrong.size < 3) {
      const dt = rngInt(r, -120, 120);
      const t2 = Math.max(0, total + dt);
      const s2 = `${Math.floor(t2 / 60)}.${String(t2 % 60).padStart(2, "0")}`;
      if (s2 !== tiba) wrong.add(s2);
    }
    const opts = rngShuffle(r, [tiba, ...wrong]);
    return {
      text: `Kereta berangkat pukul ${start} dan melaju tetap selama ${th} jam ${tm} menit. Kereta tiba pukul ...`,
      options: opts,
      correct: tiba,
      explanation: `Pukul ${start} = ${startH * 60 + startM} menit. Ditambah ${th * 60 + tm} menit perjalanan menjadi ${total} menit = pukul ${tiba}.`,
      dedupeKey: `NUM:JARAK:${startH}${startM}${th}${tm}`,
    };
  },
};

const KERJA_PAIRS: [number, number, number][] = [
  [3, 6, 2], [4, 4, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [20, 30, 12],
  [12, 24, 8], [10, 40, 8], [9, 18, 6], [8, 8, 4], [15, 30, 10], [16, 48, 12],
  [24, 12, 8], [48, 16, 12],
];

const NAMA_PEKERJA = ["Andi", "Budi", "Citra", "Dewi", "Eko", "Fajar", "Gita", "Hana", "Iwan", "Joko"];

const CERITA_KERJA: Tpl = {
  bab: "tiu-persen",
  count: 130,
  make: (r, i) => {
    const [x, y, res] = KERJA_PAIRS[i % KERJA_PAIRS.length];
    const k = Math.floor(i / KERJA_PAIRS.length);
    const n1 = k % 10;
    const n2 = (n1 + 1 + (k % 9)) % 10;
    const names = [NAMA_PEKERJA[n1], NAMA_PEKERJA[n2]];
    return raw(
      r,
      `${names[0]} mampu menyelesaikan sebuah pekerjaan dalam ${x} hari, sedangkan ${names[1]} menyelesaikan pekerjaan yang sama dalam ${y} hari. Jika mereka bekerja bersama-sama, pekerjaan selesai dalam ...`,
      res,
      `Dalam satu hari ${names[0]} menyelesaikan 1/${x} bagian dan ${names[1]} 1/${y} bagian. Gabungan keduanya = 1/${x} + 1/${y} = 1/${res}. Jadi pekerjaan tuntas ${res} hari.`
    );
  },
};

const CERITA_UMUR: Tpl = {
  bab: "tiu-cerita",
  count: 120,
  make: (r) => {
    if (r() < 0.5) {
      const x = rngInt(r, 2, 5);
      const anak = rngInt(r, 6, 15);
      const n = anak * (x + 1);
      const pasangan = rngPick(r, [["ayah", "anaknya"], ["ibu", "anaknya"], ["kakak", "adiknya"]]);
      return raw(
        r,
        `Umur ${pasangan[0]} ${x} kali umur ${pasangan[1]}. Jika jumlah umur mereka ${n} tahun, umur ${pasangan[1]} sekarang adalah ...`,
        anak,
        `Misal umur ${pasangan[1]} = a. Maka umur ${pasangan[0]} = ${x}a, dan ${x}a + a = ${x + 1}a = ${n}, sehingga a = ${anak} tahun.`
      );
    }
    const k = rngInt(r, 2, 4);
    const m = rngInt(r, 3, 5);
    const b = rngInt(r, 10, 20);
    const nowA = k * (b - m) + m;
    if (r() < 0.5) {
      return raw(
        r,
        `${m} tahun lalu umur pak Raka ${k} kali umur anaknya. Jika umur anaknya sekarang ${b} tahun, umur pak Raka sekarang adalah ...`,
        nowA,
        `${m} tahun lalu umur anak = ${b} − ${m} = ${b - m} tahun, sehingga umur pak Raka = ${k} × ${b - m} = ${k * (b - m)}. Umur sekarang = ${k * (b - m)} + ${m} = ${nowA} tahun.`
      );
    }
    return raw(
      r,
      `${m} tahun lalu umur pak Raka ${k} kali umur anaknya. Jika umur pak Raka sekarang ${nowA} tahun, umur anaknya sekarang adalah ...`,
      b,
      `Umur pak Raka ${m} tahun lalu = ${nowA} − ${m} = ${nowA - m} = ${k} × umur anak, sehingga umur anak saat itu ${b - m} tahun. Sekarang umurnya ${b - m} + ${m} = ${b} tahun.`
    );
  },
};

const RASIO_PAIRS: [number, number][] = [
  [1, 2], [2, 3], [3, 4], [1, 3], [2, 5], [3, 5], [4, 5], [1, 4], [3, 7], [2, 7],
];

const CERITA_RASIO: Tpl = {
  bab: "tiu-senilai",
  count: 120,
  make: (r, i) => {
    let [m, n] = RASIO_PAIRS[i % RASIO_PAIRS.length];
    if (Math.floor(i / 10) % 2 === 1) [m, n] = [n, m];
    const k = 5000 * (1 + Math.floor(i / 20));
    const total = (m + n) * k;
    const besar = Math.max(m, n) * k;
    const nama = ["Ani", "Budi"];
    return raw(
      r,
      `Uang ${nama[0]} dan ${nama[1]} berbanding ${m} : ${n}. Jika jumlah uang mereka Rp${fmt(total)}, uang ${m > n ? nama[0] : nama[1]} adalah ...`,
      besar,
      `Total bagian = ${m} + ${n} = ${m + n}, jadi satu bagian = Rp${fmt(total)} ÷ ${m + n} = Rp${fmt(k)}. Uang ${m > n ? nama[0] : nama[1]} = ${Math.max(m, n)} × Rp${fmt(k)} = Rp${fmt(besar)}.`
    );
  },
};

const CERITA_SISWA: Tpl = {
  bab: "tiu-cerita",
  count: 100,
  make: (r) => {
    let n = rngPick(r, [20, 40, 50, 60, 80, 100, 120, 150, 200, 300, 400]);
    let p = rngInt(r, 2, 16) * 5;
    while ((n * p) % 100 !== 0) {
      p += 5;
      if (p > 90) { n = rngPick(r, [100, 200, 400]); p = 25; }
    }
    const perempuan = (n * p) / 100;
    const laki = n - perempuan;
    if (r() < 0.5) {
      return raw(
        r,
        `Dalam satu kelas terdapat ${n} siswa. Jika ${p}% di antaranya perempuan, banyak siswa laki-laki adalah ...`,
        laki,
        `Perempuan = ${p}% × ${n} = ${perempuan} siswa, sehingga laki-laki = ${n} − ${perempuan} = ${laki} siswa.`
      );
    }
    return raw(
      r,
      `Dari ${n} siswa, ${p}% di antaranya perempuan. Banyak siswa perempuan adalah ...`,
      perempuan,
      `Perempuan = ${p}% × ${n} = ${p}/100 × ${n} = ${perempuan} siswa.`
    );
  },
};

const RATA_RATA: Tpl = {
  bab: "tiu-cerita",
  count: 160,
  make: (r) => {
    const f = rngInt(r, 0, 2);
    if (f === 0) {
      const m = rngInt(r, 12, 25) * 5;
      const xs: number[] = [];
      let sum = 0;
      for (let i = 0; i < 4; i++) {
        const v = rngInt(r, Math.max(1, m - 40), m + 15);
        xs.push(v);
        sum += v;
      }
      const ans = 5 * m - sum;
      if (ans <= 0) return RATA_RATA.make(mulberry32(rngInt(r, 1, 999999)), 0);
      return raw(
        r,
        `Rata-rata lima bilangan adalah ${m}. Jika empat bilangannya ${xs.map(fmt).join(", ")}, bilangan kelima adalah ...`,
        ans,
        `Jumlah kelima bilangan = 5 × ${m} = ${fmt(5 * m)}. Jumlah empat bilangan pertama = ${fmt(sum)}, sehingga bilangan kelima = ${fmt(5 * m)} − ${fmt(sum)} = ${fmt(ans)}.`
      );
    }
    if (f === 1) {
      const x = rngInt(r, 4, 6);
      const m = rngInt(r, 13, 18) * 5;
      const d = rngInt(r, 1, 3) * (r() < 0.5 ? 1 : -1);
      const m2 = m + d;
      const n = (x + 1) * m2 - x * m;
      if (n < 5 || n > 3 * m) return RATA_RATA.make(mulberry32(rngInt(r, 1, 999999)), 0);
      return raw(
        r,
        `Rata-rata ${x} bilangan adalah ${m}. Setelah ditambah satu bilangan, rata-ratanya menjadi ${m2}. Nilai bilangan yang ditambahkan adalah ...`,
        n,
        `Jumlah lama = ${x} × ${m} = ${fmt(x * m)}. Jumlah baru = ${x + 1} × ${m2} = ${fmt((x + 1) * m2)}. Bilangan yang ditambahkan = ${fmt((x + 1) * m2)} − ${fmt(x * m)} = ${fmt(n)}.`
      );
    }
    const a = rngInt(r, 8, 15);
    const b = rngInt(r, 4, 10);
    const ma = rngInt(r, 30, 38) * 5;
    const mb = rngInt(r, 28, 36) * 5;
    const tot = a * ma + b * mb;
    const gab = a + b;
    if (tot % gab !== 0) return RATA_RATA.make(mulberry32(rngInt(r, 1, 999999)), 0);
    return raw(
      r,
      `Rata-rata tinggi ${a} siswa kelas A adalah ${ma} cm dan ${b} siswa kelas B adalah ${mb} cm. Jika kelas digabung, rata-rata tinggi seluruh siswa adalah ...`,
      tot / gab,
      `Jumlah tinggi kelas A = ${a} × ${ma} = ${fmt(a * ma)} cm; kelas B = ${b} × ${mb} = ${fmt(b * mb)} cm. Total ${fmt(tot)} cm dibagi ${gab} siswa = ${fmt(tot / gab)} cm.`
    );
  },
};

const NAMA_ORANG = ["Ani", "Bima", "Cakra", "Dita", "Erlan", "Fitri", "Gilang", "Hesti", "Indra", "Jihan"];

const PERBANDINGAN: Tpl = {
  bab: "tiu-perbandingan-kuantitatif",
  count: 130,
  make: (r) => {
    const n = rngInt(r, 4, 5);
    const names = rngShuffle(r, NAMA_ORANG).slice(0, n);
    const urutan = rngShuffle(r, names); // index 0 = paling tinggi
    const val: Record<string, number> = {};
    urutan.forEach((nm, i) => (val[nm] = 200 - i * 5));
    const semuaPasang: [string, string][] = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) semuaPasang.push([urutan[i], urutan[j]]);
    const terpenuhi = (a: string, b: string) => val[a] > val[b];
    const hitungSolusi = (konsList: { a: string; b: string }[]): number => {
      let count = 0;
      const permute = (arr: string[], cur: string[]) => {
        if (count > 1) return;
        if (arr.length === 0) {
          const pos: Record<string, number> = {};
          cur.forEach((nm, i) => (pos[nm] = i));
          if (konsList.every((k) => pos[k.a] < pos[k.b])) count++;
          return;
        }
        for (let i = 0; i < arr.length; i++) {
          permute([...arr.slice(0, i), ...arr.slice(i + 1)], [...cur, arr[i]]);
        }
      };
      permute([...names], []);
      return count;
    };
    let chosen: { a: string; b: string }[] = [];
    const pool = rngShuffle(r, semuaPasang);
    for (const [a, b] of pool) {
      if (!terpenuhi(a, b)) continue;
      const next = [...chosen, { a, b }];
      if (hitungSolusi(next) === 1) {
        chosen = next;
        break;
      }
      chosen = next;
    }
    if (chosen.length === 0 || hitungSolusi(chosen) !== 1) {
      return PERBANDINGAN.make(mulberry32(rngInt(r, 1, 999999)), 0);
    }
    const teks = chosen.map((k) => `${k.a} lebih tinggi daripada ${k.b}`).join("; ");
    const jawab = urutan[0];
    const opts = rngShuffle(r, names);
    return {
      text: `Diketahui ${teks}. Siapa yang paling tinggi?`,
      options: opts,
      correct: jawab,
      explanation: `Dari pernyataan tersebut, urutan tinggi badan dari yang tertinggi adalah ${urutan.join(", ")}. Jadi yang paling tinggi adalah ${jawab}.`,
      dedupeKey: `NUM:PERB:${urutan.join("-")}:${chosen.map((k) => k.a + k.b).join("|")}`,
    };
  },
};

// ---------- template tambahan untuk bab latihan ----------

/** Pecahan paling sederhana dari p/q dengan gcd > 1, atau p/q sendiri. */
function sederhana(p: number, q: number): string {
  const g = gcd(p, q);
  return `${p / g}/${q / g}`;
}

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Opsi pecahan: jawaban + 3 pengecoh masuk akal (tidak sama & positif). */
function pecahanOptions(rnd: Rnd, ans: string, alternatif: string[]): string[] {
  const seen = new Set<string>([ans]);
  const out: string[] = [];
  for (const c of rngShuffle(rnd, alternatif)) {
    if (!seen.has(c) && out.length < 3) {
      seen.add(c);
      out.push(c);
    }
  }
  let k = 1;
  while (out.length < 3) {
    const fallback = `${k + 1}/${k + 3}`;
    if (!seen.has(fallback)) {
      seen.add(fallback);
      out.push(fallback);
    }
    k++;
  }
  return rngShuffle(rnd, [ans, ...out]);
}

const PECAHAN: Tpl = {
  count: 90,
  bab: "tiu-pecahan",
  make: (r, i) => {
    const f = i % 3;
    if (f === 0) {
      // tambah/kurang dengan penyebut kecil
      const b1 = rngPick(r, [2, 3, 4, 5, 6, 8, 10]);
      const b2 = rngPick(r, [2, 3, 4, 6, 8, 10, 12].filter((x) => x !== b1));
      const n1 = rngInt(r, 1, b1 - 1);
      const n2 = rngInt(r, 1, b2 - 1);
      const plus = r() < 0.5;
      const L = (b1 * b2) / gcd(b1, b2);
      const num = plus ? n1 * (L / b1) + n2 * (L / b2) : n1 * (L / b1) - n2 * (L / b2);
      if (num <= 0) {
        const a2 = n1 * (L / b1) + n2 * (L / b2);
        const ans = sederhana(a2, L);
        const alts = [`${a2}/${L + 1}`, `${a2 + 1}/${L}`, `${a2}/${L * 2}`, `${n1 + n2}/${b1 + b2}`, `${a2}/${L}`];
        return {
          text: `Hasil dari ${n1}/${b1} + ${n2}/${b2} = ...`,
          options: pecahanOptions(r, ans, alts),
          correct: ans,
          explanation: `Samakan penyebut: KPK(${b1}, ${b2}) = ${L}. Jadi ${n1}/${b1} = ${n1 * (L / b1)}/${L} dan ${n2}/${b2} = ${n2 * (L / b2)}/${L}. Hasilnya = ${sederhana(a2, L)}.`,
          dedupeKey: `NUM:PECAH:T:${n1}/${b1}+${n2}/${b2}`,
        };
      }
      const ans = sederhana(num, L);
      const alts = [`${num}/${L + 1}`, `${num + 1}/${L}`, `${num}/${L * 2}`, `${n1 + n2}/${b1 + b2}`, `${num}/${L}`];
      return {
        text: `Hasil dari ${n1}/${b1} ${plus ? "+" : "−"} ${n2}/${b2} = ...`,
        options: pecahanOptions(r, ans, alts),
        correct: ans,
        explanation: `Samakan penyebut: KPK(${b1}, ${b2}) = ${L}. ${n1}/${b1} = ${n1 * (L / b1)}/${L} dan ${n2}/${b2} = ${n2 * (L / b2)}/${L}. ${n1 * (L / b1)} ${plus ? "+" : "−"} ${n2 * (L / b2)} = ${num}, jadi hasilnya ${ans}.`,
        dedupeKey: `NUM:PECAH:${n1}/${b1}${plus ? "+" : "-"}${n2}/${b2}`,
      };
    }
    if (f === 1) {
      // pecahan dari jumlah
      const denom = rngPick(r, [3, 4, 5, 6, 8]);
      const num = rngInt(r, 1, denom - 1);
      const total = denom * rngInt(r, 6, 30);
      const ans = (total * num) / denom;
      return {
        text: `${num}/${denom} dari ${fmt(total)} adalah ...`,
        options: numOptions(r, ans, [1, -1, 2, -2, 5, -5, 10, -10]),
        correct: fmt(ans),
        explanation: `${num}/${denom} × ${fmt(total)} = ${fmt(ans)}. Hitung satu bagian dulu: ${fmt(total)} ÷ ${denom} = ${fmt(total / denom)}, lalu kalikan ${num}.`,
        dedupeKey: `NUM:PECAH:J:${num}/${denom}x${total}`,
      };
    }
    // membandingkan dua pecahan
    const a = rngInt(r, 1, 9);
    let b = rngInt(r, a + 1, 12);
    const c = rngInt(r, 1, 9);
    let d = rngInt(r, c + 1, 12);
    for (let t = 0; (a / b === c / d || d <= c) && t < 20; t++) d = rngInt(r, c + 1, 12);
    const kiri = a / b > c / d;
    const ans = kiri ? `${a}/${b}` : `${c}/${d}`;
    const des3 = (x: number) => x.toFixed(3).replace(".", ",");
    return {
      text: `Manakah pecahan yang nilainya PALING BESAR?`,
      options: pecahanOptions(r, ans, [`${a}/${b}`, `${c}/${d}`, `${a + c}/${b + d}`, `${b}/${a}`, `${d}/${c}`, `${a + 1}/${b}`, `${c + 1}/${d}`]),
      correct: ans,
      explanation: `Samakan penyebut atau desimalkan: ${a}/${b} = ${des3(a / b)} dan ${c}/${d} = ${des3(c / d)}. Karena ${des3(kiri ? a / b : c / d)} > ${des3(kiri ? c / d : a / b)}, pecahan terbesar adalah ${ans}.`,
      dedupeKey: `NUM:PECAH:B:${a}/${b}:${c}/${d}`,
    };
  },
};

const DESIMAL: Tpl = {
  count: 90,
  bab: "tiu-desimal",
  make: (r, i) => {
    const f = i % 3;
    const dec = (x: number) => x.toLocaleString("id-ID", { maximumFractionDigits: 2 });
    if (f === 0) {
      // tambah/kurang desimal
      const a = rngInt(r, 11, 990) / 10;
      const b = rngInt(r, 11, 990) / 10;
      const plus = r() < 0.5;
      const ans = plus ? a + b : Math.max(a, b) - Math.min(a, b);
      const t1 = plus ? `${dec(a)} + ${dec(b)}` : `${dec(Math.max(a, b))} − ${dec(Math.min(a, b))}`;
      return {
        text: `Hasil dari ${t1} = ...`,
        options: numOptions(r, ans, [1, -1, 2, -2, 3, -3, 10, -10]),
        correct: dec(ans),
        explanation: `Luruskan koma pada nilai tempat yang sama, lalu jumlah/kurangkan: ${t1} = ${dec(ans)}. Hati-hati dengan letak koma saat menyalin jawaban.`,
        dedupeKey: `NUM:DES:T:${t1}`,
      };
    }
    if (f === 1) {
      // desimal × bilangan bulat (satu angka di belakang koma)
      const a = rngPick(r, [1.5, 2.5, 3.5, 4.5, 6.5, 2.2, 3.4, 7.5]);
      const n = rngInt(r, 3, 12);
      const ans = a * n;
      return {
        text: `Hasil dari ${dec(a)} × ${n} = ...`,
        options: numOptions(r, ans, [1, -1, 2, -2, 5, -5]),
        correct: dec(ans),
        explanation: `${dec(a)} = ${Math.round(a * 10)}/10, sehingga ${dec(a)} × ${n} = (${Math.round(a * 10)} × ${n}) ÷ 10 = ${Math.round(a * 10) * n}/10 = ${dec(ans)}.`,
        dedupeKey: `NUM:DES:K:${a}x${n}`,
      };
    }
    // perbandingan nilai tempat / geser koma
    const a = rngInt(r, 101, 9999) / 100;
    const mode = rngInt(r, 0, 1);
    if (mode === 0) {
      const ans = a * 10;
      return {
        text: `Bilangan ${dec(a)} dikalikan 10 menghasilkan ...`,
        options: numOptions(r, ans, [1, -1, 10, -10]),
        correct: dec(ans),
        explanation: `Mengalikan dengan 10 menggeser koma satu tempat ke kanan: ${dec(a)} → ${dec(ans)}.`,
        dedupeKey: `NUM:DES:G:${a}x10`,
      };
    }
    const ans = a / 10;
    return {
      text: `Bilangan ${dec(a)} dibagi 10 menghasilkan ...`,
      options: numOptions(r, ans, [1, -1, 10, -10]),
      correct: dec(ans),
      explanation: `Membagi dengan 10 menggeser koma satu tempat ke kiri: ${dec(a)} → ${dec(ans)}.`,
      dedupeKey: `NUM:DES:G:${a}d10`,
    };
  },
};

/** Tabel SVG sederhana dengan header berlatar. */
function svgTable(judulKolom: string[], baris: string[][], lebar = 470): string {
  const colW = Math.floor(lebar / judulKolom.length);
  const rowH = 34;
  const h = (baris.length + 1) * rowH + 8;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lebar} ${h}" width="100%" style="max-width:${lebar}px">`;
  s += `<rect x="0" y="0" width="${lebar}" height="${h}" fill="none"/>`;
  judulKolom.forEach((c, j) => {
    s += `<rect x="${j * colW}" y="4" width="${colW}" height="${rowH}" fill="#e2e8f0" stroke="#94a3b8"/>`;
    s += `<text x="${j * colW + colW / 2}" y="${4 + 22}" text-anchor="middle" font-family="Arial" font-size="15" font-weight="bold" fill="#334155">${c}</text>`;
  });
  baris.forEach((br, i) => {
    br.forEach((c, j) => {
      s += `<rect x="${j * colW}" y="${4 + (i + 1) * rowH}" width="${colW}" height="${rowH}" fill="${i % 2 ? "#f8fafc" : "#ffffff"}" stroke="#94a3b8"/>`;
      s += `<text x="${j * colW + colW / 2}" y="${4 + (i + 1) * rowH + 22}" text-anchor="middle" font-family="Arial" font-size="15" fill="#1e293b">${c}</text>`;
    });
  });
  return s + "</svg>";
}

const TABEL: Tpl = {
  count: 80,
  bab: "tiu-tabel",
  make: (r, i) => {
    const hari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
    const barang = ["Buku", "Pensil", "Penghapus", "Penggaris"];
    // penjualan[barang][hari] — angka bulat kecil agar hitungan cepat
    const jual: number[][] = barang.map(() => hari.map(() => rngInt(r, 8, 40)));
    const mode = i % 4;
    const cols = ["Barang", ...hari];
    const rows = barang.map((b, bi) => [b, ...jual[bi].map((v) => String(v))]);
    const figure = svgTable(cols, rows);
    const teksAwal = `Tabel berikut menyatakan banyak barang yang terjual di sebuah toko dalam satu minggu.`;

    if (mode === 0) {
      // total satu barang selama 5 hari
      const bi = rngInt(r, 0, 3);
      const total = jual[bi].reduce((a, b) => a + b, 0);
      return {
        text: `${teksAwal} Banyak ${barang[bi]} yang terjual selama lima hari adalah ...`,
        figure,
        options: numOptions(r, total, [1, -1, 2, -2, 3, -3]),
        correct: fmt(total),
        explanation: `Jumlahkan kelima hari: ${jual[bi].join(" + ")} = ${fmt(total)}.`,
        dedupeKey: `NUM:TAB:T:${jual.flat().join(",")}:${bi}`,
      };
    }
    if (mode === 1) {
      // selisih dua barang pada satu hari
      const bi = rngInt(r, 0, 3);
      let bj = rngInt(r, 0, 3);
      while (bj === bi) bj = rngInt(r, 0, 3);
      const hi = rngInt(r, 0, 4);
      const sel = Math.abs(jual[bi][hi] - jual[bj][hi]);
      return {
        text: `${teksAwal} Selisih banyak ${barang[bi]} dan ${barang[bj]} yang terjual pada hari ${hari[hi]} adalah ...`,
        figure,
        options: numOptions(r, sel, [1, -1, 2, -2, 3, -3]),
        correct: fmt(sel),
        explanation: `Pada ${hari[hi]}: ${barang[bi]} = ${jual[bi][hi]} dan ${barang[bj]} = ${jual[bj][hi]}. Selisihnya = |${jual[bi][hi]} − ${jual[bj][hi]}| = ${fmt(sel)}.`,
        dedupeKey: `NUM:TAB:S:${jual.flat().join(",")}:${bi}${bj}${hi}`,
      };
    }
    if (mode === 2) {
      // rata-rata penjualan satu barang per hari
      const bi = rngInt(r, 0, 3);
      const total = jual[bi].reduce((a, b) => a + b, 0);
      if (total % 5 !== 0) {
        const totB = barang.map((_, k) => jual[k].reduce((a, b) => a + b, 0));
        const sumAll = totB.reduce((a, b) => a + b, 0);
        if (sumAll % 20 === 0) {
          return {
            text: `${teksAwal} Rata-rata banyak barang (seluruh jenis) yang terjual per hari adalah ...`,
            figure,
            options: numOptions(r, sumAll / 20, [1, -1, 2, -2]),
            correct: fmt(sumAll / 20),
            explanation: `Total semua penjualan = ${fmt(sumAll)} dalam 5 hari × 4 jenis = 20 kotak data, jadi rata-rata = ${fmt(sumAll)} ÷ 20 = ${fmt(sumAll / 20)}.`,
            dedupeKey: `NUM:TAB:R2:${jual.flat().join(",")}`,
          };
        }
        const maxTot = Math.max(...totB);
        const biMax = totB.indexOf(maxTot);
        return {
          text: `${teksAwal} Barang yang paling banyak terjual selama lima hari adalah ...`,
          figure,
          options: barang,
          correct: barang[biMax],
          explanation: `Total tiap barang: ${barang.map((b, k) => `${b} ${fmt(totB[k])}`).join(", ")}. Terbanyak adalah ${barang[biMax]}.`,
          dedupeKey: `NUM:TAB:M:${jual.flat().join(",")}`,
        };
      }
      return {
        text: `${teksAwal} Rata-rata banyak ${barang[bi]} yang terjual per hari adalah ...`,
        figure,
        options: numOptions(r, total / 5, [1, -1, 2, -2]),
        correct: fmt(total / 5),
        explanation: `Total ${barang[bi]} = ${fmt(total)} dalam 5 hari, jadi rata-rata = ${fmt(total)} ÷ 5 = ${fmt(total / 5)}.`,
        dedupeKey: `NUM:TAB:R:${jual.flat().join(",")}:${bi}`,
      };
    }
    // hari dengan penjualan total terbesar
    const totHari = hari.map((_, hi) => barang.reduce((a, _, bi) => a + jual[bi][hi], 0));
    const maxH = Math.max(...totHari);
    const hiMax = totHari.indexOf(maxH);
    return {
      text: `${teksAwal} Hari dengan total penjualan (semua barang) paling banyak adalah ...`,
      figure,
      options: hari,
      correct: hari[hiMax],
      explanation: `Total per hari: ${hari.map((h, hi) => `${h} ${fmt(totHari[hi])}`).join(", ")}. Tertinggi pada ${hari[hiMax]} (${fmt(maxH)}).`,
      dedupeKey: `NUM:TAB:H:${jual.flat().join(",")}`,
    };
  },
};

const SENILAI_TIDAK: Tpl = {
  count: 80,
  bab: "tiu-senilai",
  make: (r, i) => {
    const f = i % 4;
    if (f === 0) {
      // tidak senilai: pekerja & waktu — jawaban selalu bulat
      const pekerja1 = rngPick(r, [12, 15, 18, 20, 24, 30, 36, 40]);
      const hari = rngPick(r, [6, 8, 10, 12, 15, 20]);
      const totalKerja = pekerja1 * hari; // orang-hari, konstanta pekerjaan
      const pembagi: number[] = [];
      for (let d = 5; d <= 60; d++) if (totalKerja % d === 0 && d !== pekerja1) pembagi.push(d);
      const pekerja2 = rngPick(r, pembagi);
      const ans = totalKerja / pekerja2;
      return {
        text: `Sebuah proyek dapat diselesaikan oleh ${pekerja1} pekerja dalam ${hari} hari dengan kemampuan kerja yang sama. Jika banyak pekerja diubah menjadi ${pekerja2} orang, proyek selesai dalam ... hari.`,
        options: numOptions(r, ans, [1, -1, 2, -2, 3, -3]),
        correct: fmt(ans),
        explanation: `Pekerja dan waktu berbanding TERBALIK (tidak senilai): total pekerjaan tetap = ${pekerja1} × ${hari} = ${fmt(totalKerja)} orang-hari. Dengan ${pekerja2} pekerja, waktu = ${fmt(totalKerja)} ÷ ${pekerja2} = ${fmt(ans)} hari.`,
        dedupeKey: `NUM:SEN:P:${pekerja1}x${hari}:${pekerja2}`,
      };
    }
    if (f === 1) {
      // senilai: harga satuan
      const buah = rngPick(r, [3, 4, 5, 6, 8]);
      const harga = rngPick(r, [12, 15, 18, 24, 30, 36]) * 1000;
      const buah2 = buah * rngPick(r, [2, 3]);
      const ans = (harga / buah) * buah2;
      return {
        text: `Harga ${buah} buku tulis adalah Rp${fmt(harga)}. Harga ${buah2} buku tulis yang sama adalah ...`,
        options: numOptions(r, ans / 1000, [1, -1, 2, -2, 5, -5]).map((x) => `Rp${x}.000`),
        correct: `Rp${fmt(ans)}`,
        explanation: `Harga satu buku = Rp${fmt(harga)} ÷ ${buah} = Rp${fmt(harga / buah)}. Harga ${buah2} buku = ${buah2} × Rp${fmt(harga / buah)} = Rp${fmt(ans)} (perbandingan senilai).`,
        dedupeKey: `NUM:SEN:H:${buah}x${harga}:${buah2}`,
      };
    }
    if (f === 2) {
      // tidak senilai: kecepatan konstan mesin / kebutuhan campuran
      const porsi1 = rngPick(r, [4, 5, 6, 8]);
      const gram = rngPick(r, [200, 250, 300, 400, 500]);
      const porsi2 = rngPick(r, [10, 12, 15, 20].filter((p) => (porsi1 ? (gram * p) % porsi1 === 0 : false)));
      const ans = (gram * porsi2) / porsi1;
      return {
        text: `Untuk membuat ${porsi1} porsi bakso, seorang juru masak membutuhkan ${fmt(gram)} gram daging cincang. Banyak daging cincang untuk ${porsi2} porsi adalah ... gram.`,
        options: numOptions(r, ans, [50, -50, 100, -100, 10, -10]),
        correct: fmt(ans),
        explanation: `Porsi dan daging berbanding SENILAI: satu porsi butuh ${fmt(gram)} ÷ ${porsi1} = ${fmt(gram / porsi1)} gram. Untuk ${porsi2} porsi = ${porsi2} × ${fmt(gram / porsi1)} = ${fmt(ans)} gram.`,
        dedupeKey: `NUM:SEN:B:${porsi1}x${gram}:${porsi2}`,
      };
    }
    // senilai: pembagian uang menurut perbandingan (uji konsep senilai)
    const [m, n] = rngPick(r, [
      [2, 3],
      [3, 4],
      [3, 5],
      [4, 5],
      [2, 5],
      [5, 7],
    ]);
    const k = rngPick(r, [2000, 5000, 10000, 15000, 20000]);
    const total = (m + n) * k;
    const ans = n * k;
    return {
      text: `Sejumlah uang Rp${fmt(total)} dibagi kepada dua orang menurut perbandingan ${m} : ${n}. Bagian orang kedua (yang bagian lebih besar) adalah ...`,
      options: numOptions(r, ans / 1000, [1, -1, 2, -2, 5, -5]).map((x) => `Rp${x}.000`),
      correct: `Rp${fmt(ans)}`,
      explanation: `Jumlah bagian = ${m} + ${n} = ${m + n}. Satu bagian = Rp${fmt(total)} ÷ ${m + n} = Rp${fmt(k)}. Bagian kedua = ${n} × Rp${fmt(k)} = Rp${fmt(ans)}.`,
      dedupeKey: `NUM:SEN:U:${m}:${n}x${k}`,
    };
  },
};

// ---------- perakitan ----------

const TEMPLATES: Tpl[] = [
  HITUNG_DUA_OP,
  HITUNG_BERANTAI,
  PERSEN,
  DERET_ARIT,
  DERET_GEO,
  DERET_PLUS_KALI,
  DERET_FIBO,
  DERET_SELANG,
  DERET_MENAIK,
  KUADRAT,
  CERITA_DISKON,
  CERITA_BUNGA,
  CERITA_JARAK,
  CERITA_KERJA,
  CERITA_UMUR,
  CERITA_RASIO,
  CERITA_SISWA,
  RATA_RATA,
  PERBANDINGAN,
  PECAHAN,
  DESIMAL,
  TABEL,
  SENILAI_TIDAK,
];

export function buildNumerik(): Question[] {
  const out: Question[] = [];
  let idx = 0;
  for (const tpl of TEMPLATES) {
    for (let i = 0; i < tpl.count; i++) {
      const id = BASE + idx;
      const r = mulberry32(909090 + idx * 7919);
      const q0 = tpl.make(r, i);
      out.push({
        id,
        kelompok: "TIU",
        sub: "Numerik",
        bab: tpl.bab,
        ...finalize(q0),
      });
      idx++;
    }
  }
  return out;
}
