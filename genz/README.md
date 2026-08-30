# GenZ — Plataforma do Grêmio Estudantil

Plataforma web da EEEP Irmã Ana Zélia da Fonseca, feita para ficar no link da bio do Instagram.

Este pacote já vem com todas as páginas prontas (Início, Quem Somos, Transparência, Votações,
Prestação de Contas, Projetos, Participe, Fale Conosco, Novidades, Calendário e o painel
administrativo) rodando com **dados de demonstração**. Você troca os dados de demonstração pelos
reais em duas etapas, explicadas abaixo.

## O que está pronto vs. o que falta conectar

- ✅ Todas as páginas, design, responsividade e a lógica de transparência (votações, prestação de
  contas, permissões por papel) já estão implementadas.
- ⚠️ Os dados vêm de arquivos em `lib/data/` (não de um banco de dados ainda) — é o que o item 4
  abaixo resolve.
- ⚠️ O login administrativo (`lib/auth.ts`) é uma simulação para você testar o painel. Antes de
  divulgar a plataforma para os alunos, troque por Supabase Auth (instruções no próprio arquivo).

---

## 1. Colocar o projeto no ar (sem instalar nada no computador)

1. Crie uma conta gratuita em **github.com** (se ainda não tiver).
2. Crie um repositório novo e envie esta pasta inteira para ele (o GitHub tem um botão de
   "upload files" — pode arrastar a pasta pelo navegador).
3. Crie uma conta gratuita em **vercel.com** usando a mesma conta do GitHub.
4. Na Vercel, clique em **"Add New Project"**, escolha o repositório que você acabou de criar e
   clique em **Deploy**. Não precisa mudar nenhuma configuração.
5. Em 1–2 minutos a Vercel te dá uma URL (algo como `genz-gremio.vercel.app`). É essa URL que vai
   na bio do Instagram.

Pronto — a plataforma já está no ar com os dados de demonstração.

## 2. Trocar a logo real

Envie o arquivo da logo (PNG ou SVG) para a pasta `public/` com o nome `logo.png`, depois troque o
círculo com a letra "G" em `components/Header.tsx` e `components/Footer.tsx` por
`<img src="/logo.png" alt="GenZ" className="h-9 w-9" />`.

## 3. Trocar os 18 integrantes reais

Abra `lib/data/members.ts`. Cada integrante é um bloco `{ id, name, role, group, area, bio, ... }`.
Troque o nome, cargo, área e descrição de cada um pelos dados reais. Fotos vão em `public/fotos/` e
o caminho entra em `photoUrl`.

## 4. Conectar um banco de dados real (Supabase) — recomendado antes de divulgar

Enquanto os dados ficam só nos arquivos `lib/data/`, qualquer atualização precisa ser feita editando
código. Para que o painel administrativo grave de verdade (presença, votações, mensagens,
financeiro), conecte o Supabase:

1. Crie uma conta gratuita em **supabase.com** e um novo projeto.
2. Em **SQL Editor**, cole o conteúdo do arquivo `supabase/schema.sql` deste projeto e execute.
   Isso cria todas as tabelas (integrantes, votações, presença, financeiro, mensagens etc.) já com
   as permissões corretas para aluno / administrador do Grêmio / gestão escolar.
3. Em **Project Settings > API**, copie a "Project URL" e a "anon public key".
4. Na Vercel, vá em **Settings > Environment Variables** do seu projeto e adicione:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Instale o pacote `@supabase/supabase-js` (adicione ao `package.json` em `dependencies`) e troque
   as importações de `lib/data/*.ts` pelas consultas ao Supabase nas páginas correspondentes.
6. Em **Authentication > Users**, crie as contas dos administradores (Grêmio e Gestão Escolar) e
   siga as instruções dentro de `lib/auth.ts` para trocar o login de demonstração pelo login real.

Se preferir não configurar isso sozinho(a), qualquer pessoa com noções básicas de programação
consegue seguir esse passo a passo em algumas horas — os arquivos `supabase/schema.sql` e
`lib/auth.ts` já deixam o caminho documentado.

## 5. Atualizar presença (frequência dos integrantes)

- **Enquanto usa só os arquivos de demonstração:** edite os números `meetingsTotal`, `present` e
  `absent` de cada integrante em `lib/data/members.ts`.
- **Depois de conectar o Supabase:** atualize a tabela `attendance` (um formulário simples pode ser
  adicionado à página `/admin/gestao-interna` para isso).

## 6. Registrar uma votação

- Adicione um novo objeto em `lib/data/votes.ts` com `number`, `title`, `description`, `status` e a
  lista de `positionings` (quem votou a favor, contra ou se absteve).
- Para o posicionamento da Gestão Escolar, preencha o campo `schoolStance`.
- Depois de conectar o Supabase, isso passa a ser feito pelas telas `/admin` (Grêmio) e
  `/admin/gestao-escolar` (Gestão), que já gravariam nas tabelas `votes`, `vote_results` e
  `school_stances`.

## 7. Administrar mensagens e sugestões

Depois de conectar o Supabase, as mensagens enviadas pelos formulários de `/participe` e
`/fale-conosco` caem nas tabelas `suggestions` e `messages`, visíveis apenas para administradores
autenticados — adicione uma lista simples em `/admin` para lê-las.

---

## Rodar localmente (opcional, só se quiser testar no seu computador)

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Estrutura de pastas

```
app/                 páginas (uma pasta por rota)
components/          Header, Footer, cartões, guarda de login
lib/data/            dados de demonstração (trocar por Supabase)
lib/auth.ts          login de demonstração do painel administrativo
lib/labels.ts        textos e formatação (datas, moeda, status)
supabase/schema.sql  esquema completo do banco de dados, com permissões
```

## Logins de demonstração do painel

- Administrador do Grêmio: `admin@genz.demo` / `gremio2026`
- Gestão Escolar: `gestao@genz.demo` / `gestao2026`

Troque essas credenciais antes de divulgar a plataforma — veja `lib/auth.ts`.
