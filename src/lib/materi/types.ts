// Tipe data materi & kisi-kisi SKD CPNS.
// Setiap topik WAJIB memuat "penjelasan umum" (paling atas), lalu contoh,
// lalu "cara cepat" HANYA jika teknik cepatnya benar-benar ada.

export type Tingkat = "Mudah" | "Sedang" | "Sulit" | "Sulit Sekali";

export interface Contoh {
  soal: string;
  /** Tabel data (baris pertama = header) untuk soal bertabel. */
  table?: string[][];
  /** SVG untuk soal figural; satu svg per pilihan bila `optionsSvg` dipakai. */
  figure?: string;
  options?: string[];
  optionsSvg?: string[];
  /** Index pilihan benar (0–3) untuk menandai opsi di UI; opsional. */
  jawabanIdx?: number;
  jawaban: string;
  langkah: string[];
  /** Kenapa soal ini mengecoh / kesalahan yang sering terjadi. */
  jebakan?: string;
}

export interface CaraCepat {
  /** Ringkasan teknik cepatnya. */
  intro: string;
  /** Langkah/daftar trik pendukung. */
  langkah?: string[];
}

export interface Topik {
  id: string;
  judul: string;
  tingkat: Tingkat;
  /** Penjelasan umum — ditampilkan paling atas sebelum contoh & cara cepat. */
  penjelasan: string[];
  contoh?: Contoh[];
  /** Tidak semua topik punya cara cepat; biarkan undefined bila tidak ada. */
  caraCepat?: CaraCepat;
}

export interface Bagian {
  id: string;
  judul: string;
  kelompokLabel: string;
  deskripsi: string;
  topik: Topik[];
}
