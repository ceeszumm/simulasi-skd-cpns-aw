// Materi & kisi-kisi SKD CPNS — dikumpulkan dari modul per bagian.
// Urutan bagian: dari tipe soal yang paling teknis ke paling hafalan,
// diakhiri strategi. Di dalam tiap bagian, topik diurut mudah → tersulit.

import { TIU_VERBAL } from "./verbal";
import { TIU_NUMERIK_1 } from "./numerik";
import { TIU_NUMERIK_2 } from "./numerik2";
import { TIU_FIGURAL } from "./figural";
import { TBM_MATERI } from "./tbm";
import { TWK_MATERI } from "./twk";
import { STRATEGI_MATERI } from "./strategi";
import type { Bagian, Tingkat, Topik } from "./types";

export type { Bagian, CaraCepat, Contoh, Tingkat, Topik } from "./types";

export const MATERI_BAGIAN: Bagian[] = [
  TIU_VERBAL,
  TIU_NUMERIK_1,
  TIU_NUMERIK_2,
  TIU_FIGURAL,
  TBM_MATERI,
  TWK_MATERI,
  STRATEGI_MATERI,
];

export const TINGKAT_META: Record<
  Tingkat,
  { label: string; className: string }
> = {
  Mudah: { label: "Mudah", className: "bg-green-100 text-green-700" },
  Sedang: { label: "Sedang", className: "bg-sky-100 text-sky-700" },
  Sulit: { label: "Sulit", className: "bg-amber-100 text-amber-700" },
  "Sulit Sekali": { label: "Sulit Sekali", className: "bg-red-100 text-red-700" },
};

export const TOTAL_TOPIK = MATERI_BAGIAN.reduce(
  (a, b) => a + b.topik.length,
  0
);

export const TOTAL_CONTOH = MATERI_BAGIAN.reduce(
  (a, b) => a + b.topik.reduce((c, t) => c + (t.contoh?.length ?? 0), 0),
  0
);

export function topikOf(bagianId: string, topikId: string): Topik | undefined {
  return MATERI_BAGIAN.find((b) => b.id === bagianId)?.topik.find(
    (t) => t.id === topikId
  );
}
