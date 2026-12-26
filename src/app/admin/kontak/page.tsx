import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { checkAdmin, sessionClient } from "../../../lib/supabase/admin-session";
import { columns, type Entry, issue, unpack } from "../../../lib/contact-data";
import { deskStyle } from "../desk-style";
import { ContactEditor } from "./editor";
async function Panel() {
  await connection();
  const db = await sessionClient();
  if (!(await checkAdmin(db))) redirect("/admin/login");
  const { data, error } = await db
    .from("portfolio_entries")
    .select(columns)
    .eq("section", "contact")
    .in("slug", ["channels-draft", "channels-live"])
    .returns<Entry[]>();
  return (
    <section className="desk">
      <style>{deskStyle}</style>
      <a href="/admin">← Admin</a>
      {error || !data || data.some((r) => issue(unpack(r))) ? (
        <p role="alert">
          Data kontak gagal dimuat. Periksa koneksi dan format data.
        </p>
      ) : (
        <ContactEditor
          draft={data.find((r) => r.slug === "channels-draft")}
          live={data.find((r) => r.slug === "channels-live")}
        />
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
