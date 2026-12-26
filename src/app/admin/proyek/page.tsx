import { connection } from "next/server";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { checkAdmin, sessionClient } from "../../../lib/supabase/admin-session";
import { columns, isEntry, type Entry } from "../../../lib/project-entry";
import { ProjectDesk } from "../project-desk";

import { deskStyle } from "../desk-style";
type Props = { searchParams: Promise<{ logout?: string }> };
async function Overview({ searchParams }: Props) {
  await connection();
  const client = await sessionClient();
  if (!(await checkAdmin(client))) redirect("/admin/login");
  const { data, error } = await client
    .from("portfolio_entries")
    .select(columns)
    .eq("section", "projects")
    .order("position")
    .order("slug")
    .returns<Entry[]>();
  return (
    <section className="desk">
      <style>{deskStyle}</style>
      <div className="d-top">
        <div>
          <small>Portofolio / Admin</small>
          <h1>
            Proyek<span>.</span>
          </h1>
        </div>
      </div>
      {(await searchParams).logout === "failed" && (
        <p role="alert">Gagal keluar. Coba lagi.</p>
      )}
      {error || !data?.every(isEntry) ? (
        <p role="alert">Periksa akses database dan format data proyek 10A.</p>
      ) : (
        <ProjectDesk entries={data} />
      )}
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Suspense fallback={<p>Memeriksa akses…</p>}>
      <Overview {...props} />
    </Suspense>
  );
}
