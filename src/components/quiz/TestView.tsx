"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid3x3,
  Send,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Figure } from "./Figure";
import {
  formatClock,
  getQuestion,
  type QuizSession,
} from "@/lib/quiz";

interface TestViewProps {
  session: QuizSession;
  onAnswer: (qid: number, displayIdx: number) => void;
  onToggleFlag: (qid: number) => void;
  onSubmit: (autosubmitted: boolean) => void;
}

const LETTERS = ["A", "B", "C", "D"];

export function TestView({ session, onAnswer, onToggleFlag, onSubmit }: TestViewProps) {
  const [current, setCurrent] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const finishGuard = useRef(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  const total = session.questions.length;
  const isSim = session.mode === "simulasi";
  const elapsedSec = (now - session.startedAt) / 1000;
  const remainingSec = isSim ? session.durationSec - elapsedSec : 0;
  const displaySec = isSim ? Math.max(0, remainingSec) : elapsedSec;
  const urgent = isSim && remainingSec <= 300;

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (isSim && remainingSec <= 0 && !finishGuard.current) {
      finishGuard.current = true;
      onSubmit(true);
    }
  }, [isSim, remainingSec, onSubmit]);

  const sq = session.questions[Math.min(current, total - 1)];
  const q = useMemo(() => getQuestion(sq.qid), [sq.qid]);
  const chosen = session.answers[sq.qid];
  const flagged = session.flags.includes(sq.qid);
  const answeredCount = Object.keys(session.answers).length;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (dialogOpen) return;
      const key = e.key.toLowerCase();
      if (key === "arrowright") {
        setCurrent((c) => Math.min(c + 1, total - 1));
      } else if (key === "arrowleft") {
        setCurrent((c) => Math.max(c - 1, 0));
      } else {
        const map: Record<string, number> = {
          a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3,
        };
        if (key in map) onAnswer(sq.qid, map[key]);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [sq.qid, total, onAnswer, dialogOpen]);

  const goto = (i: number) => {
    setCurrent(Math.max(0, Math.min(i, total - 1)));
    setNavOpen(false);
  };

  const NavGrid = (
    <div className="grid grid-cols-5 gap-1.5">
      {session.questions.map((item, i) => {
        const ans = session.answers[item.qid] !== undefined;
        const flg = session.flags.includes(item.qid);
        let cls = "border bg-white text-slate-600 hover:border-blue-400";
        if (ans && flg) cls = "bg-blue-600 text-white ring-2 ring-amber-400";
        else if (ans) cls = "bg-blue-600 text-white hover:bg-blue-700";
        else if (flg) cls = "bg-amber-400 text-amber-950 hover:bg-amber-300";
        else if (i === current) cls = "border-blue-600 text-blue-700 bg-blue-50";
        return (
          <button
            key={item.qid}
            type="button"
            onClick={() => goto(i)}
            className={`flex h-9 items-center justify-center rounded-md text-xs font-semibold transition ${cls} ${
              i === current ? "outline-2 outline-blue-700 outline-offset-1" : ""
            }`}
          >
            {i + 1}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-10 pt-4">
      {/* Bar atas: peserta + timer */}
      <div className="sticky top-0 z-30 -mx-4 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{session.name}</p>
            <Badge variant="secondary" className="mt-0.5">
              {isSim ? "Simulasi Ujian" : "Mode Latihan"}
            </Badge>
          </div>
          <div
            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-lg font-bold tabular-nums ${
              urgent
                ? "animate-pulse border-red-200 bg-red-50 text-red-600"
                : "border-slate-200 bg-slate-50 text-slate-800"
            }`}
            aria-label={isSim ? "Sisa waktu" : "Waktu berjalan"}
          >
            <Clock className="h-4 w-4" />
            {formatClock(displaySec)}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Progress value={(answeredCount / total) * 100} className="h-2" />
          <span className="shrink-0 text-xs font-medium text-muted-foreground">
            {answeredCount}/{total} terjawab
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_260px]">
        {/* Kartu soal */}
        <Card
          className="scroll-mt-36 border-slate-200 shadow-sm"
          id="kartu-soal"
        >
          <CardContent className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                Soal {current + 1}
              </span>
              <Badge variant="outline">{q.kelompok}</Badge>
              {q.kelompok !== q.sub && (
                <Badge variant="secondary">{q.sub}</Badge>
              )}
              {flagged && (
                <Badge className="bg-amber-400 text-amber-950">
                  <Flag className="mr-1 h-3 w-3" />
                  Ragu-ragu
                </Badge>
              )}
            </div>

            <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed sm:text-base">
              {q.text}
            </p>

            {q.figure && (
              <Figure svg={q.figure} className="mx-auto mt-4 w-full max-w-xl" />
            )}

            <div
              className={`mt-5 grid gap-2.5 ${q.options[0].svg ? "sm:grid-cols-2" : ""}`}
            >
              {sq.optionOrder.map((origIdx, displayIdx) => {
                const op = q.options[origIdx];
                const selected = chosen === displayIdx;
                return (
                  <button
                    key={displayIdx}
                    type="button"
                    onClick={() => onAnswer(sq.qid, displayIdx)}
                    aria-pressed={selected}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                      selected
                        ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                        : "border-slate-200 hover:border-blue-300 hover:bg-blue-50/40"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                        selected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 text-slate-600"
                      }`}
                    >
                      {LETTERS[displayIdx]}
                    </span>
                    {op.svg ? (
                      <Figure svg={op.svg} className="w-24" />
                    ) : (
                      <span className="text-sm leading-relaxed sm:text-[15px]">
                        {op.text}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Button
                variant={flagged ? "default" : "outline"}
                className={
                  flagged ? "bg-amber-400 text-amber-950 hover:bg-amber-300" : ""
                }
                onClick={() => onToggleFlag(sq.qid)}
              >
                <Flag className="mr-2 h-4 w-4" />
                {flagged ? "Tandai Ragu-ragu" : "Tandai Ragu-ragu"}
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => goto(current - 1)}
                  disabled={current === 0}
                >
                  <ChevronLeft className="mr-1 h-4 w-4" />
                  Sebelumnya
                </Button>
                <Button
                  onClick={() => goto(current + 1)}
                  disabled={current === total - 1}
                >
                  Berikutnya
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar navigasi (desktop) */}
        <aside className="hidden space-y-4 lg:block">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-4">
              <p className="mb-3 text-sm font-semibold">Navigasi Soal</p>
              {NavGrid}
              <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                <p className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-blue-600" /> Sudah dijawab
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-amber-400" /> Ragu-ragu
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-slate-300 bg-white" />{" "}
                  Belum dijawab
                </p>
              </div>
            </CardContent>
          </Card>
          <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <AlertDialogTrigger asChild>
              <Button className="w-full" size="lg">
                <Send className="mr-2 h-4 w-4" />
                Kumpulkan
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Kumpulkan jawaban sekarang?</AlertDialogTitle>
                <AlertDialogDescription>
                  Kamu sudah menjawab {answeredCount} dari {total} soal.
                  {total - answeredCount > 0
                    ? ` Masih ada ${total - answeredCount} soal yang belum dijawab dan akan dinilai salah.`
                    : " Semua soal sudah terjawab."}
                  {isSim && " Sisa waktu: " + formatClock(displaySec) + "."}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Periksa lagi</AlertDialogCancel>
                <AlertDialogAction onClick={() => onSubmit(false)}>
                  Ya, kumpulkan
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <p className="text-center text-xs text-muted-foreground">
            Tip: gunakan tombol ← → untuk pindah soal dan tombol A–D untuk memilih
            jawaban.
          </p>
        </aside>
      </div>

      {/* Navigasi mobile */}
      <div className="mt-5 lg:hidden">
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setNavOpen((v) => !v)}
          >
            <Grid3x3 className="mr-2 h-4 w-4" />
            Navigasi Soal
          </Button>
          <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <AlertDialogTrigger asChild>
              <Button className="flex-1">
                <Send className="mr-2 h-4 w-4" />
                Kumpulkan
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Kumpulkan jawaban sekarang?</AlertDialogTitle>
                <AlertDialogDescription>
                  Kamu sudah menjawab {answeredCount} dari {total} soal.
                  {total - answeredCount > 0
                    ? ` Masih ada ${total - answeredCount} soal yang belum dijawab dan akan dinilai salah.`
                    : " Semua soal sudah terjawab."}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Periksa lagi</AlertDialogCancel>
                <AlertDialogAction onClick={() => onSubmit(false)}>
                  Ya, kumpulkan
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        {navOpen && (
          <Card className="mt-3 border-slate-200 shadow-sm">
            <CardContent className="p-4">
              {NavGrid}
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                Soal berwarna kuning ditandai ragu-ragu.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
