"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const role = signIn(email, password);
    if (!role) {
      setError("E-mail ou senha inválidos.");
      return;
    }
    router.push(role === "gestao" ? "/admin/gestao-escolar" : "/admin");
  }

  return (
    <div className="container-genz flex min-h-[70vh] items-center justify-center py-14">
      <div className="card w-full max-w-sm p-8">
        <p className="eyebrow">Acesso restrito</p>
        <h1 className="h-display mt-2 text-2xl">Painel administrativo</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm">
            E-mail
            <input className="input-field mt-1" value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          </label>
          <label className="block text-sm">
            Senha
            <input className="input-field mt-1" value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
          </label>
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <button type="submit" className="btn-primary w-full">Entrar</button>
        </form>
        <p className="mt-6 text-xs text-muted">
          Login de demonstração: admin@genz.demo / gremio2026 (Grêmio) ou gestao@genz.demo / gestao2026 (Gestão Escolar).
          Troque por Supabase Auth antes de publicar — veja README.md.
        </p>
      </div>
    </div>
  );
}
