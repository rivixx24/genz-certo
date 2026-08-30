// DADOS DE DEMONSTRAÇÃO — todos os itens abaixo devem ser substituídos por conteúdo real.

export type ProjectStatus = "IDEIA" | "PLANEJAMENTO" | "ANDAMENTO" | "CONCLUIDO";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  date: string;
  responsible: string;
  objective: string;
}

export const projects: Project[] = [
  { id: "pr1", name: "Semana Cultural", description: "Programação de apresentações, feiras e oficinas estudantis.", status: "PLANEJAMENTO", date: "2026-09", responsible: "Diretoria Cultural", objective: "Valorizar talentos e a produção cultural da escola." },
  { id: "pr2", name: "Caixa de Livros Compartilhados", description: "Espaço de troca de livros entre estudantes na biblioteca.", status: "ANDAMENTO", date: "2026-08", responsible: "Coordenadoria de Projetos", objective: "Estimular a leitura e a circulação de livros." },
  { id: "pr3", name: "Mutirão de Limpeza e Pintura", description: "Ação coletiva para revitalizar espaços comuns da escola.", status: "CONCLUIDO", date: "2026-06", responsible: "Diretoria de Infraestrutura", objective: "Melhorar o ambiente escolar com participação estudantil." },
];

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: "Comunicado" | "Projeto" | "Evento" | "Resultado" | "Aviso";
}

export const news: NewsItem[] = [
  { id: "n1", title: "Proposta 007 foi aprovada", summary: "A Semana Cultural entra em fase de planejamento após aprovação em votação.", date: "2026-08-11", category: "Resultado" },
  { id: "n2", title: "Abertas as inscrições para a Caixa de Ideias", summary: "Envie sugestões para melhorar a escola diretamente pela plataforma.", date: "2026-08-05", category: "Comunicado" },
];

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: "Reunião" | "Evento" | "Campanha" | "Projeto" | "Assembleia" | "Consulta";
  description: string;
}

export const events: CalendarEvent[] = [
  { id: "e1", title: "Reunião geral do Grêmio", date: "2026-09-03", type: "Reunião", description: "Pauta: acompanhamento dos projetos em andamento." },
  { id: "e2", title: "Assembleia estudantil", date: "2026-09-15", type: "Assembleia", description: "Apresentação da prestação de contas do semestre." },
];

export interface FinanceEntry {
  id: string;
  type: "RECEITA" | "DESPESA";
  date: string;
  description: string;
  category: string;
  amount: number;
  responsible: string;
  hasReceipt: boolean;
}

// Vazio até existirem registros reais publicados pelo Grêmio.
export const financeEntries: FinanceEntry[] = [];

export interface HighlightedIdea {
  id: string;
  title: string;
}

export const highlightedIdeas: HighlightedIdea[] = [
  { id: "i1", title: "Mais espaços de estudo (exemplo)" },
  { id: "i2", title: "Semana cultural (exemplo)" },
  { id: "i3", title: "Projeto esportivo (exemplo)" },
];
