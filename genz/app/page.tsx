import Link from "next/link";
import { SectionHeading } from "@/components/ui";

const pillars = [
  { n: "01", title: "Conheça o Grêmio", desc: "Quem somos, como estamos organizados e o que nos move.", href: "/quem-somos" },
  { n: "02", title: "Transparência", desc: "Atuação, votações e prestação de contas, sempre à vista.", href: "/transparencia" },
  { n: "03", title: "Projetos e ações", desc: "O que está em andamento, planejado e concluído.", href: "/projetos" },
  { n: "04", title: "Participação estudantil", desc: "Envie sugestões, ideias e propostas — do seu jeito.", href: "/participe" },
  { n: "05", title: "Novidades", desc: "Comunicados, resultados e avisos organizados por data.", href: "/novidades" },
  { n: "06", title: "Fale com o Grêmio", desc: "Um canal direto para dúvidas e pedidos de contato.", href: "/fale-conosco" },
];

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-line bg-gradient-to-b from-genz-50 to-surface">
        <div className="container-genz py-20 sm:py-28">
          <p className="eyebrow">EEEP Irmã Ana Zélia da Fonseca</p>
          <h1 className="h-display mt-3 text-5xl sm:text-6xl">GenZ</h1>
          <p className="mt-1 text-xl text-genz-700 font-display">Grêmio Estudantil</p>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Um espaço para ouvir, informar, representar e construir junto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/quem-somos" className="btn-primary">Conheça</Link>
            <Link href="/participe" className="btn-secondary">Participe</Link>
            <Link href="/transparencia" className="btn-secondary">Acompanhe</Link>
          </div>
        </div>
      </section>

      <section className="container-genz py-16 sm:py-20">
        <SectionHeading
          eyebrow="Como navegar"
          title="Tudo o que você precisa em um só lugar"
          description="Este espaço é de todos os estudantes — independentemente de qual grupo você apoia."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <Link key={p.href} href={p.href} className="card group p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="text-sm font-display text-genz-400">{p.n}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.desc}</p>
              <span className="mt-4 inline-block text-sm font-medium text-genz-600 group-hover:underline">
                Acessar
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-genz pb-24">
        <div className="card bg-genz-900 p-10 text-center text-white sm:p-14">
          <p className="font-display text-2xl sm:text-3xl">Este espaço é de todos os estudantes.</p>
          <p className="mt-3 text-genz-200">
            O Grêmio presta contas aos estudantes — e essa plataforma é a prova disso.
          </p>
        </div>
      </section>
    </div>
  );
}
