-- Jalankan sekali di SQL Editor proyek Supabase yang dituju.
-- Sengaja berhenti jika tabel sudah ada agar kebijakan lama tidak tercampur.
begin;
create table public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);
create table public.portfolio_entries (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('profile','skills','projects','experience','business','certificates','contact')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  position integer not null default 0 check (position >= 0),
  published boolean not null default false,
  content_id jsonb not null check (jsonb_typeof(content_id) = 'object' and content_id <> '{}'::jsonb),
  content_en jsonb not null check (jsonb_typeof(content_en) = 'object' and content_en <> '{}'::jsonb),
  created_at timestamptz not null default now(),
  unique (section,slug)
);
alter table public.portfolio_admins enable row level security;
alter table public.portfolio_entries enable row level security;
revoke all on public.portfolio_admins, public.portfolio_entries from public, anon, authenticated;
grant select on public.portfolio_admins to authenticated;
grant select on public.portfolio_entries to anon, authenticated;
grant insert, update, delete on public.portfolio_entries to authenticated;
create policy admin_self on public.portfolio_admins for select to authenticated
  using (user_id = (select auth.uid()));
create policy published_read on public.portfolio_entries for select to anon, authenticated
  using (published);
create policy admin_manage on public.portfolio_entries for all to authenticated
  using (exists(select 1 from public.portfolio_admins where user_id = (select auth.uid())))
  with check (exists(select 1 from public.portfolio_admins where user_id = (select auth.uid())));
commit;
