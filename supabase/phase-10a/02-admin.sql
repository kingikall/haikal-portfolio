-- Ganti GANTI_DENGAN_UID dengan UUID akunmu dari Authentication > Users.
-- Jangan gunakan email, API key, atau password.
do $$
declare owner_id uuid := 'GANTI_DENGAN_UID';
begin
  if not exists (select 1 from auth.users where id=owner_id and email_confirmed_at is not null) then
    raise exception 'UID tidak ditemukan atau email belum dikonfirmasi';
  end if;
  if exists(select 1 from public.portfolio_admins where user_id<>owner_id) then
    raise exception 'Admin lain sudah terdaftar. Periksa proyek dan UID.';
  end if;
  insert into public.portfolio_admins(user_id) values (owner_id) on conflict do nothing;
end $$;
select count(*) as admin_count from public.portfolio_admins;
