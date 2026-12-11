import {
  QUESTIONS,
  QUESTION_INDEX,
  SIMULASI_DURATION_SEC,
  type Kelompok,
  type Question,
  type SubKategori,
} from "./questions";
import { babLabelOf, BAB_POOLS } from "./babs";

export type Mode = "simulasi" | "latihan";

export interface SessionQuestion {
  qid: number;
  optionOrder: number[]; // urutan index opsi setelah diacak
}

export interface QuizSession {
  name: string;
  mode: Mode;
  startedAt: number; // epoch ms
  durationSec: number;
  /** ID bab bila sesi berasal dari "Latihan per Bab". */
  bab?: string;
  questions: SessionQuestion[];
  answers: Record<number, number>; // qid -> index opsi (yang sudah diacak)
  flags: number[]; // daftar qid yang ditandai ragu-ragu
}

export interface SubStat {
  key: SubKategori;
  label: string;
  kelompok: Kelompok;
  correct: number;
  total: number;
  pct: number;
  color: string;
}

export interface KelompokStat {
  key: Kelompok;
  label: string;
  correct: number;
  total: number;
  pct: number;
}

export interface QuizResult {
  name: string;
  mode: Mode;
  correct: number;
  total: number;
  pct: number;
  predicate: string;
  predicateColor: string;
  timeUsedSec: number;
  autosubmitted: boolean;
  /** Label bab bila sesi berasal dari latihan per bab. */
  babLabel: string | null;
  subs: SubStat[];
  kelompok: KelompokStat[];
  suggestions: { sub: SubKategori; label: string; pct: number; tip: string }[];
}

export interface AttemptHistory {
  id: string;
  name: string;
  mode: Mode;
  dateISO: string;
  correct: number;
  total: number;
  pct: number;
  timeUsedSec: number;
  /** ID bab bila sesi berasal dari latihan per bab. */
  bab?: string;
  subs: { key: SubKategori; correct: number; total: number }[];
}

// ---------- utilitas ----------

export function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const SUB_META: Record<SubKategori, { label: string; kelompok: Kelompok; color: string }> = {
  Verbal: { label: "TIU · Verbal", kelompok: "TIU", color: "#2563eb" },
  Numerik: { label: "TIU · Numerik", kelompok: "TIU", color: "#0d9488" },
  Figural: { label: "TIU · Figural", kelompok: "TIU", color: "#7c3aed" },
  TWK: { label: "Wawasan Kebangsaan", kelompok: "TWK", color: "#d97706" },
  TKP: { label: "Karakter Pribadi", kelompok: "TKP", color: "#059669" },
  TBM: { label: "Bakat Skolastik", kelompok: "TBM", color: "#e11d48" },
};

const KELOMPOK_LABEL: Record<Kelompok, string> = {
  TIU: "Tes Inteligensi Umum",
  TWK: "Tes Wawasan Kebangsaan",
  TKP: "Tes Karakter Pribadi",
  TBM: "Tes Bakat Skolastik",
};

const TIPS: Record<SubKategori, string> = {
  Verbal:
    "Perbanyak kosakata baku lewat KBBI, catat sinonim-antonim baru setiap hari, dan latih analogi dengan mengenali pola hubungan kata (sebab-akibat, alat-fungsi, benda-tempat).",
  Numerik:
    "Hafalkan rumus dasar (persentase, kecepatan, diskon berantai, usia) dan latih deret angka dengan mencari pola selisih, perkalian, atau Fibonacci. Kerjakan soal sambil mencatat langkah perhitungan.",
  Figural:
    "Latih mengenali pola rotasi, pencerminan, penambahan/pengurangan elemen, dan perpindahan posisi. Perhatikan satu elemen kunci (mis. arah panah) lalu bandingkan antargambar.",
  TWK:
    "Pelajari ulang Pembukaan & pasal-pasal penting UUD 1945 (Pancasila, Pasal 33), sejarah BPUPKI-PKKI, Sumpah Pemuda, dan peristiwa pasca-proklamasi. Buat ringkasan tanggal-tanggal penting.",
  TKP:
    "TKP menilai karakter: jawab dengan sikap yang proaktif, solutif, etis, dan mengutamakan kepentingan layanan serta kerja sama. Bayangkan diri Anda ASN sungguhan saat menjawab.",
  TBM:
    "Latih menemukan ide pokok paragraf (biasanya di kalimat awal/akhir), ciri kalimat efektif, silogisme, dan penalaran urutan. Bacalah paragraf dua kali sebelum melihat pilihan.",
};

