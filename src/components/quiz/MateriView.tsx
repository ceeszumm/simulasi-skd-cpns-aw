"use client";

import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  Landmark,
  Lightbulb,
  MessagesSquare,
  Shapes,
  Table,
  Timer,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Figure } from "./Figure";
import { MATERI_BAGIAN, TINGKAT_META, TOTAL_CONTOH, TOTAL_TOPIK } from "@/lib/materi";
import type { Contoh } from "@/lib/materi";

const BAGIAN_ICON: Record<string, LucideIcon> = {
  verbal: MessagesSquare,
  numerik: Calculator,
  numerik2: BarChart3,
  figural: Shapes,
  tbm: Brain,
  twk: Landmark,
  strategi: Timer,
};

const LETTERS = ["A", "B", "C", "D", "E"];

function ExampleCard({ ex, nomor }: { ex: Contoh; nomor: number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
        Contoh {nomor}
      </p>
      <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed">
        {ex.soal}
      </p>

      {ex.table && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <tbody>
              {ex.table.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`border border-slate-300 px-3 py-1.5 text-center ${
                        ri === 0 ? "bg-blue-50 font-semibold" : "bg-white"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {ex.figure && (
        <Figure svg={ex.figure} className="mx-auto mt-3 w-full max-w-xl" />
      )}

      {(ex.options || ex.optionsSvg) && (
        <div
          className={`mt-3 grid gap-2 ${ex.optionsSvg ? "sm:grid-cols-2" : ""}`}
        >
          {(ex.options ?? ex.optionsSvg ?? []).map((opt, i) => {
            const isKunci = ex.jawabanIdx === i;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 rounded-xl border p-3 ${
                  isKunci
                    ? "border-green-500 bg-green-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                    isKunci
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-slate-300 text-slate-600"
                  }`}
                >
                  {LETTERS[i]}
                </span>
                {ex.optionsSvg ? (
                  <Figure svg={opt} className="w-20" />
                ) : (
                  <span className="text-sm leading-relaxed">{opt}</span>
                )}
                {isKunci && (
                  <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-green-600" />
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-3 rounded-lg border border-green-200 bg-green-50/70 p-3">
        <p className="text-xs font-bold text-green-700">Kunci: {ex.jawaban}</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
          {ex.langkah.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ol>
      </div>

      {ex.jebakan && (
        <div className="mt-3 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
          <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />
          <p className="text-sm leading-relaxed text-red-800">
            <span className="font-bold">Jebakan: </span>
            {ex.jebakan}
          </p>
        </div>
      )}
    </div>
  );
}

export function MateriView({ onBack }: { onBack: () => void }) {
  const goto = (id: string) => {
    document
      .getElementById(`materi-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:py-10">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-sky-500 p-6 text-white shadow-lg sm:p-10">
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            aria-label="Kembali ke beranda"
            className="text-white hover:bg-white/20 hover:text-white"
            onClick={onBack}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Badge className="border-0 bg-white/20 text-white backdrop-blur">
            Materi & Kisi-Kisi
          </Badge>
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Belajar Semua Tipe Soal SKD
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-50 sm:text-base">
          Materi lengkap dari tipe soal paling mudah sampai versi tersulitnya —
          silogisme, soal tabel, numerik, figural yang mengecoh, dan kisi-kisi
          TWK. Setiap topik diawali penjelasan umum, diikuti contoh soal dengan
          penyelesaian bertahap, dan ditutup cara cepat di bagian bawah (hanya
          untuk topik yang punya teknik cepat).
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge variant="outline" className="border-white/40 text-white">
            {MATERI_BAGIAN.length} Bagian
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white">
            {TOTAL_TOPIK} Topik
          </Badge>
          <Badge variant="outline" className="border-white/40 text-white">
            {TOTAL_CONTOH} Contoh Soal Terpecahkan
          </Badge>
        </div>
      </section>

      {/* Navigasi cepat */}
      <nav
        aria-label="Navigasi materi"
        className="mt-6 flex flex-wrap gap-2"
      >
        {MATERI_BAGIAN.map((b) => {
          const Icon = BAGIAN_ICON[b.id] ?? BookOpen;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => goto(b.id)}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <Icon className="h-3.5 w-3.5 text-blue-600" />
              {b.judul}
            </button>
          );
        })}
      </nav>

      {/* Bagian materi */}
      {MATERI_BAGIAN.map((b) => {
        const Icon = BAGIAN_ICON[b.id] ?? BookOpen;
        return (
          <section
            key={b.id}
            id={`materi-${b.id}`}
            className="mt-8 scroll-mt-20"
          >
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold leading-tight sm:text-xl">
                      {b.judul}
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {b.kelompokLabel} · {b.topik.length} topik
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {b.deskripsi}
                    </p>
                  </div>
                </div>

                <Accordion
                  type="multiple"
                  className="mt-4"
                  defaultValue={b.topik.slice(0, 1).map((t) => t.id)}
                >
                  {b.topik.map((t) => {
                    const ting = TINGKAT_META[t.tingkat];
                    return (
                      <AccordionItem key={t.id} value={t.id}>
                        <AccordionTrigger className="py-3.5 hover:no-underline">
                          <span className="flex flex-wrap items-center gap-2 pr-2">
                            <span className="text-sm font-semibold sm:text-[15px]">
                              {t.judul}
                            </span>
                            <Badge
                              variant="outline"
                              className={`border-0 ${ting.className}`}
                            >
                              {ting.label}
                            </Badge>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4">
                          <div>
                            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-blue-600">
                              <BookOpen className="h-3.5 w-3.5" />
                              Penjelasan Umum
                            </p>
                            <div className="mt-2 space-y-2">
                              {t.penjelasan.map((p, i) => (
                                <p
                                  key={i}
                                  className="text-sm leading-relaxed text-slate-700"
                                >
                                  {p}
                                </p>
                              ))}
                            </div>
                          </div>

                          {t.contoh && t.contoh.length > 0 && (
                            <div className="space-y-3">
                              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-blue-600">
                                <Lightbulb className="h-3.5 w-3.5" />
                                Contoh Soal
                              </p>
                              {t.contoh.map((ex, i) => (
                                <ExampleCard
                                  key={i}
                                  ex={ex}
                                  nomor={i + 1}
                                />
                              ))}
                            </div>
                          )}

                          {t.caraCepat && (
                            <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
                              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-teal-700">
                                <Zap className="h-3.5 w-3.5" />
                                Cara Cepat
                              </p>
                              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                                {t.caraCepat.intro}
                              </p>
                              {t.caraCepat.langkah &&
                                t.caraCepat.langkah.length > 0 && (
                                  <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-slate-700">
                                    {t.caraCepat.langkah.map((l, i) => (
                                      <li key={i} className="flex gap-2">
                                        <span
                                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                                          aria-hidden
                                        />
                                        <span>{l}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                            </div>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </CardContent>
            </Card>
          </section>
        );
      })}

      {/* Penutup */}
      <div className="mt-8 flex justify-center">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}
