import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-genz-900 text-genz-100">
      <div className="container-genz py-12 grid gap-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 font-display font-semibold text-white">G</span>
            <span className="font-display text-lg font-semibold text-white">GenZ</span>
          </div>
          <p className="mt-3 text-sm text-genz-200">
            Grêmio Estudantil — EEEP Irmã Ana Zélia da Fonseca. Nossa geração, nossa voz, nosso futuro.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Navegação</p>
          <ul className="mt-3 space-y-2 text-sm text-genz-200">
            <li><Link href="/transparencia">Transparência</Link></li>
            <li><Link href="/projetos">Projetos & ações</Link></li>
            <li><Link href="/participe">Participe</Link></li>
            <li><Link href="/novidades">Novidades</Link></li>
            <li><Link href="/calendario">Calendário</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Institucional</p>
          <ul className="mt-3 space-y-2 text-sm text-genz-200">
            <li><Link href="/fale-conosco">Fale com o Grêmio</Link></li>
            <li><Link href="/privacidade">Política de privacidade</Link></li>
            <li><Link href="/admin/login">Acesso administrativo</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-genz-300">
        © {new Date().getFullYear()} GenZ — Grêmio Estudantil. Este espaço é de todos os estudantes.
      </div>
    </footer>
  );
}
