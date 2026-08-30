import { SectionHeading, DemoBadge } from "@/components/ui";
import { projects } from "@/lib/data/content";
import { projectStatusLabel, formatDate } from "@/lib/labels";

export const metadata = { title: "Projetos & ações" };

const statusStyle: Record<string, string> = {
  IDEIA: "bg-slate-100 text-slate-700 border border-slate-200",
  PLANEJAMENTO: "bg-amber-50 text-amber-700 border border-amber-200",
  ANDAMENTO: "bg-genz-100 text-genz-700 border border-genz-200",
  CONCLUIDO: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

export default function ProjetosPage() {
  return (
    <div className="container-genz py-14 sm:py-20">
      <SectionHeading eyebrow="Projetos & ações" title="O que estamos construindo" description="Do planejamento à conclusão, cada projeto do Grêmio pode ser acompanhado aqui." />
      <div className="mt-6"><DemoBadge /></div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div key={p.id} className="card p-5">
            <span className={`badge ${statusStyle[p.status]}`}>{projectStatusLabel[p.status]}</span>
            <h3 className="mt-3 font-display text-lg font-semibold text-ink">{p.name}</h3>
            <p className="mt-2 text-sm text-muted">{p.description}</p>
            <div className="mt-4 text-xs text-muted space-y-1">
              <p>Responsável: {p.responsible}</p>
              <p>Início: {formatDate(p.date)}</p>
              <p>Objetivo: {p.objective}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
