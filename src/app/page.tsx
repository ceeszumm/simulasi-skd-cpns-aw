"use client";

import { useCallback, useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";
import { HomeView } from "@/components/quiz/HomeView";
import { BabMenuView } from "@/components/quiz/BabMenuView";
import { MateriView } from "@/components/quiz/MateriView";
import { TestView } from "@/components/quiz/TestView";
import { ResultView } from "@/components/quiz/ResultView";
import {
  addHistory,
  buildBabSession,
  buildSession,
  clearHistory,
  computeResult,
  loadHistory,
  loadSession,
  saveSession,
  type AttemptHistory,
  type Mode,
  type QuizResult,
  type QuizSession,
} from "@/lib/quiz";

type Phase = "home" | "babmenu" | "materi" | "test" | "result";

interface FinishedRun {
  session: QuizSession;
  result: QuizResult;
}

function makeId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

export default function Page() {
  const [phase, setPhase] = useState<Phase>("home");
  const [session, setSession] = useState<QuizSession | null>(null);
  const [finished, setFinished] = useState<FinishedRun | null>(null);
  const [history, setHistory] = useState<AttemptHistory[]>([]);
  const [userName, setUserName] = useState("");

  // Pemulihan sesi setelah refresh (dibaca dari localStorage pada frame pertama
  // agar tidak terjadi hydration mismatch dengan render server)
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setHistory(loadHistory());
      const s = loadSession();
      if (s) {
        setSession(s);
        setPhase("test");
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleStart = (name: string, mode: Mode) => {
    const s = buildSession(name, mode);
    setSession(s);
    saveSession(s);
    setFinished(null);
    setPhase("test");
    window.scrollTo({ top: 0 });
  };

  const handleAnswer = useCallback(
    (qid: number, displayIdx: number) => {
      if (!session) return;
      const next: QuizSession = {
        ...session,
        answers: { ...session.answers, [qid]: displayIdx },
      };
      setSession(next);
      saveSession(next);
    },
    [session]
  );

  const handleToggleFlag = useCallback(
    (qid: number) => {
      if (!session) return;
      const flags = session.flags.includes(qid)
        ? session.flags.filter((f) => f !== qid)
        : [...session.flags, qid];
      const next: QuizSession = { ...session, flags };
      setSession(next);
      saveSession(next);
    },
    [session]
  );

  const handleFinish = useCallback(
    (autosubmitted: boolean) => {
      if (!session) return;
      const raw = Math.max(0, Math.round((Date.now() - session.startedAt) / 1000));
      const timeUsedSec =
        session.mode === "simulasi" ? Math.min(raw, session.durationSec) : raw;
      const r = computeResult(session, { timeUsedSec, autosubmitted });
      addHistory({
        id: makeId(),
        name: session.name,
        mode: session.mode,
        dateISO: new Date().toISOString(),
        correct: r.correct,
        total: r.total,
        pct: r.pct,
        timeUsedSec: r.timeUsedSec,
        bab: session.bab,
        subs: r.subs.map((s) => ({ key: s.key, correct: s.correct, total: s.total })),
      });
      setHistory(loadHistory());
      setFinished({ session, result: r });
      saveSession(null);
      setSession(null);
      setPhase("result");
      window.scrollTo({ top: 0 });
    },
    [session]
  );

  const handleRestart = () => {
    saveSession(null);
    setSession(null);
    setFinished(null);
    setPhase("home");
    window.scrollTo({ top: 0 });
  };

  const handleOpenMateri = () => {
    setPhase("materi");
    window.scrollTo({ top: 0 });
  };

  const handleOpenBabMenu = (name: string) => {
    setUserName(name);
    setPhase("babmenu");
    window.scrollTo({ top: 0 });
  };

  const handleStartBab = (babId: string) => {
    const s = buildBabSession(userName, babId);
    setSession(s);
    saveSession(s);
    setFinished(null);
    setPhase("test");
    window.scrollTo({ top: 0 });
  };

  const handleBackHome = () => {
    setPhase("home");
    window.scrollTo({ top: 0 });
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  const handleReloadHistory = () => {
    setHistory(loadHistory());
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-2.5 px-4 py-3">
          <div className="rounded-lg bg-blue-600 p-1.5 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">Simulasi SKD CPNS</p>
            <p className="text-[11px] leading-tight text-muted-foreground">
              TIU · TWK · TKP — Struktur SKD 2026
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {phase === "home" && (
          <HomeView
            history={history}
            onStart={handleStart}
            onClearHistory={handleClearHistory}
            onOpenMateri={handleOpenMateri}
            onOpenBabMenu={handleOpenBabMenu}
            onReloadHistory={handleReloadHistory}
          />
        )}
        {phase === "babmenu" && (
          <BabMenuView
            name={userName}
            onBack={handleBackHome}
            onStartBab={handleStartBab}
          />
        )}
        {phase === "materi" && <MateriView onBack={handleBackHome} />}
        {phase === "test" && session && (
          <TestView
            session={session}
            onAnswer={handleAnswer}
            onToggleFlag={handleToggleFlag}
            onSubmit={handleFinish}
          />
        )}
        {phase === "result" && finished && (
          <ResultView
            result={finished.result}
            session={finished.session}
            onRestart={handleRestart}
          />
        )}
      </main>

      <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-5xl px-4 py-4 text-center text-xs text-muted-foreground">
          Website latihan Tes CPNS — lengkap dengan kunci jawaban, pembahasan, dan
          analisis skor. Bukan situs resmi BKN.
        </div>
      </footer>
    </div>
  );
}
