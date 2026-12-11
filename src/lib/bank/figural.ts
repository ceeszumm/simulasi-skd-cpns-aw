// Bank soal Figural — generator parametrik berbasis SVG.
// Setiap ID menghasilkan gambar yang sama (RNG deterministik).

import type { Question } from "../questions";
import {
  arrowInner,
  colonSep,
  boxAt,
  qmark,
  rowSvg,
  single,
  C,
  cornerDotInner,
  diagInner,
  flagInner,
  halfSquareInner,
  letterFInner,
  nestedInner,
  quadInner,
  triInner,
  triInSquareInner,
  triDotInner,
  circleInner,
  dotsInner,
  STAR,
  starInSquareInner,
} from "./svghelp";
import { mulberry32, rngInt, rngPick, rngSample, rngShuffle, type Rnd } from "./rng";

const BASE = 200000;

interface Raw {
  text: string;
  figure?: string;
  options: string[]; // svg string
  correct: string;
  explanation: string;
}

function toQ(id: number, rawQ: Raw): Question {
  const idx = rawQ.options.indexOf(rawQ.correct);
  return {
    id,
    kelompok: "TIU",
    sub: "Figural",
    text: rawQ.text,
    figure: rawQ.figure,
    options: rawQ.options.map((s) => ({ svg: s })),
    answer: idx >= 0 ? idx : 0,
    explanation: rawQ.explanation,
    dedupeKey: `FIG:${rawQ.figure ?? ""}|${rawQ.options.join("~")}`,
  };
}

const POLA_TXT = "Perhatikan pola gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...";

function series(inner: string[], width = 470): string {
  const cells: string[] = [];
  inner.forEach((s, i) => {
    cells.push(boxAt(s, 1.5 + i * 122));
    if (i < inner.length - 1) {
      cells.push(
        `<text x="${112 + i * 122}" y="62" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#64748b">&#8594;</text>`
      );
    }
  });
  cells.push(qmark(1.5 + inner.length * 122));
  return rowSvg(cells, width);
}

function analogRowFig(a: string, b: string, c: string): string {
  const cells = [
    boxAt(a, 1.5),
    colonSep(112),
    boxAt(b, 123.5),
    colonSep(234, true),
    boxAt(c, 245.5),
    colonSep(356),
    qmark(367.5),
  ];
  return rowSvg(cells, 470);
}

// ---------- F1: rotasi panah ----------

const F1: Tpl = {
  count: 160,
  bab: "tiu-figural-seri",
  make: (r) => {
    const shape = rngInt(r, 0, 1);
    const step = rngPick(r, [30, 45, 60, 90, 135]);
    const dir = r() < 0.5 ? 1 : -1;
    const base = rngInt(r, 0, 7) * 45;
    const deg = (x: number) => (((x % 360) + 360) % 360);
    const innerAt = (d: number) => (shape === 0 ? arrowInner(deg(d)) : arrowInner(deg(d), true));
    const frames = [0, 1, 2, 3].map((i) => innerAt(base + i * step * dir));
    const ansDeg = deg(base + 4 * step * dir);
    const correct = single(innerAt(ansDeg));
    const wrongSet = new Set<number>([ansDeg]);
    const wrong: string[] = [];
    while (wrong.length < 3) {
      const d = deg(rngInt(r, 0, 23) * 15);
      if (!wrongSet.has(d)) {
        wrongSet.add(d);
        wrong.push(single(innerAt(d)));
      }
    }
    return {
      text: POLA_TXT,
      figure: series(frames),
      options: rngShuffle(r, [correct, ...wrong]),
      correct,
      explanation: `Setiap gambar diputar ${step}° ${dir === 1 ? "searah" : "berlawanan arah"} jarum jam, sehingga gambar berikutnya diputar dari ${deg(base + 3 * step * dir)}° menjadi ${ansDeg}°.`,
    };
  },
};

// ---------- F2: bentuk + titik berputar ----------

