import { SectionHeading, DemoBadge, StatCard } from "@/components/ui";
import { projects } from "@/lib/data/content";
import { proposals } from "@/lib/data/votes";

export const metadata = { title: "Atuação" };

export default function AtuacaoPage() {
  return (
    <div className="container-genz py-14 sm:py-20">
      <SectionHeading
        eyebrow="Transparência · Atuação"
        title="Indicadores gerais de atividade"
        description="Números que mostram o ritmo de trabalho do Grêmio. Dados individuais de presença dos integrantes ficam restritos à gestão interna administrativa."
      />
      <div className="mt-6"><DemoBadge /></div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Reuniões realizadas" value={8} />
        <StatCard label="Projetos totais" value={projects.length} />
        <StatCard label="Votações realizadas" value={proposals.filter((p) => p.status !== "EM_ANALISE").length} />
        <StatCard label="Participação média" value="87%" />
      </div>

      <div className="mt-10 rounded-xl2 border border-line bg-genz-50 p-6 text-sm text-muted">
        Os dados de frequência individual de cada integrante são de uso interno e ficam disponíveis apenas para
        administradores autenticados, na área <span className="font-medium text-ink">Gestão Interna</span> do
        painel administrativo.
      </div>
    </div>
  );
}
