"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  CircleAlert,
  Flag,
  Lightbulb,
  RefreshCcw,
  Timer,
  XCircle,
} from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Figure } from "./Figure";
import {
  formatDurasi,
  getQuestion,
  type QuizResult,
  type QuizSession,
} from "@/lib/quiz";

interface ResultViewProps {
  result: QuizResult;
  session: QuizSession;
  onRestart: () => void;
}

const LETTERS = ["A", "B", "C", "D"];
type FilterKey = "semua" | "salah" | "kosong" | "ragu";

export function ResultView({ result, session, onRestart }: ResultViewProps) {
  const [filter, setFilter] = useState<FilterKey>("semua");

  const items = useMemo(() => {
    return session.questions.map((sq, i) => {
      const q = getQuestion(sq.qid);
      const chosen = session.answers[sq.qid];
      const correctDisp = sq.optionOrder.indexOf(q.answer);
      const flagged = session.flags.includes(sq.qid);
      const status = chosen === undefined ? "kosong" : chosen === correctDisp ? "benar" : "salah";
      return { sq, q, chosen, correctDisp, flagged, status, no: i + 1 };
    });
  }, [session]);

  const counts = useMemo(
    () => ({
      semua: items.length,
      salah: items.filter((x) => x.status === "salah").length,
      kosong: items.filter((x) => x.status === "kosong").length,
      ragu: items.filter((x) => x.flagged).length,
    }),
    [items]
  );

  const shown = items.filter((x) => {
    if (filter === "salah") return x.status === "salah";
    if (filter === "kosong") return x.status === "kosong";
    if (filter === "ragu") return x.flagged;
    return true;
  });

  const chartData = result.subs.map((s) => ({
    name: s.label,
    pct: s.pct,
    color: s.color,
    label: `${s.correct}/${s.total}`,
  }));

  const filterLabels: Record<FilterKey, string> = {
    semua: "Semua",
    salah: "Salah",
    kosong: "Tidak Dijawab",
    ragu: "Ragu-ragu",
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:py-8">
      {/* Skor utama */}
      <section className="rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-sky-500 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-blue-100">Hasil Tes — {result.name}</p>
            <div className="mt-1 flex items-end gap-3">
              <span className="text-5xl font-bold leading-none sm:text-6xl">
                {result.pct}
              </span>
              <span className="pb-1 text-xl font-semibold text-blue-100">/ 100</span>
            </div>
            <p className="mt-2 text-sm text-blue-50">
              {result.correct} dari {result.total} soal dijawab benar ·{" "}
              {result.mode === "simulasi" ? "Simulasi Ujian" : "Mode Latihan"} ·{" "}
              waktu {formatDurasi(result.timeUsedSec)}
              {result.babLabel ? (
                <span className="font-semibold"> · Bab: {result.babLabel}</span>
              ) : null}
            </p>
          </div>
          <div className="flex flex-col items-stretch gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white shadow"
              style={{ backgroundColor: result.predicateColor }}
            >
              <Award className="h-4 w-4" />
              {result.predicate}
            </span>
            <Button
              onClick={onRestart}
              className="bg-white text-blue-700 hover:bg-blue-50"
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Ulangi Tes
            </Button>
          </div>
        </div>
        {result.autosubmitted && (
          <p className="mt-4 flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-xs text-white backdrop-blur">
            <Timer className="h-4 w-4" />
            Waktu simulasi habis — jawaban dikumpulkan otomatis.
          </p>
        )}
      </section>

      {/* Skor per kelompok */}
      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {result.kelompok.map((k) => (
          <Card key={k.key} className="border-slate-200 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="font-semibold">
                  {k.key}
                </Badge>
                <span
                  className="text-2xl font-bold tabular-nums"
                  style={{ color: k.pct >= 75 ? "#16a34a" : k.pct >= 60 ? "#d97706" : "#dc2626" }}
                >
                  {k.pct}%
                </span>
              </div>
              <p className="mt-2 text-sm font-medium">{k.label}</p>
              <p className="text-xs text-muted-foreground">
                {k.correct} benar dari {k.total} soal
              </p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{ width: `${k.pct}%` }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Grafik analisis per subkategori */}
      <Card className="mt-6 border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Analisis Skor per Kategori</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 4, right: 48, bottom: 4, left: 8 }}
              >
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(v: number) => `${v}%`}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={150}
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(148,163,184,0.12)" }}
                  formatter={(value) => [`${value}%`, "Skor"]}
                  labelFormatter={() => ""}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
                <Bar dataKey="pct" radius={[0, 8, 8, 0]} barSize={22}>
                  {chartData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
            {result.subs.map((s) => (
              <p key={s.key} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                {s.label}: {s.correct}/{s.total} ({s.pct}%)
              </p>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Saran belajar */}
      <Card className="mt-6 border-amber-200 bg-amber-50/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            Saran Belajar
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {result.suggestions.map((s) => (
            <div
              key={s.sub}
              className="rounded-xl border border-amber-200 bg-white p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold">{s.label}</span>
                <Badge
                  variant="secondary"
                  className={
                    s.pct < 50
                      ? "bg-red-100 text-red-700"
                      : s.pct < 75
                        ? "bg-amber-100 text-amber-700"
                        : "bg-green-100 text-green-700"
                  }
                >
                  {s.pct}%
                </Badge>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {s.tip}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Kunci jawaban & pembahasan */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Kunci Jawaban & Pembahasan</h2>
          <Button variant="outline" onClick={onRestart}>
            <RefreshCcw className="mr-2 h-4 w-4" />
            Ulangi Tes
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.keys(filterLabels) as FilterKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === key
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300"
              }`}
            >
              {filterLabels[key]} ({counts[key]})
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-4">
          {shown.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-muted-foreground">
              Tidak ada soal pada kategori ini.
            </p>
          )}
          {shown.map((it) => {
            const isCorrect = it.status === "benar";
            const isBlank = it.status === "kosong";
            return (
              <Card
                key={it.sq.qid}
                className={`border shadow-sm ${
                  isCorrect
                    ? "border-green-200"
                    : isBlank
                      ? "border-slate-200"
                      : "border-red-200"
                }`}
              >
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-white">
                      No. {it.no}
                    </span>
                    <Badge variant="outline">{it.q.kelompok}</Badge>
                    {it.q.kelompok !== it.q.sub && (
                      <Badge variant="secondary">{it.q.sub}</Badge>
                    )}
                    {it.flagged && (
                      <Badge className="bg-amber-400 text-amber-950">
                        <Flag className="mr-1 h-3 w-3" />
                        Ragu-ragu
                      </Badge>
                    )}
                    <span className="ml-auto">
                      {isCorrect ? (
                        <Badge className="bg-green-100 text-green-700">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Benar
                        </Badge>
                      ) : isBlank ? (
                        <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                          <CircleAlert className="mr-1 h-3 w-3" />
                          Tidak dijawab
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-700">
                          <XCircle className="mr-1 h-3 w-3" />
                          Salah
                        </Badge>
                      )}
                    </span>
                  </div>

                  <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed">
                    {it.q.text}
                  </p>
                  {it.q.figure && (
                    <Figure
                      svg={it.q.figure}
                      className="mx-auto mt-3 w-full max-w-xl"
                    />
                  )}

                  <div
                    className={`mt-4 grid gap-2 ${it.q.options[0].svg ? "sm:grid-cols-2" : ""}`}
                  >
                    {it.sq.optionOrder.map((origIdx, displayIdx) => {
                      const op = it.q.options[origIdx];
                      const isKey = displayIdx === it.correctDisp;
                      const isChosen = displayIdx === it.chosen;
                      let cls =
                        "border-slate-200 bg-white opacity-80 hover:opacity-100";
                      if (isKey)
                        cls = "border-green-500 bg-green-50 ring-1 ring-green-500";
                      else if (isChosen)
                        cls = "border-red-400 bg-red-50 ring-1 ring-red-400";
                      return (
                        <div
                          key={displayIdx}
                          className={`flex items-center gap-3 rounded-xl border p-3 ${cls}`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                              isKey
                                ? "border-green-600 bg-green-600 text-white"
                                : isChosen
                                  ? "border-red-500 bg-red-500 text-white"
                                  : "border-slate-300 text-slate-500"
                            }`}
                          >
                            {LETTERS[displayIdx]}
                          </span>
                          {op.svg ? (
                            <Figure svg={op.svg} className="w-20" />
                          ) : (
                            <span className="text-sm leading-relaxed">
                              {op.text}
                            </span>
                          )}
                          <span className="ml-auto flex shrink-0 flex-col items-end gap-0.5">
                            {isKey && (
                              <span className="text-[11px] font-bold text-green-700">
                                Kunci{isChosen ? " · Jawaban Kamu" : ""}
                              </span>
                            )}
                            {isChosen && !isKey && (
                              <span className="text-[11px] font-bold text-red-600">
                                Jawaban Kamu
                              </span>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-xl border-l-4 border-blue-500 bg-blue-50/70 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-blue-700">
                      <BookOpen className="h-3.5 w-3.5" />
                      Pembahasan
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {it.q.explanation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