// Struktur simulasi mengikuti SKD CPNS 2026: TIU 35 + TWK 30 + TKP 45 = 110 soal.
export function buildSession(name: string, mode: Mode): QuizSession {
  const rot = loadRotasi();
  const plan: [SubKategori, number][] = [
    ["Verbal", 12],
    ["Numerik", 12],
    ["Figural", 11],
    ["TWK", 30],
    ["TKP", 45],
  ];
  const picked: Question[] = [];
  for (const [sub, n] of plan) {
    picked.push(...pickRotated(POOLS[sub], n, rot));
  }
  // Susun urutan soal per kelompok seperti SKD asli: TIU -> TWK -> TKP
  const qs: Question[] = [
    ...shuffleArray(picked.filter((q) => q.kelompok === "TIU")),
    ...shuffleArray(picked.filter((q) => q.kelompok === "TWK")),
    ...shuffleArray(picked.filter((q) => q.kelompok === "TKP")),
  ];
  saveRotasi(rot);
  return {
    name: name.trim(),
    mode,
    startedAt: Date.now(),
    durationSec: mode === "simulasi" ? SIMULASI_DURATION_SEC : 0,
    questions: qs.map((q) => ({ qid: q.id, optionOrder: shuffleArray([0, 1, 2, 3]) })),
    answers: {},
    flags: [],
  };
}

/** Sesi latihan fokus satu bab: 10 soal acak dari pool bab, tanpa timer. */
export function buildBabSession(name: string, babId: string): QuizSession {
  const pool = BAB_POOLS[babId];
  if (!pool || pool.length === 0) throw new Error(`Bab ${babId} tidak memiliki soal`);
  const rot = loadRotasi();
  const picked = pickRotated(pool, Math.min(10, pool.length), rot);
  saveRotasi(rot);
  return {
    name: name.trim(),
    mode: "latihan",
    startedAt: Date.now(),
    durationSec: 0,
    bab: babId,
    questions: picked.map((q) => ({ qid: q.id, optionOrder: shuffleArray([0, 1, 2, 3]) })),
    answers: {},
    flags: [],
  };
}

export function getQuestion(qid: number): Question {
  const q = QUESTION_INDEX.get(qid);
  if (!q) throw new Error(`Soal ${qid} tidak ditemukan`);
  return q;
}

export function correctOptionIndex(sq: SessionQuestion): number {
  const q = getQuestion(sq.qid);
  return sq.optionOrder.indexOf(q.answer);
}

export function predicateOf(pct: number): { label: string; color: string } {
  if (pct >= 90) return { label: "Sangat Baik", color: "#16a34a" };
  if (pct >= 75) return { label: "Baik", color: "#0d9488" };
  if (pct >= 60) return { label: "Cukup", color: "#d97706" };
  return { label: "Perlu Latihan", color: "#dc2626" };
}

export function computeResult(
  session: QuizSession,
  opts: { timeUsedSec: number; autosubmitted?: boolean }
): QuizResult {
  const subKeys: SubKategori[] = ["Verbal", "Numerik", "Figural", "TWK", "TKP", "TBM"];
  const subs: SubStat[] = subKeys
    .map((key) => {
      const items = session.questions.filter((sq) => getQuestion(sq.qid).sub === key);
      const correct = items.filter((sq) => {
        const chosen = session.answers[sq.qid];
        return chosen !== undefined && chosen === correctOptionIndex(sq);
      }).length;
      return {
        key,
        label: SUB_META[key].label,
        kelompok: SUB_META[key].kelompok,
        correct,
        total: items.length,
        pct: items.length ? Math.round((correct / items.length) * 100) : 0,
        color: SUB_META[key].color,
      };
    })
    .filter((s) => s.total > 0);

  const kelompokKeys: Kelompok[] = ["TIU", "TWK", "TKP", "TBM"];
  const kelompok: KelompokStat[] = kelompokKeys
    .map((key) => {
      const rel = subs.filter((s) => s.kelompok === key);
      const correct = rel.reduce((a, s) => a + s.correct, 0);
      const total = rel.reduce((a, s) => a + s.total, 0);
      return {
        key,
        label: KELOMPOK_LABEL[key],
        correct,
        total,
        pct: total ? Math.round((correct / total) * 100) : 0,
      };
    })
    .filter((k) => k.total > 0);

  const correct = subs.reduce((a, s) => a + s.correct, 0);
  const total = subs.reduce((a, s) => a + s.total, 0);
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const pred = predicateOf(pct);

  const sorted = [...subs].sort((a, b) => a.pct - b.pct);
  const weak = sorted.filter((s) => s.pct < 75);
  const suggestions = weak.length
    ? weak.map((s) => ({ sub: s.key, label: s.label, pct: s.pct, tip: TIPS[s.key] }))
    : [
        {
          sub: sorted[0].key,
          label: sorted[0].label,
          pct: sorted[0].pct,
          tip: `Hasilmu sudah sangat merata. Terus pertahankan dengan latihan rutin; fokuskan sedikit lagi ke ${sorted[0].label} yang masih jadi skor terendahmu.`,
        },
      ];

  return {
    name: session.name,
    mode: session.mode,
    correct,
    total,
    pct,
    predicate: pred.label,
    predicateColor: pred.color,
    timeUsedSec: opts.timeUsedSec,
    autosubmitted: !!opts.autosubmitted,
    babLabel: babLabelOf(session.bab),
    subs,
    kelompok,
    suggestions,
  };
}

