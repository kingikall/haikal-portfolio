-- Jalankan semuanya sekaligus. Semua perubahan tes dibatalkan.
begin;
do $$
declare
  owner_id uuid;
  other_id uuid := gen_random_uuid();
  probe text := 'test-' || gen_random_uuid()::text;
  n int;
begin
  select user_id into strict owner_id from public.portfolio_admins;
  if (select count(*) from public.portfolio_entries where section='projects'
      and slug in ('prianglab','myduit','seegloss')) <> 3 then
    raise exception 'Proyek belum lengkap. Periksa 03-projects.sql.';
  end if;
  perform set_config('request.jwt.claim.sub',owner_id::text,true);
  perform set_config('request.jwt.claims',json_build_object('sub',owner_id,'role','authenticated')::text,true);
  set local role authenticated;
  insert into public.portfolio_entries(section,slug,published,content_id,content_en)
    values ('projects',probe,false,'{"test":1}','{"test":1}'),
           ('projects',probe||'-live',true,'{"test":1}','{"test":1}');
  update public.portfolio_entries set position=2 where slug=probe;
  if not found then raise exception 'Admin gagal mengedit draf'; end if;
  reset role;
  perform set_config('request.jwt.claim.sub','',true);
  perform set_config('request.jwt.claims','{"role":"anon"}',true);
  set local role anon;
  if exists(select 1 from public.portfolio_entries where slug=probe)
    or not exists(select 1 from public.portfolio_entries where slug=probe||'-live')
    or has_table_privilege(current_user,'public.portfolio_admins','select')
    or has_table_privilege(current_user,'public.portfolio_entries','insert,update,delete,truncate')
    then raise exception 'Akses publik tidak sesuai'; end if;
  reset role;
  perform set_config('request.jwt.claim.sub',other_id::text,true);
  perform set_config('request.jwt.claims',json_build_object('sub',other_id,'role','authenticated')::text,true);
  set local role authenticated;
  if exists(select 1 from public.portfolio_admins)
    or exists(select 1 from public.portfolio_entries where slug=probe)
    or has_table_privilege(current_user,'public.portfolio_admins','insert,update,delete,truncate')
    then raise exception 'Akses akun biasa terlalu luas'; end if;
  begin
    insert into public.portfolio_entries(section,slug,content_id,content_en)
      values ('projects',probe||'-bad','{"test":1}','{"test":1}');
    raise exception 'Akun biasa bisa menulis';
  exception when insufficient_privilege then null;
  end;
  update public.portfolio_entries set published=false where slug=probe||'-live';
  if found then raise exception 'Akun biasa bisa mengubah konten'; end if;
  delete from public.portfolio_entries where slug=probe||'-live';
  if found then raise exception 'Akun biasa bisa menghapus konten'; end if;
  reset role;
  perform set_config('request.jwt.claim.sub',owner_id::text,true);
  perform set_config('request.jwt.claims',json_build_object('sub',owner_id,'role','authenticated')::text,true);
  set local role authenticated;
  delete from public.portfolio_entries where slug in (probe,probe||'-live');
  get diagnostics n = row_count;
  if n<>2 then raise exception 'Admin gagal menghapus konten uji'; end if;
  reset role;
end $$;
rollback;
select 'PASS 10A' as hasil;
