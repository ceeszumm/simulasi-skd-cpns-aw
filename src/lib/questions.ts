// ============================================================
// Bank Soal Simulasi SKD CPNS — ribuan soal unik hasil perakitan
// bank statis (verbal, TWK) dan bank parametrik (numerik, figural, TBM).
// Setiap soal punya ID stabil, kunci jawaban, dan pembahasan.
// ============================================================

import { buildVerbal } from "./bank/verbal";
import { buildNumerik } from "./bank/numerik";
import { buildFigural } from "./bank/figural";
import { buildTwk } from "./bank/twk";
import { buildTbm } from "./bank/tbm";
import { buildPolaKalimat } from "./bank/kalimat";
import { buildTkp } from "./bank/tkp";

export type Kelompok = "TIU" | "TWK" | "TKP" | "TBM";
export type SubKategori = "Verbal" | "Numerik" | "Figural" | "TWK" | "TKP" | "TBM";

export interface Opsi {
  text?: string;
  svg?: string;
}

export interface Question {
  id: number;
  kelompok: Kelompok;
  sub: SubKategori;
  /** ID bab latihan (lihat src/lib/babs.ts). Soal tanpa tag hanya muncul di simulasi. */
  bab?: string;
  text: string;
  figure?: string;
  options: Opsi[];
  answer: number; // index pada options (sebelum diacak sesi)
  explanation: string;
  /** Kunci antidadu: soal dengan dedupeKey sama dianggap soal yang sama. */
  dedupeKey?: string;
}

function assemble(): Question[] {
  const bank = [
    ...buildVerbal(),
    ...buildPolaKalimat(),
    ...buildNumerik(),
    ...buildFigural(),
    ...buildTwk(),
    ...buildTkp(),
    ...buildTbm(),
  ];

  // Validasi & buang soal rusak, ber-ID ganda, atau berisi duplikat
  const seenId = new Set<number>();
  const seenKey = new Set<string>();
  const clean: Question[] = [];
  for (const q of bank) {
    const key = q.dedupeKey ?? `ID:${q.id}`;
    if (seenKey.has(key)) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("[bank] soal duplikat dibuang:", q.id, q.sub);
      }
      continue;
    }
    const ok =
      Number.isInteger(q.id) &&
      !seenId.has(q.id) &&
      typeof q.text === "string" &&
      q.text.length > 0 &&
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.every((o) => typeof (o.text ?? o.svg) === "string" && (o.text ?? o.svg) !== "") &&
      Number.isInteger(q.answer) &&
      q.answer >= 0 &&
      q.answer < 4 &&
      typeof q.explanation === "string" &&
      q.explanation.length > 0;
    if (!ok) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("[bank] soal tidak valid dibuang:", q.id, q.sub);
      }
      continue;
    }
    seenId.add(q.id);
    seenKey.add(key);
    clean.push(q);
  }
  return clean;
}

export const QUESTIONS: Question[] = assemble();

export const QUESTION_INDEX: Map<number, Question> = new Map(
  QUESTIONS.map((q) => [q.id, q])
);

export const TOTAL_QUESTIONS = QUESTIONS.length;

export const BANK_STATS: Record<SubKategori, number> = QUESTIONS.reduce(
  (acc, q) => {
    acc[q.sub] = (acc[q.sub] ?? 0) + 1;
    return acc;
  },
  { Verbal: 0, Numerik: 0, Figural: 0, TWK: 0, TKP: 0, TBM: 0 } as Record<SubKategori, number>
);

// Struktur resmi SKD CPNS 2026: TWK 30 + TIU 35 + TKP 45 = 110 soal, 100 menit.
export const SIMULASI_DURATION_SEC = 60 * 100;
