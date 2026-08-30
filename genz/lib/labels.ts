import { Position, VoteStatus } from "./data/votes";
import { ProjectStatus } from "./data/content";

export const positionLabel: Record<Position, string> = {
  A_FAVOR: "A favor",
  CONTRA: "Contra",
  ABSTENCAO: "Abstenção",
};

export const voteStatusLabel: Record<VoteStatus, string> = {
  EM_ANALISE: "Em análise",
  EM_VOTACAO: "Em votação",
  APROVADA: "Aprovada",
  REJEITADA: "Rejeitada",
  ARQUIVADA: "Arquivada",
};

export const voteStatusStyle: Record<VoteStatus, string> = {
  EM_ANALISE: "bg-slate-100 text-slate-700 border border-slate-200",
  EM_VOTACAO: "bg-genz-100 text-genz-700 border border-genz-200",
  APROVADA: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  REJEITADA: "bg-rose-50 text-rose-700 border border-rose-200",
  ARQUIVADA: "bg-slate-100 text-slate-500 border border-slate-200",
};

export const projectStatusLabel: Record<ProjectStatus, string> = {
  IDEIA: "Ideia",
  PLANEJAMENTO: "Em planejamento",
  ANDAMENTO: "Em andamento",
  CONCLUIDO: "Concluído",
};

export function formatDate(iso: string): string {
  const d = new Date(iso + (iso.length === 7 ? "-01" : ""));
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function tallyPositions(positionings: { position: Position }[]) {
  const total = positionings.length || 1;
  const count = (p: Position) => positionings.filter((x) => x.position === p).length;
  const favor = count("A_FAVOR");
  const contra = count("CONTRA");
  const abst = count("ABSTENCAO");
  return {
    favor,
    contra,
    abst,
    favorPct: Math.round((favor / total) * 100),
    contraPct: Math.round((contra / total) * 100),
    abstPct: Math.round((abst / total) * 100),
  };
}