const F2: Tpl = {
  count: 68,
  bab: "tiu-figural-seri",
  make: (r) => {
    const tipe = rngInt(r, 0, 4);
    const dir = r() < 0.5 ? 1 : -1;
    const step = tipe === 2 ? 1 : rngPick(r, [1, 2]);
    const N = tipe === 1 ? 3 : 4;
    const start = rngInt(r, 0, N - 1);
    const posAt = (i: number) => (((start + i * step * dir) % N) + N) % N;
    const innerAt = (p: number): string => {
      if (tipe === 0) return cornerDotInner((["TL", "TR", "BR", "BL"] as const)[p]);
      if (tipe === 1) return triDotInner(p as 0 | 1 | 2);
      if (tipe === 2) return halfSquareInner((["left", "top", "right", "bottom"] as const)[p]);
      if (tipe === 3) return flagInner(p as 0 | 1 | 2 | 3);
      const degs = [0, 90, 180, 270];
      return `<g transform="rotate(${degs[p]} 50 50)"><text x="50" y="76" text-anchor="middle" font-family="Arial, sans-serif" font-size="66" font-weight="bold" fill="${C}">F</text></g>`;
    };
    const nama =
      tipe === 0 ? "titik pada sudut kotak" :
      tipe === 1 ? "titik pada sudut segitiga" :
      tipe === 2 ? "bagian arsiran" :
      tipe === 3 ? "arah kibaran bendera" : "huruf F";
    const frames = [0, 1, 2, 3].map((i) => innerAt(posAt(i)));
    const ansPos = posAt(4);
    const correct = single(innerAt(ansPos));
    const wrongPos: number[] = [];
    const used = new Set<number>([ansPos]);
    while (wrongPos.length < Math.min(3, N - 1)) {
      const p = rngInt(r, 0, N - 1);
      if (!used.has(p)) {
        used.add(p);
        wrongPos.push(p);
      }
    }
    const wrongs = wrongPos.map((p) => single(innerAt(p)));
    if (N === 3) {
      // segitiga hanya punya 2 sudut lain — tambah pengecoh titik di tengah
      const center = single(
        `<polygon points="50,18 84,80 16,80" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="60" r="8" fill="${C}"/>`
      );
      wrongs.push(center);
    }
    const opts = rngShuffle(r, [correct, ...wrongs]);
    return {
      text: POLA_TXT,
      figure: series(frames),
      options: opts,
      correct,
      explanation: `Pola: ${nama} berpindah ${step === 1 ? "satu" : "dua"} langkah setiap gambar (${dir === 1 ? "searah" : "berlawanan arah"} jarum jam).`,
    };
  },
};

// ---------- F3: pencerminan ----------

