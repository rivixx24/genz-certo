import { SectionHeading, DemoBadge } from "@/components/ui";
import { news } from "@/lib/data/content";
import { formatDate } from "@/lib/labels";

export const metadata = { title: "Novidades" };

export default function NovidadesPage() {
  return (
    <div className="container-genz py-14 sm:py-20 max-w-2xl">
      <SectionHeading eyebrow="Novidades" title="Comunicados, resultados e avisos" />
      <div className="mt-6"><DemoBadge /></div>

      <div className="mt-8 space-y-5">
        {news.map((n) => (
          <article key={n.id} className="card p-5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{n.category}</span>
              <span>{formatDate(n.date)}</span>
            </div>
            <h3 className="mt-2 font-display text-lg font-semibold text-ink">{n.title}</h3>
            <p className="mt-1 text-sm text-muted">{n.summary}</p>
            <button className="mt-3 text-sm font-medium text-genz-600">Compartilhar</button>
          </article>
        ))}
      </div>
    </div>
  );
}
