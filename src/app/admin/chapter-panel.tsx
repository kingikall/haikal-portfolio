import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { checkAdmin, sessionClient } from "../../lib/supabase/admin-session";
import { columns, type Kind, type Row, usable } from "../../lib/chapters";
import { deskStyle } from "./desk-style";
import { ChapterEditor } from "./chapter-editor";
async function Panel({ kind }: { kind: Kind }) {
  await connection();
  const db = await sessionClient();
  if (!(await checkAdmin(db))) redirect("/admin/login");
  const { data, error } = await db
    .from("portfolio_entries")
    .select(columns)
    .eq("section", kind)
    .in("slug", ["editor-live", "editor-draft"])
    .returns<Row[]>();
  return (
    <section className="desk">
      <style>{deskStyle}</style>
      <a href="/admin">← Admin</a>
      {error || !data?.every((r) => usable(kind, r)) ? (
        <p role="alert">Data gagal dimuat. Periksa koneksi dan format entri.</p>
      ) : (
        <ChapterEditor
          key={kind}
          kind={kind}
          draft={data.find((r) => r.slug === "editor-draft")}
          live={data.find((r) => r.slug === "editor-live")}
        />
      )}
    </section>
  );
}
export function ChapterPanel({ kind }: { kind: Kind }) {
  return (
    <Suspense fallback={<p>Memeriksa sesi…</p>}>
      <Panel kind={kind} />
    </Suspense>
  );
}
