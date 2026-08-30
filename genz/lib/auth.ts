// AUTENTICAÇÃO DE DEMONSTRAÇÃO
// -----------------------------------------------------------------------------
// Este módulo simula os 2 níveis de acesso internos (administrador do Grêmio e
// gestão escolar) usando um cookie simples no navegador, SOMENTE para permitir
// testar o painel administrativo antes de conectar um banco de dados real.
//
// ANTES DE PUBLICAR PARA VALER, substitua isto por Supabase Auth:
//   1. Ative Auth > Providers > Email no projeto Supabase.
//   2. Crie os usuários administradores em Auth > Users.
//   3. Adicione a coluna `role` ('admin' | 'gestao') na tabela `users` (ver
//      supabase/schema.sql) e use Row Level Security para proteger as tabelas
//      `attendance`, `finance_entries` e `audit_log` — apenas quem tem
//      role = 'admin' pode ler/escrever nelas.
//   4. Troque as funções abaixo por chamadas a `supabase.auth.signInWithPassword`
//      e `supabase.auth.getUser()`.
// -----------------------------------------------------------------------------

export type Role = "admin" | "gestao" | null;

const COOKIE_NAME = "genz_demo_role";

// Credenciais de demonstração — troque antes de publicar.
const DEMO_USERS: Record<string, { password: string; role: Role }> = {
  "admin@genz.demo": { password: "gremio2026", role: "admin" },
  "gestao@genz.demo": { password: "gestao2026", role: "gestao" },
};

export function signIn(email: string, password: string): Role {
  const user = DEMO_USERS[email.trim().toLowerCase()];
  if (user && user.password === password) {
    if (typeof document !== "undefined") {
      document.cookie = `${COOKIE_NAME}=${user.role};path=/;max-age=28800`;
    }
    return user.role;
  }
  return null;
}

export function signOut() {
  if (typeof document !== "undefined") {
    document.cookie = `${COOKIE_NAME}=;path=/;max-age=0`;
  }
}

export function getRole(): Role {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  const value = match?.[1];
  return value === "admin" || value === "gestao" ? value : null;
}
