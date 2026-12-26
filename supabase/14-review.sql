-- Pemeriksaan baca saja untuk skema portofolio Phase 10A.
-- Jalankan seluruh file di SQL Editor. Hasil tidak memuat isi draf atau ID admin.
begin transaction read only;
select c.relname as tabel, c.relrowsecurity as rls_aktif,
  has_table_privilege('anon',c.oid,'SELECT') as anon_baca,
  has_table_privilege('anon',c.oid,'INSERT,UPDATE,DELETE,TRUNCATE') as anon_tulis,
  has_table_privilege('authenticated',c.oid,'TRUNCATE') as pengguna_truncate,
  (select count(*) from public.portfolio_admins) as jumlah_admin,
  (select jsonb_agg(jsonb_build_object('nama',p.policyname,'aksi',p.cmd,'role',p.roles,
    'using',p.qual,'check',p.with_check) order by p.policyname)
   from pg_policies p where p.schemaname='public' and p.tablename=c.relname) as kebijakan
from pg_class c
where c.relnamespace='public'::regnamespace
and c.relname in ('portfolio_admins','portfolio_entries') and c.relkind='r'
order by c.relname;
rollback;