const F3: Tpl = {
  count: 24,
  bab: "tiu-figural-cermin",
  make: (r) => {
    const tipe = rngInt(r, 0, 3); // 0: huruf F, 1: titik sudut, 2: kotak arsir, 3: bendera
    const axisV = r() < 0.5;
    // pose dasar yang tidak simetris terhadap sumbu pencerminan
    let pose: number;
    if (tipe === 2) {
      // left/top/right/bottom — hindari pose yang simetris pada sumbu soal
      pose = axisV ? rngPick(r, [0, 2]) : rngPick(r, [1, 3]);
    } else if (tipe === 3) {
      pose = axisV ? rngPick(r, [0, 2]) : rngInt(r, 0, 3);
    } else {
      pose = rngInt(r, 0, 3);
    }
    const poseAt = (k: number): string => {
      if (tipe === 0) {
        return `<g transform="rotate(${[0, 90, 180, 270][k]} 50 50)"><text x="50" y="76" text-anchor="middle" font-family="Arial, sans-serif" font-size="66" font-weight="bold" fill="${C}">F</text></g>`;
      }
      if (tipe === 1) return cornerDotInner((["TL", "TR", "BR", "BL"] as const)[k]);
      if (tipe === 2) return halfSquareInner((["left", "top", "right", "bottom"] as const)[k]);
      return flagInner(k as 0 | 1 | 2 | 3);
    };
    const nama =
      tipe === 0 ? "huruf F" :
      tipe === 1 ? "titik pada sudut" :
      tipe === 2 ? "kotak dengan arsiran" : "bendera";
    const baseInner = poseAt(pose);
    const flipH = (inner: string) => `<g transform="translate(100,0) scale(-1,1)">${inner}</g>`;
    const flipV = (inner: string) => `<g transform="translate(0,100) scale(1,-1)">${inner}</g>`;
    // pencerminan garis vertikal = balik kiri-kanan; garis horizontal = balik atas-bawah
    const correct = single(axisV ? flipH(baseInner) : flipV(baseInner));
    // Pose yang mirrornya sama dengan jawaban tidak boleh jadi pengecoh
    // (mis. kotak arsir kiri dicerminkan = kotak arsir kanan).
    const mirrorEquals = (k: number): boolean => {
      if (tipe === 1) {
        const m = axisV ? (k % 2 === 0 ? k + 1 : k - 1) : (k < 2 ? k + 2 : k - 2);
        return m === pose;
      }
      if (tipe === 2) return (k + 2) % 4 === pose;
      return false;
    };
    // pengecoh: pose lain dari keluarga bentuk yang sama (dijamin berbeda)
    const wrong: string[] = [];
    for (let k = 0; k < 4 && wrong.length < 3; k++) {
      if (k === pose || mirrorEquals(k)) continue;
      const s = single(poseAt(k));
      if (s !== correct && !wrong.includes(s)) wrong.push(s);
    }
    if (wrong.length < 3) {
      const ekstra =
        tipe === 2 ? single(halfSquareInner("full")) :
        tipe === 3 ? single(flipV(baseInner)) :
        single(`<g transform="rotate(45 50 50)">${baseInner}</g>`);
      if (ekstra !== correct && !wrong.includes(ekstra)) wrong.push(ekstra);
    }
    return {
      text: `Perhatikan gambar berikut. Gambar yang merupakan hasil pencerminan terhadap garis ${axisV ? "vertikal (kiri-kanan)" : "horizontal (atas-bawah)"} adalah ...`,
      figure: single(baseInner),
      options: rngShuffle(r, [correct, ...wrong]),
      correct,
      explanation: `Pencerminan ${axisV ? "vertikal membalik kiri-kanan" : "horizontal membalik atas-bawah"} dari ${nama}, sedangkan pilihan lain hanya berupa rotasi atau pose yang berbeda.`,
    };
  },
};

// ---------- F4: kelompok gambar (beda satu) ----------

