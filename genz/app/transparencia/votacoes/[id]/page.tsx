import { notFound } from "next/navigation";
import { proposals, Position } from "@/lib/data/votes";
import { voteStatusLabel, voteStatusStyle, positionLabel, formatDate, tallyPositions } from "@/lib/labels";
import { DemoBadge } from "@/components/ui";

export function generateStaticParams() {
  return proposals.map((p) => ({ id: p.id }));
}

export default function PropostaPage({ params }: { params: { id: string } }) {
  const proposal = proposals.find((p) => p.id === params.id);
  if (!proposal) notFound();

  const tally = tallyPositions(proposal.positionings);
  const groups: { key: Position; label: string; barClass: string }[] = [
    { key: "A_FAVOR", label: "A favor", barClass: "bg-emerald-500" },
    { key: "CONTRA", label: "Contra", barClass: "bg-rose-500" },
    { key: "ABSTENCAO", label: "Abstenção", barClass: "bg-slate-400" },
  ];

  const stanceStyle: Record<Position, string> = {
    A_FAVOR: "text-emerald-700 bg-emerald-50 border-emerald-200",
    CONTRA: "text-rose-700 bg-rose-50 border-rose-200",
    ABSTENCAO: "text-slate-600 bg-slate-100 border-slate-200",
  };

  return (
    <div className="container-genz py-14 sm:py-20 max-w-3xl">
      <p className="eyebrow">Proposta {proposal.number}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="h-display text-3xl sm:text-4xl">{proposal.title}</h1>
        <span className={`badge ${voteStatusStyle[proposal.status]}`}>{voteStatusLabel[proposal.status]}</span>
      </div>
      <p className="mt-3 text-sm text-muted">
        Apresentada por {proposal.presentedBy} em {formatDate(proposal.date)}
        {proposal.decisionDate && <> · decidida em {formatDate(proposal.decisionDate)}</>}
      </p>

      <div className="mt-2"><DemoBadge /></div>

      <p className="mt-6 text-ink/90">{proposal.description}</p>

      {proposal.positionings.length > 0 && (
        <>
          <h2 className="mt-10 font-display text-xl font-semibold">Resultado</h2>
          <div className="mt-4 space-y-3">
            {groups.map((g) => {
              const pct = g.key === "A_FAVOR" ? tally.favorPct : g.key === "CONTRA" ? tally.contraPct : tally.abstPct;
              const count = g.key === "A_FAVOR" ? tally.favor : g.key === "CONTRA" ? tally.contra : tally.abst;
              return (
                <div key={g.key}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-ink">{g.label}</span>
                    <span className="text-muted">{count} · {pct}%</span>
                  </div>
                  <div className="progress-track mt-1">
                    <div className={`h-full rounded-full ${g.barClass}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <h2 className="mt-10 font-display text-xl font-semibold">Posicionamentos dos representantes</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {groups.map((g) => (
              <div key={g.key} className="card p-4">
                <p className="text-sm font-semibold text-ink">{g.label}</p>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {proposal.positionings.filter((pos) => pos.position === g.key).map((pos, i) => (
                    <li key={i}>{pos.memberName} — {pos.role}</li>
                  ))}
                  {proposal.positionings.filter((pos) => pos.position === g.key).length === 0 && (
                    <li className="text-muted/60">Nenhum registro</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      {proposal.schoolStance && (
        <>
          <h2 className="mt-10 font-display text-xl font-semibold">Posicionamento da Gestão Escolar</h2>
          <div className={`mt-4 rounded-xl2 border p-5 ${stanceStyle[proposal.schoolStance.position]}`}>
            <p className="text-xs font-semibold uppercase tracking-wide">Gestão escolar</p>
            <p className="mt-1 font-display text-lg font-semibold">{positionLabel[proposal.schoolStance.position]}</p>
            {proposal.schoolStance.justification && (
              <p className="mt-2 text-sm">“{proposal.schoolStance.justification}”</p>
            )}
            {proposal.schoolStance.date && (
              <p className="mt-2 text-xs text-muted">Registrado em {formatDate(proposal.schoolStance.date)}</p>
            )}
          </div>
        </>
      )}

      {proposal.positionings.length === 0 && !proposal.schoolStance && (
        <p className="mt-10 text-sm text-muted">Esta proposta ainda está em análise e não possui posicionamentos registrados.</p>
      )}
    </div>
  );
}
