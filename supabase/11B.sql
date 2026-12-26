begin;
alter table public.portfolio_entries
  add column if not exists revision uuid not null default gen_random_uuid(),
  add column if not exists cover_webp text check (octet_length(cover_webp)<=410000),
  add column if not exists has_cover boolean generated always as (cover_webp is not null) stored;
notify pgrst, 'reload schema';
commit;
select 'PASS 11B' as hasil, count(*) as jumlah_proyek from public.portfolio_entries where section='projects';
