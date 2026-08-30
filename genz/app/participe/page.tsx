"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui";
import { highlightedIdeas } from "@/lib/data/content";

const categories = ["Sugestão", "Problema", "Evento", "Projeto", "Infraestrutura", "Convivência", "Ensino", "Outro"];

export default function ParticipePage() {
  const [anonymous, setAnonymous] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Aqui a requisição real gravaria em `suggestions` no Supabase.
    setSent(true);
  }

  return (
    <div className="container-genz py-14 sm:py-20">
      <SectionHeading
        eyebrow="Participe"
        title="Tem uma ideia para melhorar nossa escola?"
        description="Envie sugestões, aponte problemas ou proponha projetos. É rápido e você decide se quer se identificar."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="card space-y-4 p-6">
          {sent ? (
            <div className="rounded-xl2 bg-emerald-50 border border-emerald-200 p-5 text-emerald-800">
              Sua mensagem foi enviada. Obrigado por participar!
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  Nome (opcional)
                  <input className="input-field mt-1" disabled={anonymous} placeholder="Seu nome" />
                </label>
                <label className="block text-sm">
                  Turma (opcional)
                  <input className="input-field mt-1" disabled={anonymous} placeholder="Ex: 2º ano B" />
                </label>
              </div>

              <label className="block text-sm">
                Categoria
                <select className="input-field mt-1">
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label className="block text-sm">
                Mensagem
                <textarea className="input-field mt-1" rows={5} placeholder="Conte sua ideia, sugestão ou problema" required />
              </label>

              <label className="block text-sm">
                Anexo (opcional)
                <input type="file" className="input-field mt-1" />
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="h-4 w-4 rounded border-line" />
                Prefiro enviar anonimamente
              </label>

              <button type="submit" className="btn-primary w-full sm:w-auto">Enviar</button>
            </>
          )}
        </form>

        <div>
          <div className="card p-6">
            <h3 className="font-display text-lg font-semibold">Caixa de ideias</h3>
            <p className="mt-1 text-sm text-muted">Ideias em destaque</p>
            <ul className="mt-4 space-y-2">
              {highlightedIdeas.map((i) => (
                <li key={i.id} className="rounded-xl bg-genz-50 px-4 py-3 text-sm text-ink">{i.title}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">
              As ideias acima são exemplos de demonstração — quando aprovadas, sugestões reais aparecem aqui.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