export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function formatDurasi(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = Math.floor(totalSec % 60);
  if (m === 0) return `${s} detik`;
  return s > 0 ? `${m} menit ${s} detik` : `${m} menit`;
}

// ---------- rotasi soal (bank besar, anti soal berulang) ----------

const ROTATION_KEY = "skd_cpns_rotasi_v1";

interface Rotasi {
  /** id soal -> tick sesi saat terakhir dipakai */
  seen: Record<string, number>;
  tick: number;
}

function loadRotasi(): Rotasi {
  if (typeof window === "undefined") return { seen: {}, tick: 0 };
  try {
    const raw = window.localStorage.getItem(ROTATION_KEY);
    if (!raw) return { seen: {}, tick: 0 };
    const r = JSON.parse(raw) as Rotasi;
    if (!r || typeof r !== "object" || !r.seen || typeof r.seen !== "object") {
      return { seen: {}, tick: 0 };
    }
    return { seen: r.seen, tick: typeof r.tick === "number" ? r.tick : 0 };
  } catch {
    return { seen: {}, tick: 0 };
  }
}

function saveRotasi(rot: Rotasi): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ROTATION_KEY, JSON.stringify(rot));
  } catch {
    // penyimpanan penuh — abaikan
  }
}

const POOLS: Record<SubKategori, Question[]> = {
  Verbal: QUESTIONS.filter((q) => q.sub === "Verbal"),
  Numerik: QUESTIONS.filter((q) => q.sub === "Numerik"),
  Figural: QUESTIONS.filter((q) => q.sub === "Figural"),
  TWK: QUESTIONS.filter((q) => q.sub === "TWK"),
  TKP: QUESTIONS.filter((q) => q.sub === "TKP"),
  TBM: QUESTIONS.filter((q) => q.sub === "TBM"),
};

/**
 * Ambil `count` soal dari pool dengan prinsip rotasi:
 * 1. Utamakan soal yang BELUM PERNAH muncul.
 * 2. Jika kurang, ambil yang paling lama tidak muncul (least-recently-seen).
 * 3. Soal dengan isi sama (dedupeKey sama) tidak boleh dobel dalam satu sesi.
 * Setiap soal terpilih ditandai agar tidak muncul lagi di sesi berikutnya
 * sampai seluruh bank per putaran habis.
 */
function pickRotated(pool: Question[], count: number, rot: Rotasi): Question[] {
  const chosen: Question[] = [];
  const usedKeys = new Set<string>();
  const tryAdd = (q: Question): boolean => {
    const key = q.dedupeKey ?? `ID:${q.id}`;
    if (usedKeys.has(key)) return false;
    usedKeys.add(key);
    chosen.push(q);
    return true;
  };

  // 1) soal yang belum pernah keluar, urutan acak
  const unseen = shuffleArray(pool.filter((q) => rot.seen[q.id] === undefined));
  for (const q of unseen) {
    if (chosen.length >= count) break;
    tryAdd(q);
  }

  // 2) bank hampir habis: pakai yang paling lama tidak muncul
  if (chosen.length < count) {
    const seenQs = pool
      .filter((q) => rot.seen[q.id] !== undefined)
      .sort((a, b) => rot.seen[a.id] - rot.seen[b.id]);
    for (const q of seenQs) {
      if (chosen.length >= count) break;
      tryAdd(q);
    }
  }

  // 3) darurat: abaikan dedupe agar jumlah soal tetap terpenuhi
  if (chosen.length < count) {
    for (const q of shuffleArray(pool)) {
      if (chosen.length >= count) break;
      if (!chosen.includes(q)) chosen.push(q);
    }
  }

  const tick = rot.tick + 1;
  for (const q of chosen) rot.seen[q.id] = tick;
  rot.tick = tick;

  // jaga ukuran riwayat rotasi
  const ids = Object.keys(rot.seen);
  if (ids.length > 30000) {
    ids.sort((a, b) => rot.seen[a] - rot.seen[b]);
    for (const id of ids.slice(0, 10000)) delete rot.seen[id];
  }
  return chosen;
}

