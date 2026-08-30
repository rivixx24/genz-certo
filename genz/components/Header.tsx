"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Início" },
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/transparencia", label: "Transparência" },
  { href: "/projetos", label: "Projetos" },
  { href: "/participe", label: "Participe" },
  { href: "/fale-conosco", label: "Fale conosco" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur">
      <div className="container-genz flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-genz-600 text-white font-display font-semibold">
            G
          </span>
          <span className="font-display text-lg font-semibold text-ink">GenZ</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                pathname === l.href ? "bg-genz-100 text-genz-700" : "text-ink/80 hover:bg-genz-50"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-line"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {open ? (
              <path d="M5 5L15 15M15 5L5 15" stroke="#171126" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <>
                <path d="M3 6H17" stroke="#171126" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M3 10H17" stroke="#171126" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M3 14H17" stroke="#171126" strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-line bg-surface">
          <div className="container-genz flex flex-col py-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-base font-medium ${
                  pathname === l.href ? "text-genz-700" : "text-ink/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
