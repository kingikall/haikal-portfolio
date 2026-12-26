import { connection } from "next/server";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { sessionClient, checkAdmin } from "../../../lib/supabase/admin-session";
import { columns, valid, type Cert } from "../../../lib/certificate";
import { deskStyle } from "../desk-style";
import { LibraryEditor } from "./editor";
async function Panel() {
  await connection();
  const db = await sessionClient();
  if (!(await checkAdmin(db))) redirect("/admin/login");
  const { data, error } = await db
    .from("portfolio_entries")
    .select(columns)
    .eq("section", "certificates")
    .order("position")
    .order("slug")
    .returns<Cert[]>();
  return (
    <section className="desk">
      <style>{deskStyle}</style>
      <a href="/admin">← Admin</a>
      {error || !data ? (
        <p role="alert">Sertifikat gagal dimuat.</p>
      ) : (
        <LibraryEditor rows={data.filter(valid)} />
      )}
    </section>
  );
}
export default function Page() {
  return (
    <Suspense fallback={<p>Memeriksa sesi…</p>}>
      <Panel />
    </Suspense>
  );
}
