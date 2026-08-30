"use client";

import AdminGuard from "@/components/AdminGuard";
import { StatCard } from "@/components/ui";
import Link from "next/link";
import { members } from "@/lib/data/members";
import { projects } from "@/lib/data/content";
import { proposals } from "@/lib/data/votes";

const managementLinks = [
  { title: "Gestão Interna (presença e atuação)", href: "/admin/gestao-interna", desc: "Frequência individual dos 18 integrantes — restrito." },
  { title: "Integrantes", href: "/admin/gestao-interna#integrantes", desc: "Adicionar, editar ou remover integrantes e cargos." },
  { title: "Votações", href: "/transparencia/votacoes", desc: "Cadastrar propostas e registrar posicionamentos." },
  { title: "Projetos", href: "/projetos", desc: "Adicionar e atualizar o status dos projetos." },
  { title: "Mensagens e sugestões", href: "/participe", desc: "Visualizar mensagens recebidas de estudantes." },
  { title: "Prestação de contas", href: "/transparencia/prestacao-de-contas", desc: "Lançar receitas, despesas e comprovantes." },
];

export default function AdminDashboard() {
  return (
    <AdminGuard allow={["admin"]}>
      <div className="container-genz py-10">
        <h1 className="h-display text-3xl">Painel do Grêmio</h1>
        <p className="mt-2 text-muted">Visão geral e atalhos de gestão.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Integrantes" value={members.length} />
          <StatCard label="Projetos ativos" value={projects.filter((p) => p.status === "ANDAMENTO").length} />
          <StatCard label="Propostas em aberto" value={proposals.filter((p) => p.status !== "APROVADA" && p.status !== "REJEITADA" && p.status !== "ARQUIVADA").length} />
          <StatCard label="Próximos eventos" value={2} />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {managementLinks.map((l) => (
            <Link key={l.href} href={l.href} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
              <p className="font-semibold text-ink">{l.title}</p>
              <p className="mt-1 text-sm text-muted">{l.desc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-xl2 border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          Este painel está em modo de demonstração: as ações de edição ainda não gravam em um banco de dados real.
          Conecte o Supabase seguindo o README.md para ativar a edição de conteúdo de verdade.
        </div>
      </div>
    </AdminGuard>
  );
}
