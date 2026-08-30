// DADOS DE DEMONSTRAÇÃO — substitua pelos 18 integrantes reais.
// Para trocar: edite os campos abaixo ou migre este arquivo para a tabela `members` no Supabase.

export type MemberGroup =
  | "Presidência"
  | "Secretarias"
  | "Diretorias"
  | "Coordenadorias";

export interface Member {
  id: string;
  name: string;
  role: string;
  group: MemberGroup;
  area: string;
  bio: string;
  quote?: string;
  photoUrl: string;
  // Dados internos — NUNCA exibir no perfil público. Só usados em /admin.
  internal: {
    meetingsTotal: number;
    present: number;
    absent: number;
    notes?: string;
  };
}

export const members: Member[] = [
  { id: "m1", name: "Nome do Integrante", role: "Presidente(a)", group: "Presidência", area: "Coordenação geral", bio: "Descrição breve da atuação à frente do Grêmio.", quote: "Representar é ouvir antes de falar.", photoUrl: "/demo/avatar-1.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m2", name: "Nome do Integrante", role: "Vice-presidente(a)", group: "Presidência", area: "Apoio à coordenação geral", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-2.svg", internal: { meetingsTotal: 8, present: 7, absent: 1 } },
  { id: "m3", name: "Nome do Integrante", role: "Secretário(a) Geral", group: "Secretarias", area: "Atas e organização", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-3.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m4", name: "Nome do Integrante", role: "Secretário(a) Adjunto(a)", group: "Secretarias", area: "Apoio administrativo", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-4.svg", internal: { meetingsTotal: 8, present: 6, absent: 2 } },
  { id: "m5", name: "Nome do Integrante", role: "Tesoureiro(a)", group: "Secretarias", area: "Finanças", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-5.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m6", name: "Nome do Integrante", role: "Diretor(a) de Comunicação", group: "Diretorias", area: "Redes sociais e divulgação", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-6.svg", internal: { meetingsTotal: 8, present: 7, absent: 1 } },
  { id: "m7", name: "Nome do Integrante", role: "Diretor(a) de Eventos", group: "Diretorias", area: "Organização de eventos", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-7.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m8", name: "Nome do Integrante", role: "Diretor(a) Cultural", group: "Diretorias", area: "Cultura e arte", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-8.svg", internal: { meetingsTotal: 8, present: 6, absent: 2 } },
  { id: "m9", name: "Nome do Integrante", role: "Diretor(a) Esportivo(a)", group: "Diretorias", area: "Esporte e recreação", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-9.svg", internal: { meetingsTotal: 8, present: 7, absent: 1 } },
  { id: "m10", name: "Nome do Integrante", role: "Diretor(a) de Meio Ambiente", group: "Diretorias", area: "Sustentabilidade", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-10.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m11", name: "Nome do Integrante", role: "Diretor(a) de Infraestrutura", group: "Diretorias", area: "Estrutura e patrimônio", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-11.svg", internal: { meetingsTotal: 8, present: 7, absent: 1 } },
  { id: "m12", name: "Nome do Integrante", role: "Diretor(a) Pedagógico(a)", group: "Diretorias", area: "Diálogo com o ensino", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-12.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m13", name: "Nome do Integrante", role: "Diretor(a) de Convivência", group: "Diretorias", area: "Bem-estar estudantil", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-13.svg", internal: { meetingsTotal: 8, present: 6, absent: 2 } },
  { id: "m14", name: "Nome do Integrante", role: "Coordenador(a) de Turmas — 1º ano", group: "Coordenadorias", area: "Representação por série", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-14.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m15", name: "Nome do Integrante", role: "Coordenador(a) de Turmas — 2º ano", group: "Coordenadorias", area: "Representação por série", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-15.svg", internal: { meetingsTotal: 8, present: 7, absent: 1 } },
  { id: "m16", name: "Nome do Integrante", role: "Coordenador(a) de Turmas — 3º ano", group: "Coordenadorias", area: "Representação por série", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-16.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
  { id: "m17", name: "Nome do Integrante", role: "Coordenador(a) de Projetos", group: "Coordenadorias", area: "Acompanhamento de projetos", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-17.svg", internal: { meetingsTotal: 8, present: 5, absent: 3 } },
  { id: "m18", name: "Nome do Integrante", role: "Coordenador(a) de Parcerias", group: "Coordenadorias", area: "Diálogo com a gestão e comunidade", bio: "Descrição breve da atuação.", photoUrl: "/demo/avatar-18.svg", internal: { meetingsTotal: 8, present: 8, absent: 0 } },
];

export const memberGroups: MemberGroup[] = ["Presidência", "Secretarias", "Diretorias", "Coordenadorias"];
