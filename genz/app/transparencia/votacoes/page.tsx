import Link from "next/link";
import { SectionHeading, DemoBadge, EmptyState } from "@/components/ui";
import { proposals } from "@/lib/data/votes";
import { voteStatusLabel, voteStatusStyle, formatDate } from "@/lib/labels";

export const metadata = { title: "Votações" };

export default function VotacoesPage() {
  return (
    <div className="container-genz py-14 sm:py-20">
      <SectionHeading
        eyebrow="Transparência · Votações"
        title="Propostas em análise, votação e decididas"
        description="Governança estudantil à vista: acompanhe cada proposta do início ao fim."
      />
      <div className="mt-6"><DemoBadge /></div>

      {proposals.length === 0 ? (
        <div className="mt-8"><EmptyState message="Ainda não há votações registradas." /></div>
      ) : (
        <div className="mt-8 space-y-4">
          {proposals.map((p) => (
            <Link key={p.id} href={`/transparencia/votacoes/${p.id}`} className="card block p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-muted">Proposta {p.number} · {formatDate(p.date)}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{p.title}</h3>
                </div>
                <span className={`badge ${voteStatusStyle[p.status]}`}>{voteStatusLabel[p.status]}</span>
              </div>
              <p className="mt-3 text-sm text-muted line-clamp-2">{p.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