const F4: Tpl = {
  count: 84,
  bab: "tiu-figural-beda",
  make: (r) => {
    const rule = rngInt(r, 0, 5);
    let sama: string[] = [];
    let beda = "";
    let exp = "";
    if (rule === 0) {
      const genap = r() < 0.5;
      const nSama = genap ? rngShuffle(r, [2, 4, 6]) : rngShuffle(r, [1, 3, 5]);
      const nBeda = genap ? rngPick(r, [1, 3, 5, 7]) : rngPick(r, [2, 4, 6]);
      sama = nSama.map((n) => dotsInner(n));
      beda = dotsInner(nBeda);
      exp = `Tiga gambar berisi titik berjumlah ${genap ? "genap" : "ganjil"} (${nSama.join(", ")}), satu gambar berisi ${nBeda} titik (${genap ? "ganjil" : "genap"}).`;
    } else if (rule === 1) {
      const a = rngInt(r, 0, 3);
      let b = rngInt(r, 0, 3);
      while (b === a) b = rngInt(r, 0, 3);
      const shapes = [arrowInner(0), flagInner(0), triDotInner(0), `<text x="50" y="76" text-anchor="middle" font-family="Arial, sans-serif" font-size="60" font-weight="bold" fill="${C}">R</text>`];
      const degs = rngSample(r, [0, 45, 90, 135, 180, 225, 270, 315], 3);
      sama = degs.map((d) => `<g transform="rotate(${d} 50 50)">${shapes[a]}</g>`);
      beda = `<g transform="rotate(${rngPick(r, [0, 45, 90, 135, 180, 225, 270, 315])} 50 50)">${shapes[b]}</g>`;
      exp = "Tiga gambar berbentuk sama (hanya berbeda arah putaran), satu gambar berbentuk berbeda.";
    } else if (rule === 2) {
      const closed = [circleInner(), quadInner(), triInner(), `<circle cx="50" cy="50" r="42" fill="none" stroke="${C}" stroke-width="3"/><polygon points="${STAR}" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/>`];
      const open = [
        `<line x1="20" y1="30" x2="80" y2="70" stroke="${C}" stroke-width="4" stroke-linecap="round"/>`,
        arrowInner(30),
        diagInner(false).replace(/<rect[^>]*\/>/, ""),
        `<polyline points="20,70 40,30 60,70 80,30" fill="none" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>`,
      ];
      sama = rngShuffle(r, closed).slice(0, 3);
      beda = rngPick(r, open);
      exp = "Tiga gambar berupa garis tertutup (bangun datar tertutup), satu gambar berupa garis terbuka.";
    } else if (rule === 3) {
      const sym = [circleInner(), quadInner(), triInner(), starInSquareInner()];
      const asym = [letterFInner(false), flagInner(0)];
      sama = rngShuffle(r, sym).slice(0, 3);
      beda = rngPick(r, asym);
      exp = "Tiga gambar simetris terhadap garis tertentu, satu gambar tidak simetris.";
    } else if (rule === 4) {
      if (r() < 0.5) {
        const quads = [
          quadInner(),
          `<g transform="rotate(45 50 50)">${quadInner()}</g>`,
          `<rect x="24" y="32" width="52" height="36" fill="none" stroke="${C}" stroke-width="3"/>`,
        ];
        sama = rngShuffle(r, quads);
        beda = triInner();
        exp = "Tiga gambar memiliki empat sisi (segiempat), satu gambar tiga sisi (segitiga).";
      } else {
        const tris = [
          triInner(),
          `<g transform="rotate(90 50 50)">${triInner()}</g>`,
          `<g transform="rotate(180 50 50)">${triInner()}</g>`,
        ];
        sama = rngShuffle(r, tris);
        beda = quadInner();
        exp = "Tiga gambar memiliki tiga sisi (segitiga), satu gambar empat sisi (segiempat).";
      }
    } else {
      const d1 = rngInt(r, 0, 7) * 45;
      let d2 = rngInt(r, 0, 7) * 45;
      while (d2 === d1) d2 = rngInt(r, 0, 7) * 45;
      // panah searah tapi ukuran berbeda agar ketiga opsi tidak identik
      const scales = [1, 0.82, 0.66];
      sama = scales.map(
        (s) => `<g transform="translate(50 50) scale(${s}) translate(-50 -50)">${arrowInner(d1)}</g>`
      );
      beda = arrowInner(d2);
      exp = `Tiga panah menunjuk arah yang sama (${d1}°), satu panah menunjuk arah berbeda (${d2}°).`;
    }
    const correct = single(beda);
    const opts = rngShuffle(r, [correct, ...sama.map((s) => single(s))]);
    if (new Set(opts).size !== 4) {
      return F4.make(mulberry32(rngInt(r, 1, 999999)));
    }
    return {
      text: "Manakah gambar yang TIDAK sekelompok dengan gambar yang lain?",
      options: opts,
      correct,
      explanation: `${exp} Jadi gambar yang berbeda itulah yang tidak sekelompok.`,
    };
  },
};

// ---------- F5: titik berpindah pada grid ----------

const GRID_ORDER: number[][] = [
  [0, 2, 8, 6], // sudut searah jarum jam
  [0, 1, 2, 5, 4, 3, 6, 7, 8], // zigzag baris
  [0, 3, 6, 1, 4, 7, 2, 5, 8], // kolom
  [0, 1, 2, 5, 8, 7, 6, 3], // keliling
];

function gridInner(cell: number): string {
  const cx = 26.6 + (cell % 3) * 23.35;
  const cy = 26.6 + Math.floor(cell / 3) * 23.35;
  return (
    `<rect x="15" y="15" width="70" height="70" fill="none" stroke="${C}" stroke-width="3"/>` +
    `<line x1="38.3" y1="15" x2="38.3" y2="85" stroke="${C}" stroke-width="1.5"/>` +
    `<line x1="61.6" y1="15" x2="61.6" y2="85" stroke="${C}" stroke-width="1.5"/>` +
    `<line x1="15" y1="38.3" x2="85" y2="38.3" stroke="${C}" stroke-width="1.5"/>` +
    `<line x1="15" y1="61.6" x2="85" y2="61.6" stroke="${C}" stroke-width="1.5"/>` +
    `<circle cx="${cx}" cy="${cy}" r="7" fill="${C}"/>`
  );
}

