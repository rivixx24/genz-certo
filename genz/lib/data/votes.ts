// DADOS DE DEMONSTRAÇÃO — substitua pelas votações reais no painel administrativo.

export type VoteStatus = "EM_ANALISE" | "EM_VOTACAO" | "APROVADA" | "REJEITADA" | "ARQUIVADA";
export type Position = "A_FAVOR" | "CONTRA" | "ABSTENCAO";

export interface Positioning {
  memberName: string;
  role: string;
  position: Position;
}

export interface SchoolStance {
  position: Position;
  justification?: string;
  date?: string;
}

export interface Proposal {
  id: string;
  number: string;
  title: string;
  description: string;
  presentedBy: string;
  date: string;
  decisionDate?: string;
  status: VoteStatus;
  positionings: Positioning[];
  schoolStance?: SchoolStance;
}

export const proposals: Proposal[] = [
  {
    id: "p1",
    number: "007",
    title: "Criação da Semana Cultural",
    description: "Proposta para instituir uma semana anual dedicada a apresentações culturais, feiras e oficinas organizadas pelos estudantes.",
    presentedBy: "Diretoria Cultural",
    date: "2026-08-04",
    decisionDate: "2026-08-11",
    status: "APROVADA",
    positionings: [
      { memberName: "Nome do Integrante", role: "Presidente(a)", position: "A_FAVOR" },
      { memberName: "Nome do Integrante", role: "Vice-presidente(a)", position: "A_FAVOR" },
      { memberName: "Nome do Integrante", role: "Secretário(a) Geral", position: "A_FAVOR" },
      { memberName: "Nome do Integrante", role: "Diretor(a) Cultural", position: "A_FAVOR" },
      { memberName: "Nome do Integrante", role: "Diretor(a) de Infraestrutura", position: "CONTRA" },
      { memberName: "Nome do Integrante", role: "Coordenador(a) de Projetos", position: "ABSTENCAO" },
    ],
    schoolStance: { position: "A_FAVOR", justification: "A proposta está alinhada ao calendário pedagógico e favorece a integração entre turmas.", date: "2026-08-12" },
  },
  {
    id: "p2",
    number: "008",
    title: "Instalação de bebedouros no bloco B",
    description: "Solicitação de melhoria de infraestrutura para instalação de bebedouros no bloco B da escola.",
    presentedBy: "Diretoria de Infraestrutura",
    date: "2026-08-18",
    status: "EM_VOTACAO",
    positionings: [
      { memberName: "Nome do Integrante", role: "Presidente(a)", position: "A_FAVOR" },
      { memberName: "Nome do Integrante", role: "Diretor(a) de Infraestrutura", position: "A_FAVOR" },
    ],
  },
  {
    id: "p3",
    number: "009",
    title: "Regras de uso do pátio no intervalo",
    description: "Proposta em fase de análise preliminar antes de ser levada à votação.",
    presentedBy: "Diretoria de Convivência",
    date: "2026-08-25",
    status: "EM_ANALISE",
    positionings: [],
  },
];
