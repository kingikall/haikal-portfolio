import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { sessionClient, checkAdmin } from "../../../lib/supabase/admin-session";
import { cols, usable, type Snapshot } from "../../../lib/profile-data";
import { ProfileEditor } from "./editor";
import { deskStyle } from "../desk-style";
async function Panel() {
  await connection();
  const db = await sessionClient();
  if (!(await checkAdmin(db))) redirect("/admin/login");
  const { data, error } = await db
    .from("portfolio_entries")
    .select(cols)
    .eq("section", "profile")
    .in("slug", ["bio-live", "bio-draft"])
    .returns<Snapshot[]>();
  return (
    <section className="desk">
      <style>{deskStyle}</style>
      <a href="/admin">← Proyek</a>
      {error || !data?.every(usable) ? (
        <p role="alert">Profil gagal dimuat. Periksa instalasi 11B.</p>
      ) : (
        <ProfileEditor
          draft={data.find((r) => r.slug === "bio-draft")}
          live={data.find((r) => r.slug === "bio-live")}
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