const F5: Tpl = {
  count: 52,
  bab: "tiu-figural-seri",
  make: (r) => {
    const ruleIdx = rngInt(r, 0, 3);
    const order = GRID_ORDER[ruleIdx];
    const dir = r() < 0.5 ? 1 : -1;
    const start = rngInt(r, 0, order.length - 4);
    const cellAt = (i: number) => order[(((start + i * dir) % order.length) + order.length) % order.length];
    const frames = [0, 1, 2, 3].map((i) => gridInner(cellAt(i)));
    const ansCell = cellAt(4);
    const correct = single(gridInner(ansCell));
    const used = new Set<number>([ansCell]);
    const wrong: string[] = [];
    while (wrong.length < 3) {
      const c = rngInt(r, 0, 8);
      if (!used.has(c)) {
        used.add(c);
        wrong.push(single(gridInner(c)));
      }
    }
    const nama =
      ruleIdx === 0 ? "menyusuri sudut-sudut kotak secara melingkar" :
      ruleIdx === 1 ? "bergerak zigzag dari kiri ke kanan lalu kembali" :
      ruleIdx === 2 ? "bergerak turun per kolom dari kiri ke kanan" : "menyusuri tepi kotak secara melingkar";
    return {
      text: POLA_TXT,
      figure: series(frames),
      options: rngShuffle(r, [correct, ...wrong]),
      correct,
      explanation: `Titik berpindah dengan pola ${nama}. Dari posisi terakhir, titik berpindah satu langkah lagi sesuai pola.`,
    };
  },
};

// ---------- F6: analogi gambar ----------

