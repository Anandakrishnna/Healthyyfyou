-- ALOHA Phase 1 Initial Schema
-- Follows Supabase & Postgres best practices:
-- - pgvector installed in `extensions` schema
-- - bigint IDENTITY primary keys + indexed foreign keys
-- - timestamptz everywhere, text instead of varchar(n)
-- - RLS enabled on all public tables (server-only access via service_role)

create extension if not exists vector with schema extensions;

-- 1. RAG Knowledge Base: New India Assurance policy fact-sheet chunks
create table if not exists public.policy_chunks (
  id bigint generated always as identity primary key,
  chunk_key text unique not null,
  product_slug text not null,
  product_name text not null,
  uin text,
  section_title text not null,
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  embedding extensions.vector(1024) not null,
  created_at timestamptz not null default now()
);

create index if not exists policy_chunks_product_slug_idx
  on public.policy_chunks (product_slug);

create index if not exists policy_chunks_embedding_hnsw_idx
  on public.policy_chunks
  using hnsw (embedding extensions.vector_cosine_ops);

-- Semantic search RPC (SECURITY INVOKER respects caller permissions)
create or replace function public.match_policy_chunks (
  query_embedding extensions.vector(1024),
  match_threshold float default 0.35,
  match_count int default 6,
  filter_product_slug text default null
)
returns table (
  id bigint,
  product_slug text,
  product_name text,
  uin text,
  section_title text,
  content text,
  metadata jsonb,
  similarity float
)
language sql
stable
security invoker
set search_path = public, extensions
as $$
  select
    pc.id,
    pc.product_slug,
    pc.product_name,
    pc.uin,
    pc.section_title,
    pc.content,
    pc.metadata,
    1 - (pc.embedding <=> query_embedding) as similarity
  from public.policy_chunks pc
  where (filter_product_slug is null or pc.product_slug = filter_product_slug)
    and (pc.embedding <=> query_embedding) < (1 - match_threshold)
  order by pc.embedding <=> query_embedding asc
  limit least(match_count, 50);
$$;

-- 2. MitramAI Chat Sessions (public_id is exposed to frontend; id is sequential PK)
create table if not exists public.chat_sessions (
  id bigint generated always as identity primary key,
  public_id uuid unique not null default gen_random_uuid(),
  started_at timestamptz not null default now(),
  step_reached smallint not null default 1 check (step_reached between 1 and 7),
  recommended_products text[] not null default '{}',
  user_profile jsonb not null default '{}'::jsonb,
  converted_to_lead boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists chat_sessions_created_at_idx
  on public.chat_sessions (created_at desc);

-- 3. Chat Messages (DPDP-compliant session log retention)
create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  session_id bigint not null references public.chat_sessions(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  retrieved_chunk_ids bigint[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_session_created_idx
  on public.chat_messages (session_id, created_at asc);

-- 4. Qualified Leads (handed off to licensed IRDAI Web Aggregator partner)
create table if not exists public.leads (
  id bigint generated always as identity primary key,
  session_id bigint references public.chat_sessions(id) on delete set null,
  name text not null,
  phone text not null,
  age smallint not null check (age between 18 and 110),
  city text not null,
  product_interest text not null,
  dpdp_consent_at timestamptz not null,
  partner_notified_at timestamptz,
  status text not null default 'new' check (status in ('new', 'contacted', 'issued', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists leads_session_id_idx
  on public.leads (session_id);

create index if not exists leads_status_created_idx
  on public.leads (status, created_at desc);

-- 5. Phase 1 Funnel & Honest-Tradeoff Analytics Events
create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  session_id bigint references public.chat_sessions(id) on delete set null,
  event_name text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists analytics_events_session_id_idx
  on public.analytics_events (session_id);

create index if not exists analytics_events_name_created_idx
  on public.analytics_events (event_name, created_at desc);

-- 6. Phase 1 Metrics View (security_invoker = true so RLS applies)
create or replace view public.phase1_funnel_metrics
with (security_invoker = true) as
select
  count(distinct cs.id) as total_sessions,
  count(distinct cs.id) filter (where cs.step_reached >= 5) as sessions_reached_take_plan,
  count(distinct l.id) as total_leads_handed_to_partner,
  count(distinct l.id) filter (where l.status = 'issued') as total_issued_policies
from public.chat_sessions cs
left join public.leads l on l.session_id = cs.id;

-- 7. Row Level Security (strict server-side access via Django service_role)
alter table public.policy_chunks enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;
alter table public.leads enable row level security;
alter table public.analytics_events enable row level security;

revoke all on table public.policy_chunks from anon, authenticated;
revoke all on table public.chat_sessions from anon, authenticated;
revoke all on table public.chat_messages from anon, authenticated;
revoke all on table public.leads from anon, authenticated;
revoke all on table public.analytics_events from anon, authenticated;
revoke all on table public.phase1_funnel_metrics from anon, authenticated;
