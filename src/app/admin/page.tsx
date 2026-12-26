import { connection } from "next/server";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { sessionClient, checkAdmin } from "../../lib/supabase/admin-session";
import { summarize, type RecordStatus } from "./sections";
type Props = { searchParams: Promise<{ logout?: string }> };
async function Overview({ searchParams }: Props) {
  await connection();
  const db = await sessionClient();
  if (!(await checkAdmin(db))) redirect("/admin/login");
  const { data, error, count } = await db
    .from("portfolio_entries")
    .select("section,slug,published", { count: "exact" })
    .abortSignal(AbortSignal.timeout(8000))
    .returns<RecordStatus[]>();
  const failed = error || !data || (count !== null && count !== data.length);
  const list = summarize(data ?? []);
  const live = list.reduce((n, v) => n + v.live, 0);
  const drafts = list.reduce((n, v) => n + v.drafts, 0);
  const total = live + drafts;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <section className="desk studio-overview">
      {(await searchParams).logout === "failed" && (
        <p role="alert">Gagal keluar. Coba lagi.</p>
      )}
      <div className="studio-heading">
        <div>
          <small>Portofolio / Admin</small>
          <h1>
            Ringkasan<span>.</span>
          </h1>
        </div>
        <a href="/admin/proyek" className="studio-go">
          Kelola proyek <ArrowUpRight size={17} />
        </a>
      </div>
      {failed ? (
        <div role="alert">
          Statistik belum bisa dimuat lengkap. <a href="/admin">Muat ulang ↗</a>
        </div>
      ) : (
        <>
          <dl className="studio-stats">
            {[
              ["Total entri", total],
              ["Terbit", live],
              ["Hanya draf", drafts],
            ].map(([label, n]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{pad(Number(n))}</dd>
              </div>
            ))}
          </dl>
          <div className="studio-rule" aria-hidden="true">
            <div style={{ width: (total ? (100 * live) / total : 0) + "%" }} />
          </div>
          <h2>Kelola konten</h2>
          <div className="studio-row studio-label">
            <div>Bagian</div>
            <div>Terbit</div>
            <div>Hanya draf</div>
          </div>
          {list.map((s, i) => (
            <a className="studio-row" href={s.path} key={s.key}>
              <div>
                <i aria-hidden="true">{pad(i + 1)}</i>
                {s.title}
              </div>
              <div>
                <span className="studio-sr">Terbit </span>
                {s.live}
              </div>
              <div>
                <span className="studio-sr">Hanya draf </span>
                {s.drafts}
              </div>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          ))}
          <p className="studio-note">
            Setiap proyek dan sertifikat dihitung satu per satu. Profil,
            pengalaman, bisnis, dan kontak masing-masing dihitung sebagai satu
            entri. Konten lokal di luar database tidak dihitung.
          </p>
        </>
      )}
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Suspense fallback={<p>Memuat ringkasan…</p>}>
      <Overview {...props} />
    </Suspense>
  );
}
