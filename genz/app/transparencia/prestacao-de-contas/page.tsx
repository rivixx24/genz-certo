import { SectionHeading, EmptyState } from "@/components/ui";
import { financeEntries } from "@/lib/data/content";
import { formatCurrency, formatDate } from "@/lib/labels";

export const metadata = { title: "Prestação de contas" };

export default function PrestacaoContasPage() {
  const receitas = financeEntries.filter((e) => e.type === "RECEITA").reduce((s, e) => s + e.amount, 0);
  const despesas = financeEntries.filter((e) => e.type === "DESPESA").reduce((s, e) => s + e.amount, 0);
  const saldo = receitas - despesas;

  return (
    <div className="container-genz py-14 sm:py-20">
      <SectionHeading
        eyebrow="Transparência · Prestação de contas"
        title="Para onde vai cada real do Grêmio"
        description="Receitas, despesas e comprovantes — para que qualquer estudante entenda quanto entrou, quanto saiu e qual é o saldo."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm text-muted">Receitas</p>
          <p className="mt-1 font-display text-2xl font-semibold text-emerald-600">{formatCurrency(receitas)}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">Despesas</p>
          <p className="mt-1 font-display text-2xl font-semibold text-rose-600">{formatCurrency(despesas)}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">Saldo</p>
          <p className="mt-1 font-display text-2xl font-semibold text-genz-700">{formatCurrency(saldo)}</p>
        </div>
      </div>

      <div className="mt-10">
        {financeEntries.length === 0 ? (
          <EmptyState message="Ainda não há registros financeiros publicados." />
        ) : (
          <div className="space-y-3">
            {financeEntries.map((e) => (
              <div key={e.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-medium text-ink">{e.description}</p>
                  <p className="text-xs text-muted">{e.category} · {formatDate(e.date)} · {e.responsible}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={e.type === "RECEITA" ? "text-emerald-600 font-semibold" : "text-rose-600 font-semibold"}>
                    {e.type === "RECEITA" ? "+" : "-"} {formatCurrency(e.amount)}
                  </span>
                  {e.hasReceipt && <button className="btn-secondary !px-3 !py-1.5 text-xs">Ver comprovante</button>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
