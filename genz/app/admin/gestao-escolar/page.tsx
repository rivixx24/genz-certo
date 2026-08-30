"use client";

import { useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { proposals as initialProposals, Position } from "@/lib/data/votes";
import { voteStatusLabel, voteStatusStyle, formatDate } from "@/lib/labels";

export default function GestaoEscolarPage() {
  const [proposals, setProposals] = useState(initialProposals);
  const [justification, setJustification] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({});

  const pending = proposals.filter((p) => !p.schoolStance && (p.status === "EM_VOTACAO" || p.status === "EM_ANALISE"));
  const decided = proposals.filter((p) => p.schoolStance);

  function registerStance(id: string, position: Position) {
    setProposals((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, schoolStance: { position, justification: justification[id], date: new Date().toISOString().slice(0, 10) } }
          : p
      )
    );
    setConfirmed((c) => ({ ...c, [id]: true }));
  }

  return (
    <AdminGuard allow={["gestao"]}>
      <div className="container-genz py-10">
        <h1 className="h-display text-3xl">Painel da Gestão Escolar</h1>
        <p className="mt-2 text-muted">
          Este acesso permite acompanhar e registrar o posicionamento institucional da escola nas propostas do
          Grêmio. A gestão não altera votos de estudantes, integrantes, presenças ou prestação de contas.
        </p>

        <h2 className="mt-10 font-display text-xl font-semibold">Propostas pendentes</h2>
        <div className="mt-4 space-y-4">
          {pending.length === 0 && <p className="text-sm text-muted">Nenhuma proposta pendente de posicionamento.</p>}
          {pending.map((p) => (
            <div key={p.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-ink">Proposta {p.number} — {p.title}</p>
                <span className={`badge ${voteStatusStyle[p.status]}`}>{voteStatusLabel[p.status]}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{p.description}</p>

              {confirmed[p.id] ? (
                <p className="mt-3 text-sm font-medium text-emerald-700">Seu posicionamento foi registrado.</p>
              ) : (
                <>
                  <textarea
                    className="input-field mt-4"
                    rows={2}
                    placeholder="Justificativa da gestão (opcional)"
                    onChange={(e) => setJustification((j) => ({ ...j, [p.id]: e.target.value }))}
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={() => registerStance(p.id, "A_FAVOR")} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white">A favor</button>
                    <button onClick={() => registerStance(p.id, "CONTRA")} className="rounded-full bg-rose-600 px-4 py-2 text-sm font-medium text-white">Contra</button>
                    <button onClick={() => registerStance(p.id, "ABSTENCAO")} className="rounded-full bg-slate-500 px-4 py-2 text-sm font-medium text-white">Abster-se</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <h2 className="mt-12 font-display text-xl font-semibold">Já analisadas</h2>
        <div className="mt-4 space-y-3">
          {decided.map((p) => (
            <div key={p.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium text-ink">Proposta {p.number} — {p.title}</p>
                <p className="text-xs text-muted">{p.schoolStance?.date && formatDate(p.schoolStance.date)}</p>
              </div>
              <span className="badge bg-genz-50 text-genz-700 border border-genz-200">
                Posição: {p.schoolStance?.position === "A_FAVOR" ? "A favor" : p.schoolStance?.position === "CONTRA" ? "Contra" : "Abstenção"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AdminGuard>
  );
}
