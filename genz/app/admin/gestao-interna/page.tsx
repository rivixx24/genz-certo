"use client";

import { useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { members, memberGroups } from "@/lib/data/members";

export default function GestaoInternaPage() {
  const [filter, setFilter] = useState<string>("Todos");
  const groups = ["Todos", ...memberGroups];

  const filtered = filter === "Todos" ? members : members.filter((m) => m.group === filter);

  return (
    <AdminGuard allow={["admin"]}>
      <div className="container-genz py-10" id="integrantes">
        <h1 className="h-display text-3xl">Gestão Interna</h1>
        <p className="mt-2 text-muted">
          Frequência e observações internas — visível apenas para administradores autenticados. Nunca exibido no
          perfil público dos integrantes.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {groups.map((g) => (
            <button
              key={g}
              onClick={() => setFilter(g)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${filter === g ? "bg-genz-600 text-white" : "bg-genz-50 text-genz-700"}`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto card">
          <table className="w-full text-sm">
            <thead className="bg-genz-50 text-left text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3">Integrante</th>
                <th className="px-4 py-3">Cargo</th>
                <th className="px-4 py-3">Reuniões</th>
                <th className="px-4 py-3">Presenças</th>
                <th className="px-4 py-3">Ausências</th>
                <th className="px-4 py-3">%</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => {
                const pct = Math.round((m.internal.present / m.internal.meetingsTotal) * 100);
                return (
                  <tr key={m.id} className="border-t border-line">
                    <td className="px-4 py-3 font-medium text-ink">{m.name}</td>
                    <td className="px-4 py-3 text-muted">{m.role}</td>
                    <td className="px-4 py-3">{m.internal.meetingsTotal}</td>
                    <td className="px-4 py-3">{m.internal.present}</td>
                    <td className="px-4 py-3">{m.internal.absent}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="progress-track w-16"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
                        <span className="text-xs text-muted">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-muted">
          Edição de integrantes, cargos e observações será feita diretamente na tabela `members` do Supabase (ou
          por um formulário de edição a ser conectado ao banco).
        </p>
      </div>
    </AdminGuard>
  );
}
