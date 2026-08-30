"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getRole, signOut, Role } from "@/lib/auth";

export default function AdminGuard({
  allow,
  children,
}: {
  allow: Role[];
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<Role>(null);
  const router = useRouter();

  useEffect(() => {
    const r = getRole();
    if (!r || !allow.includes(r)) {
      router.replace("/admin/login");
      return;
    }
    setRole(r);
    setReady(true);
  }, [allow, router]);

  if (!ready) {
    return <div className="container-genz py-20 text-center text-muted">Verificando acesso…</div>;
  }

  return (
    <div>
      <div className="border-b border-line bg-genz-50">
        <div className="container-genz flex items-center justify-between py-3 text-sm">
          <span className="text-muted">
            Conectado como <span className="font-medium text-ink">{role === "admin" ? "Administrador(a) do Grêmio" : "Gestão Escolar"}</span>
          </span>
          <button
            onClick={() => {
              signOut();
              router.push("/admin/login");
            }}
            className="font-medium text-genz-600"
          >
            Sair
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
