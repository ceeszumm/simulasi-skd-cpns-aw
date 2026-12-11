"use client";

import { useRef, useState, type ChangeEvent } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  ClipboardList,
  Clock,
  Download,
  GraduationCap,
  History,
  ListChecks,
  Play,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { TOTAL_QUESTIONS, SIMULASI_DURATION_SEC, BANK_STATS } from "@/lib/questions";
import { babLabelOf } from "@/lib/babs";
import { exportData, formatDurasi, importData, type AttemptHistory, type Mode } from "@/lib/quiz";

const fmt = new Intl.NumberFormat("id-ID").format(TOTAL_QUESTIONS);

interface HomeViewProps {
  history: AttemptHistory[];
  onStart: (name: string, mode: Mode) => void;
  onClearHistory: () => void;
  onOpenMateri: () => void;
  onOpenBabMenu: (name: string) => void;
  /** Dipanggil setelah impor agar daftar riwayat di halaman utama menyegarkan. */
  onReloadHistory: () => void;
}

function tanggalID(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function HomeView({
  history,
  onStart,
  onClearHistory,
  onOpenMateri,
  onOpenBabMenu,
  onReloadHistory,
}: HomeViewProps) {
  const [name, setName] = useState("");
  const [mode, setMode] = useState<Mode>("simulasi");
  const [pesanData, setPesanData] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const canStart = name.trim().length >= 2;

  const handleExport = () => {
    const blob = new Blob([exportData()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `skd-cpns-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setPesanData("Data berhasil diunduh. Simpan file JSON-nya untuk dipindah ke perangkat lain.");
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    void f.text().then((txt) => {
      const res = importData(txt);
      if (res.ok) {
        onReloadHistory();
      }
      setPesanData(res.pesan);
    });
    e.target.value = "";
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:py-10">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-sky-500 p-6 text-white shadow-lg sm:p-10">
        <Badge className="border-0 bg-white/20 text-white backdrop-blur">
          Seleksi Kompetensi Dasar
        </Badge>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Simulasi Tes CPNS
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-50 sm:text-base">
          Latihan soal SKD lengkap dengan kunci jawaban, pembahasan, dan analisis
          skor per kategori. Pilih mode ujian dengan timer atau mode latihan santai
          — hasilnya lengkap untuk mendukung belajarmu.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge variant="outline" className="border-white/40 text-white">
            TIU · 35 Soal
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white">
            TWK · 30 Soal
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white">
            TKP · 45 Soal
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white">
            Bank {fmt} Soal
          </Badge>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-blue-100">
          Verbal {BANK_STATS.Verbal} · Numerik {BANK_STATS.Numerik} · Figural {BANK_STATS.Figural} · TWK {BANK_STATS.TWK} · TKP {BANK_STATS.TKP} · TBM {BANK_STATS.TBM} soal
        </p>
      </section>

      {/* Menu belajar */}
      <section className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onOpenMateri}
          className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:bg-blue-50/50"
        >
          <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-semibold">
              Materi & Kisi-Kisi
              <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Belajar semua tipe soal dari yang paling mudah ke tersulit —
              silogisme, soal tabel, numerik, figural mengecoh — lengkap dengan
              penjelasan umum dan cara cepat.
            </p>
          </div>
        </button>
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold">Cara Belajar yang Disarankan</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Baca materi dulu, kerjakan satu sesi tes, lalu pelajari pembahasan
              soal yang salah di halaman hasil. Ulangi — bank soal berputar
              otomatis.
            </p>
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="flex items-start gap-3 p-4">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <ListChecks className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">{fmt} Soal, Diputar Otomatis</p>
              <p className="text-xs text-muted-foreground">
                Setiap sesi mengambil soal yang belum pernah kamu kerjakan —
                selesai tes lalu mulai lagi, soalnya berbeda.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="flex items-start gap-3 p-4">
            <div className="rounded-lg bg-teal-50 p-2 text-teal-600">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">
                {formatDurasi(SIMULASI_DURATION_SEC)} Timer
              </p>
              <p className="text-xs text-muted-foreground">
                Simulasi ujian nyata, atau tanpa timer di mode latihan.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="flex items-start gap-3 p-4">
            <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Analisis Lengkap</p>
              <p className="text-xs text-muted-foreground">
                Skor, kunci jawaban, pembahasan, grafik, dan saran belajar.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Form mulai */}
      <Card className="mt-6 border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <ClipboardList className="h-5 w-5 text-blue-600" />
            Mulai Tes Baru
          </CardTitle>
          <CardDescription>
            Isi namamu, pilih mode, lalu kerjakan 110 soal sesuai struktur resmi
            SKD 2026 (TIU 35 · TWK 30 · TKP 45). Soal yang sudah keluar tidak
            akan diulang di sesi berikutnya.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="nama-peserta"
              className="text-sm font-medium leading-none"
            >
              Nama Peserta
            </label>
            <Input
              id="nama-peserta"
              placeholder="Tulis nama lengkap atau panggilan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
            />
            {!canStart && (
              <p className="text-xs text-muted-foreground">
                Nama minimal 2 karakter untuk memulai.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <span className="text-sm font-medium leading-none">Mode Tes</span>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode("simulasi")}
                aria-pressed={mode === "simulasi"}
                className={`rounded-xl border p-4 text-left transition ${
                  mode === "simulasi"
                    ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                    : "border-slate-200 hover:border-blue-300 hover:bg-blue-50/40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-semibold">Simulasi Ujian</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Timer hitung mundur {formatDurasi(SIMULASI_DURATION_SEC)}. Saat
                  waktu habis, jawaban otomatis dikumpulkan.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setMode("latihan")}
                aria-pressed={mode === "latihan"}
                className={`rounded-xl border p-4 text-left transition ${
                  mode === "latihan"
                    ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                    : "border-slate-200 hover:border-blue-300 hover:bg-blue-50/40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-teal-600" />
                  <span className="text-sm font-semibold">Mode Latihan</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Tanpa timer. Kerjakan santai sambil mencatat hal-hal yang belum
                  dikuasai.
                </p>
              </button>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full text-base"
            disabled={!canStart}
            onClick={() => onStart(name, mode)}
          >
            <Play className="mr-2 h-4 w-4" />
            Mulai Tes
          </Button>

          <div className="grid gap-2 sm:grid-cols-2">
            <Button
              variant="outline"
              className="border-blue-200 text-blue-700 hover:bg-blue-50"
              disabled={!canStart}
              onClick={() => onOpenBabMenu(name)}
            >
              <ListChecks className="mr-2 h-4 w-4" />
              Latihan per Bab
            </Button>
            <Button
              variant="outline"
              className="border-amber-200 text-amber-700 hover:bg-amber-50"
              onClick={onOpenMateri}
            >
              <BookOpen className="mr-2 h-4 w-4" />
              Materi &amp; Kisi-kisi
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Riwayat */}
      <Card className="mt-6 border-slate-200 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <History className="h-5 w-5 text-blue-600" />
              Riwayat Tes
            </CardTitle>
            <CardDescription>
              Hasil tes tersimpan di perangkat ini. Pindahkan ke perangkat lain
              (atau ke versi lokal) lewat tombol Ekspor → Impor.
            </CardDescription>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {history.length > 0 && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                  onClick={handleExport}
                >
                  <Download className="mr-1 h-4 w-4" />
                  Ekspor
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                  onClick={() => fileRef.current?.click()}
                >
                  <Upload className="mr-1 h-4 w-4" />
                  Impor
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  onClick={onClearHistory}
                >
                  <Trash2 className="mr-1 h-4 w-4" />
                  Hapus
                </Button>
              </>
            )}
            {history.length === 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                onClick={() => fileRef.current?.click()}
              >
                <Upload className="mr-1 h-4 w-4" />
                Impor Riwayat
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            aria-hidden
            tabIndex={-1}
            onChange={handleImportFile}
          />
          {pesanData && (
            <p className="mb-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs leading-relaxed text-blue-800">
              {pesanData}
            </p>
          )}
          {history.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-muted-foreground">
              Belum ada riwayat. Selesaikan satu sesi tes untuk melihat hasilnya di
              sini.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {history.map((h) => (
                <li key={h.id} className="flex flex-wrap items-center gap-3 py-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                      <User className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {h.name}
                        <span className="ml-2 text-xs font-normal text-muted-foreground">
                          {tanggalID(h.dateISO)}
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {h.mode === "simulasi" ? "Simulasi Ujian" : "Mode Latihan"} ·{" "}
                        {h.correct}/{h.total} benar ·{" "}
                        {formatDurasi(h.timeUsedSec)}
                        {babLabelOf(h.bab) ? (
                          <span className="ml-1 font-medium text-blue-700">
                            · Bab: {babLabelOf(h.bab)}
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={
                      h.pct >= 75
                        ? "bg-green-100 text-green-700"
                        : h.pct >= 60
                          ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                    }
                  >
                    Skor {h.pct}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Separator className="my-8" />
      <p className="pb-4 text-center text-xs text-muted-foreground">
        Simulasi ini dibuat untuk latihan belajar mandiri. Skor dan analisisnya
        bukan hasil seleksi resmi Badan Kepegawaian Negara.
      </p>
    </div>
  );
}
