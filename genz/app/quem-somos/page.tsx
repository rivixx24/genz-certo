import { members, memberGroups } from "@/lib/data/members";
import { SectionHeading } from "@/components/ui";

export const metadata = { title: "Quem somos" };

export default function QuemSomosPage() {
  return (
    <div className="container-genz py-14 sm:py-20">
      <SectionHeading
        eyebrow="Quem somos"
        title="Uma estrutura coletiva, não 18 pessoas isoladas"
        description="O Grêmio GenZ é organizado em núcleos que trabalham juntos. Cada integrante tem uma função dentro dessa estrutura — conheça quem está por trás do Grêmio."
      />

      <div className="mt-10 rounded-xl2 border border-line bg-genz-50 p-6 text-sm text-muted">
        O Grêmio Estudantil é um espaço de representação e participação dos estudantes. Nosso objetivo é ouvir
        demandas, promover diálogo e colaborar para uma escola cada vez melhor.
      </div>

      {memberGroups.map((group) => (
        <div key={group} className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-ink">{group}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {members
              .filter((m) => m.group === group)
              .map((m) => (
                <div key={m.id} className="card p-5">
                  <div className="h-14 w-14 rounded-full bg-genz-100 flex items-center justify-center font-display text-genz-600 text-lg">
                    {m.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <p className="mt-4 font-semibold text-ink">{m.name}</p>
                  <p className="text-sm text-genz-600">{m.role}</p>
                  <p className="mt-2 text-sm text-muted">{m.area}</p>
                  <p className="mt-3 text-sm text-ink/80">{m.bio}</p>
                  {m.quote && (
                    <p className="mt-3 border-l-2 border-genz-300 pl-3 text-sm italic text-muted">“{m.quote}”</p>
                  )}
                </div>
              ))}
          </div>
        </div>
      ))}

      <p className="mt-14 text-xs text-muted">
        Os nomes, fotos e biografias acima são dados de demonstração. Contato pessoal dos integrantes não é
        divulgado — use a página <a className="underline" href="/fale-conosco">Fale com o Grêmio</a> para entrar em contato.
      </p>
    </div>
  );
}