const F6: Tpl = {
  count: 125,
  bab: "tiu-figural-analogi",
  make: (r) => {
    const rule = rngInt(r, 0, 5);
    const innerB = (x: string) => x;
    let A = "", B = "", Cs = "", Ds = "", exp = "";
    let extraA = "", extraB = "";
    if (rule === 0 || rule === 1) {
      const deg = rule === 0 ? 90 : 180;
      // tanpa diagInner: diagonalnya simetris terhadap rotasi 180° sehingga
      // pengecoh rotasi bisa tampak identik dengan jawaban
      const shapes = [
        letterFInner(false),
        halfSquareInner("top"),
        flagInner(0),
        arrowInner(0),
      ];
      const i = rngInt(r, 0, 3);
      let j = rngInt(r, 0, 3);
      while (j === i) j = rngInt(r, 0, 3);
      A = shapes[i];
      B = `<g transform="rotate(${deg} 50 50)">${innerB(shapes[i])}</g>`;
      Cs = shapes[j];
      Ds = `<g transform="rotate(${deg} 50 50)">${innerB(shapes[j])}</g>`;
      exp = `Hubungan gambar pertama dan kedua: diputar ${deg}° searah jarum jam. Gambar ketiga juga diputar ${deg}°.`;
    } else if (rule === 2) {
      const shapes = [
        letterFInner(false),
        halfSquareInner("left"),
        flagInner(0),
        arrowInner(45),
      ];
      const i = rngInt(r, 0, 3);
      let j = rngInt(r, 0, 3);
      while (j === i) j = rngInt(r, 0, 3);
      A = shapes[i];
      B = `<g transform="translate(100,0) scale(-1,1)">${innerB(shapes[i])}</g>`;
      Cs = shapes[j];
      Ds = `<g transform="translate(100,0) scale(-1,1)">${innerB(shapes[j])}</g>`;
      exp = "Hubungan gambar pertama dan kedua: pencerminan kiri-kanan. Gambar ketiga juga dicerminkan kiri-kanan.";
    } else if (rule === 3) {
      const shapes = [quadInner(), triInner(), circleInner(), triInSquareInner(), starInSquareInner()];
      const i = rngInt(r, 0, 4);
      let j = rngInt(r, 0, 4);
      while (j === i) j = rngInt(r, 0, 4);
      A = shapes[i];
      B = shapes[i] + `<circle cx="50" cy="50" r="8" fill="${C}"/>`;
      Cs = shapes[j];
      Ds = shapes[j] + `<circle cx="50" cy="50" r="8" fill="${C}"/>`;
      exp = "Hubungan gambar pertama dan kedua: ditambah satu titik hitam di tengah. Gambar ketiga juga ditambah titik hitam di tengah.";
    } else if (rule === 4) {
      const starts = [3, 4, 5];
      const i = rngInt(r, 0, 2);
      let j = rngInt(r, 0, 2);
      while (j === i) j = rngInt(r, 0, 2);
      A = nestedInner(starts[i]);
      B = nestedInner(starts[i] - 1);
      Cs = nestedInner(starts[j]);
      Ds = nestedInner(starts[j] - 1);
      const usedDepths = new Set([starts[j], starts[j] - 1]);
      const extras = [5, 4, 3, 2, 1].filter((d) => !usedDepths.has(d));
      extraA = nestedInner(extras[0]);
      extraB = nestedInner(extras[1]);
      exp = "Hubungan gambar pertama dan kedua: satu kotak terluar dihilangkan. Gambar ketiga juga dihilangkan satu kotak terluarnya.";
    }
    // rule 5: kotak + titik pada sudut
    const posisi = ["TL", "TR", "BR", "BL"] as const;
    const i5 = rule === 5 ? rngInt(r, 0, 3) : 0;
    let j5 = rule === 5 ? rngInt(r, 0, 3) : 0;
    if (rule === 5) {
      while (j5 === i5) j5 = rngInt(r, 0, 3);
      A = `<rect x="18" y="18" width="64" height="64" fill="none" stroke="${C}" stroke-width="3"/>`;
      B = cornerDotInner(posisi[i5]);
      Cs = A;
      Ds = cornerDotInner(posisi[j5]);
      exp = "Hubungan gambar pertama dan kedua: kotak ditambah satu titik pada sudut. Gambar ketiga juga ditambah titik pada sudutnya.";
    }
    const correct = single(Ds);
    const dotC = `<circle cx="50" cy="50" r="8" fill="${C}"/>`;
    const dotOff = `<circle cx="34" cy="34" r="8" fill="${C}"/>`;
    // pengecoh keempat: dipilih agar tidak ada yang tampak identik dengan jawaban
    let cand4: string;
    if (rule <= 2) {
      cand4 = `<g transform="rotate(${rule === 0 ? 180 : 90} 50 50)">${Ds}</g>`;
    } else if (rule === 3) {
      cand4 = `${Cs}${dotOff}`;
    } else if (rule === 4) {
      cand4 = extraB;
    } else {
      const order = ["TL", "TR", "BR", "BL"];
      const ij = order.indexOf(posisi[j5]);
      const ii = order.indexOf(posisi[i5]);
      const angle = (ij + 1) % 4 !== ii ? 90 : (ij + 2) % 4 !== ii ? 180 : 270;
      cand4 = `<g transform="rotate(${angle} 50 50)">${Ds}</g>`;
    }
    const cand3 = rule === 4 ? extraA : rule === 3 ? `${A}${dotOff}` : `${A}${dotC}`;
    const wrongs = new Set<string>();
    const cands = [single(Cs), single(B), single(cand3), single(cand4)];
    for (const c of rngShuffle(r, cands)) {
      if (wrongs.size < 3 && c !== correct && !wrongs.has(c)) wrongs.add(c);
    }
    const opts = rngShuffle(r, [correct, ...Array.from(wrongs).slice(0, 3)]);
    return {
      text: "Perhatikan hubungan dua gambar berikut. Gambar ketiga berhubungan dengan gambar keempat sebagaimana gambar pertama berhubungan dengan gambar kedua. Gambar yang tepat untuk mengisi tanda tanya adalah ...",
      figure: analogRowFig(A, B, Cs),
      options: opts,
      correct,
      explanation: exp,
    };
  },
};

interface Tpl {
  count: number;
  bab: string;
  make: (r: Rnd) => Raw;
}

const TEMPLATES: Tpl[] = [F1, F2, F3, F4, F5, F6];

export function buildFigural(): Question[] {
  const out: Question[] = [];
  let idx = 0;
  for (const tpl of TEMPLATES) {
    for (let i = 0; i < tpl.count; i++) {
      const id = BASE + idx;
      const r = mulberry32(707070 + idx * 6173);
      out.push({ ...toQ(id, tpl.make(r)), bab: tpl.bab });
      idx++;
    }
  }
  return out;
}
