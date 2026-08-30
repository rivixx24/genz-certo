-- ESQUEMA DO BANCO DE DADOS — GENZ GRÊMIO ESTUDANTIL
-- Rode este arquivo em Supabase > SQL Editor depois de criar o projeto.
-- Depois de rodar, troque lib/data/*.ts pela leitura destas tabelas via supabase-js.

create extension if not exists "uuid-ossp";

-- ---------------------------------------------------------------------------
-- USUÁRIOS E PERMISSÕES
-- ---------------------------------------------------------------------------
create type user_role as enum ('aluno', 'admin', 'gestao');

create table users (
  id uuid primary key default uuid_generate_v4(),
  auth_id uuid references auth.users (id) on delete cascade,
  name text,
  role user_role not null default 'aluno',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- INTEGRANTES E CARGOS
-- ---------------------------------------------------------------------------
create type member_group as enum ('Presidência', 'Secretarias', 'Diretorias', 'Coordenadorias');

create table positions (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  member_group member_group not null,
  sort_order int not null default 0
);

create table members (
  id uuid primary key default uuid_generate_v4(),
  position_id uuid references positions (id),
  name text not null,
  area text,
  bio text,
  quote text,
  photo_url text,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

-- Dados internos de atuação — protegidos por RLS, nunca lidos pelo perfil público.
create table attendance (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references members (id) on delete cascade,
  meetings_total int not null default 0,
  present int not null default 0,
  absent int not null default 0,
  notes text,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- PROJETOS
-- ---------------------------------------------------------------------------
create type project_status as enum ('IDEIA', 'PLANEJAMENTO', 'ANDAMENTO', 'CONCLUIDO');

create table projects (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  status project_status not null default 'IDEIA',
  responsible text,
  objective text,
  photos text[],
  results text,
  event_date date,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- VOTAÇÕES / PROPOSTAS
-- ---------------------------------------------------------------------------
create type vote_status as enum ('EM_ANALISE', 'EM_VOTACAO', 'APROVADA', 'REJEITADA', 'ARQUIVADA');
create type position_choice as enum ('A_FAVOR', 'CONTRA', 'ABSTENCAO');

create table votes (
  id uuid primary key default uuid_generate_v4(),
  number text not null,
  title text not null,
  description text,
  presented_by text,
  status vote_status not null default 'EM_ANALISE',
  date date not null default current_date,
  decision_date date,
  created_at timestamptz not null default now()
);

create table vote_results (
  id uuid primary key default uuid_generate_v4(),
  vote_id uuid references votes (id) on delete cascade,
  member_id uuid references members (id),
  member_name_snapshot text not null,
  role_snapshot text not null,
  position position_choice not null,
  registered_by uuid references users (id),
  registered_at timestamptz not null default now()
);

create table school_stances (
  id uuid primary key default uuid_generate_v4(),
  vote_id uuid unique references votes (id) on delete cascade,
  position position_choice not null,
  justification text,
  registered_by uuid references users (id),
  registered_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- PRESTAÇÃO DE CONTAS
-- ---------------------------------------------------------------------------
create type finance_type as enum ('RECEITA', 'DESPESA');

create table finance_entries (
  id uuid primary key default uuid_generate_v4(),
  type finance_type not null,
  entry_date date not null,
  description text not null,
  category text,
  amount numeric(10, 2) not null,
  responsible text,
  receipt_url text,
  observation text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- PARTICIPAÇÃO ESTUDANTIL
-- ---------------------------------------------------------------------------
create table suggestions (
  id uuid primary key default uuid_generate_v4(),
  name text,
  class_name text,
  category text not null,
  message text not null,
  attachment_url text,
  anonymous boolean not null default false,
  is_highlighted boolean not null default false,
  created_at timestamptz not null default now()
);

create table messages (
  id uuid primary key default uuid_generate_v4(),
  reason text not null,
  name text,
  contact text,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- NOVIDADES E CALENDÁRIO
-- ---------------------------------------------------------------------------
create table news (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  summary text,
  category text,
  published_at timestamptz not null default now()
);

create table events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  event_type text,
  description text,
  event_date date not null
);

-- ---------------------------------------------------------------------------
-- AUDITORIA
-- ---------------------------------------------------------------------------
create table audit_log (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users (id),
  action text not null,
  entity text,
  entity_id uuid,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
alter table attendance enable row level security;
alter table finance_entries enable row level security;
alter table audit_log enable row level security;
alter table messages enable row level security;
alter table suggestions enable row level security;
alter table vote_results enable row level security;
alter table school_stances enable row level security;

-- Helper: papel do usuário autenticado atual
create or replace function current_user_role() returns user_role as $$
  select role from users where auth_id = auth.uid();
$$ language sql stable security definer;

-- Só admin pode ler/gravar dados internos de atuação.
create policy "attendance_admin_only" on attendance
  for all using (current_user_role() = 'admin') with check (current_user_role() = 'admin');

-- Só admin pode ler/gravar prestação de contas (a leitura PÚBLICA acontece via
-- uma view separada `finance_entries_public`, não pela tabela bruta).
create policy "finance_admin_write" on finance_entries
  for all using (current_user_role() = 'admin') with check (current_user_role() = 'admin');

create view finance_entries_public as
  select id, type, entry_date, description, category, amount, responsible, receipt_url
  from finance_entries;

-- Auditoria: só admin e gestão podem ler; gravação feita por trigger/serviço.
create policy "audit_read_admin_gestao" on audit_log
  for select using (current_user_role() in ('admin', 'gestao'));

-- Mensagens e sugestões: qualquer um pode inserir (formulário público),
-- só admin pode ler/gerenciar.
create policy "messages_insert_public" on messages for insert with check (true);
create policy "messages_admin_read" on messages for select using (current_user_role() = 'admin');

create policy "suggestions_insert_public" on suggestions for insert with check (true);
create policy "suggestions_admin_manage" on suggestions
  for update using (current_user_role() = 'admin');
create policy "suggestions_public_highlighted" on suggestions
  for select using (is_highlighted = true or current_user_role() = 'admin');

-- Votos individuais: leitura pública (transparência), escrita só admin.
create policy "vote_results_public_read" on vote_results for select using (true);
create policy "vote_results_admin_write" on vote_results
  for insert with check (current_user_role() = 'admin');
create policy "vote_results_admin_update" on vote_results
  for update using (current_user_role() = 'admin');

-- Posicionamento da gestão: leitura pública, escrita só pela própria gestão.
create policy "school_stance_public_read" on school_stances for select using (true);
create policy "school_stance_gestao_write" on school_stances
  for insert with check (current_user_role() = 'gestao');
create policy "school_stance_gestao_update" on school_stances
  for update using (current_user_role() = 'gestao');
