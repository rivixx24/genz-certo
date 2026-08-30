import { SectionHeading, DemoBadge } from "@/components/ui";
import { events } from "@/lib/data/content";
import { formatDate } from "@/lib/labels";

export const metadata = { title: "Calendário" };

export default function CalendarioPage() {
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="container-genz py-14 sm:py-20 max-w-2xl">
      <SectionHeading eyebrow="Calendário" title="Reuniões, eventos e assembleias" />
      <div className="mt-6"><DemoBadge /></div>

      <div className="mt-8 space-y-3">
        {sorted.map((e) => (
          <div key={e.id} className="card flex gap-4 p-4">
            <div className="flex h-14 w-14 flex-none flex-col items-center justify-center rounded-xl bg-genz-100 text-genz-700">
              <span className="text-xs font-medium uppercase">{new Date(e.date).toLocaleDateString("pt-BR", { month: "short" })}</span>
              <span className="font-display text-lg font-semibold">{new Date(e.date).getDate()}</span>
            </div>
            <div>
              <p className="text-xs text-genz-600">{e.type}</p>
              <p className="font-medium text-ink">{e.title}</p>
              <p className="mt-1 text-sm text-muted">{e.description}</p>
              <p className="mt-1 text-xs text-muted">{formatDate(e.date)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
