"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui";

const reasons = ["Enviar mensagem", "Tirar dúvida", "Fazer sugestão", "Solicitar contato"];

export default function FaleConoscoPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="container-genz py-14 sm:py-20 max-w-xl">
      <SectionHeading eyebrow="Fale com o Grêmio" title="Um canal direto com a equipe" description="Sua mensagem é encaminhada diretamente para a equipe responsável." />

      <form onSubmit={handleSubmit} className="card mt-10 space-y-4 p-6">
        {sent ? (
          <div className="rounded-xl2 bg-emerald-50 border border-emerald-200 p-5 text-emerald-800">
            Mensagem enviada. Responderemos em breve.
          </div>
        ) : (
          <>
            <label className="block text-sm">
              Motivo do contato
              <select className="input-field mt-1">
                {reasons.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              Nome (opcional)
              <input className="input-field mt-1" placeholder="Seu nome" />
            </label>
            <label className="block text-sm">
              E-mail ou Instagram para retorno (opcional)
              <input className="input-field mt-1" placeholder="Como podemos te responder?" />
            </label>
            <label className="block text-sm">
              Mensagem
              <textarea className="input-field mt-1" rows={5} required />
            </label>
            <button type="submit" className="btn-primary w-full sm:w-auto">Enviar mensagem</button>
          </>
        )}
      </form>

      <p className="mt-6 text-xs text-muted">
        Dados pessoais dos integrantes do Grêmio não são divulgados publicamente nesta plataforma.
      </p>
    </div>
  );
}
