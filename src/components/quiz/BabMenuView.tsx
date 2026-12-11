"use client";

import { useState } from "react";
import { ArrowLeft, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BAB_DEFS, BAB_GROUP_META, BAB_POOLS, type BabDef } from "@/lib/babs";

const GROUP_ORDER: BabDef["kelompok"][] = ["TIU", "TKP", "TWK"];

interface BabMenuViewProps {
  name: string;
  onBack: () => void;
  onStartBab: (babId: string) => void;
}

export function BabMenuView({ name, onBack, onStartBab }: BabMenuViewProps) {
  const [terakhir, setTerakhir] = useState<string | null>(null);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-4">
        <ArrowLeft className="mr-1 h-4 w-4" />
        Kembali
      </Button>

      <div className="mb-5">
        <h1 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
          <ListChecks className="h-6 w-6 text-blue-600" />
          Latihan per Bab
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {name ? `Semangat, ${name}! ` : ""}Pilih satu bab untuk mengerjakan 10
          soal acak dari bank soal bab itu — tanpa timer, langsung diperiksa di
          akhir sesi lengkap dengan pembahasan.
        </p>
      </div>

      {GROUP_ORDER.map((kel) => {
        const meta = BAB_GROUP_META[kel];
        const babs = BAB_DEFS.filter((b) => b.kelompok === kel);
        return (
          <section key={kel} className="mb-7">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge
                className="px-3 py-1 text-sm"
                style={{ backgroundColor: meta.color }}
              >
                {meta.label}
              </Badge>
              <span className="text-xs text-muted-foreground">{meta.sub}</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {babs.map((b) => {
                const jumlah = (BAB_POOLS[b.id] ?? []).length;
                const aktif = terakhir === b.id;
                return (
                  <Card
                    key={b.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      setTerakhir(b.id);
                      onStartBab(b.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setTerakhir(b.id);
                        onStartBab(b.id);
                      }
                    }}
                    className={`cursor-pointer border-slate-200 shadow-sm transition hover:shadow-md hover:ring-1 ${
                      aktif ? "ring-1 ring-blue-400" : "hover:ring-blue-300"
                    }`}
                    style={aktif ? { borderColor: meta.color } : undefined}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold leading-snug">{b.label}</p>
                        <Badge
                          variant="secondary"
                          className="shrink-0 text-[11px]"
                          style={
                            jumlah > 0
                              ? undefined
                              : { backgroundColor: "#fee2e2", color: "#b91c1c" }
                          }
                        >
                          {jumlah > 0 ? `${jumlah} soal` : "kosong"}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {b.deskripsi}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}

      <p className="mt-2 pb-6 text-center text-xs text-muted-foreground">
        Latihan per bab memakai bank soal yang sama dengan simulasi — hasilnya
        ikut tercatat di riwayat tes dan bisa diekspor ke perangkat lain.
      </p>
    </div>
  );
}
