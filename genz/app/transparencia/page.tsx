import Link from "next/link";
import { SectionHeading, DemoBadge, StatCard } from "@/components/ui";
import { proposals } from "@/lib/data/votes";
import { projects } from "@/lib/data/content";

export const metadata = { title: "Transparência" };

const blocks = [
  { title: "Atuação", desc: "Reuniões realizadas e indicadores gerais de atividade do Grêmio.", href: "/transparencia/atuacao" },
  { title: "Votações", desc: "Propostas em análise, votação e já decididas — com posicionamentos.", href: "/transparencia/votacoes" },
  { title: "Prestação de contas", desc: "Receitas, despesas, comprovantes e saldo do Grêmio.", href: "/transparencia/prestacao-de-contas" },
  { title: "Projetos", desc: "O que está em andamento, planejado e concluído.", href: "/projetos" },
];

export default function TransparenciaPage() {
  const decided = proposals.filter((p) => p.status === "APROVADA" || p.status === "REJEITADA").length;
  const ongoing = projects.filter((p) => p.status === "ANDAMENTO").length;
  const concluded = projects.filter((p) => p.status === "CONCLUIDO").length;

  return (
    <div className="container-genz py-14 sm:py-20">
      <SectionHeading
        eyebrow="Transparência"
        title="Acompanhe o que é discutido, decidido e realizado"
        description="Transparência significa permitir que os estudantes acompanhem o que está sendo discutido, decidido e realizado."
      />

      <div className="mt-8"><DemoBadge /></div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Reuniões realizadas" value={8} />
        <StatCard label="Votações decididas" value={decided} />
        <StatCard label="Projetos em andamento" value={ongoing} />
        <StatCard label="Projetos concluídos" value={concluded} />
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {blocks.map((b) => (
          <Link key={b.href} href={b.href} className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
            <h3 className="font-display text-xl font-semibold text-ink">{b.title}</h3>
            <p className="mt-2 text-sm text-muted">{b.desc}</p>
            <span className="mt-4 inline-block text-sm font-medium text-genz-600">Ver mais →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