// ---------- penyimpanan lokal (localStorage) ----------

const SESSION_KEY = "skd_cpns_session_v2";
const HISTORY_KEY = "skd_cpns_history_v1";

export function saveSession(s: QuizSession | null): void {
  if (typeof window === "undefined") return;
  if (!s) {
    window.localStorage.removeItem(SESSION_KEY);
  } else {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  }
}

export function loadSession(): QuizSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as QuizSession;
    if (!s || !Array.isArray(s.questions) || s.questions.length === 0) return null;
    // semua soal sesi harus ada di bank (bila bank berubah, sesi diabaikan)
    if (!s.questions.every((sq) => QUESTION_INDEX.has(sq.qid))) return null;
    return s;
  } catch {
    return null;
  }
}

export function loadHistory(): AttemptHistory[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as AttemptHistory[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function addHistory(a: AttemptHistory): void {
  if (typeof window === "undefined") return;
  const list = loadHistory();
  list.unshift(a);
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 30)));
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(HISTORY_KEY);
}

// ---------- ekspor & impor data (untuk pindah perangkat atau pasang lokal) ----------

export interface EksporData {
  app: "skd-cpns";
  versi: 1;
  diekspor: string; // ISO timestamp
  riwayat: AttemptHistory[];
  /** Data rotasi soal (anti soal berulang) agar urutan soal tetap nyambung. */
  rotasi: { seen: Record<string, number>; tick: number } | null;
}

export function exportData(): string {
  let rotasi: EksporData["rotasi"] = null;
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(ROTATION_KEY);
      if (raw) {
        const r = JSON.parse(raw) as EksporData["rotasi"];
        if (r && r.seen && typeof r.seen === "object") {
          rotasi = { seen: r.seen, tick: typeof r.tick === "number" ? r.tick : 0 };
        }
      }
    } catch {
      // rotasi rusak — ekspor tanpa rotasi saja
    }
  }
  const data: EksporData = {
    app: "skd-cpns",
    versi: 1,
    diekspor: new Date().toISOString(),
    riwayat: loadHistory(),
    rotasi,
  };
  return JSON.stringify(data);
}

export function importData(json: string): { ok: boolean; pesan: string } {
  if (typeof window === "undefined") return { ok: false, pesan: "Tidak tersedia." };
  let d: unknown;
  try {
    d = JSON.parse(json);
  } catch {
    return { ok: false, pesan: "File bukan JSON yang sah." };
  }
  const data = d as Partial<EksporData> | null;
  if (!data || data.app !== "skd-cpns" || !Array.isArray(data.riwayat)) {
    return {
      ok: false,
      pesan: "Struktur tidak dikenali — ini bukan file ekspor dari aplikasi ini.",
    };
  }
  const riwayat = data.riwayat.filter(
    (a): a is AttemptHistory =>
      !!a &&
      typeof a === "object" &&
      typeof a.id === "string" &&
      typeof a.pct === "number" &&
      typeof a.correct === "number" &&
      Array.isArray(a.subs)
  );
  if (data.rotasi && typeof data.rotasi === "object" && data.rotasi.seen) {
    const rot: Rotasi = {
      seen: data.rotasi.seen,
      tick: typeof data.rotasi.tick === "number" ? data.rotasi.tick : 0,
    };
    saveRotasi(rot);
  }
  // Gabungkan dengan riwayat yang sudah ada, buang duplikat berdasarkan id
  const gabung = [...riwayat, ...loadHistory()];
  const seenId = new Set<string>();
  const unik = gabung.filter((a) =>
    seenId.has(a.id) ? false : (seenId.add(a.id), true)
  );
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(unik.slice(0, 30)));
  return {
    ok: true,
    pesan: `${riwayat.length} riwayat diimpor & digabung tanpa duplikat${
      data.rotasi ? " (data rotasi soal ikut dipulihkan)" : ""
    }.`,
  };
}
