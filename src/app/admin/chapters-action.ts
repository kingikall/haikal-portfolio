"use server";
import { revalidatePath } from "next/cache";
import { checkAdmin, sessionClient } from "../../lib/supabase/admin-session";
import {
  type Kind,
  type Row,
  problem,
  usable,
  columns,
} from "../../lib/chapters";
export async function saveChapter(
  kind: Kind,
  mode: "save" | "publish",
  draft: string,
  live: string,
  raw: string,
) {
  const db = await sessionClient(true);
  if (!(await checkAdmin(db)))
    return { error: "Masuk kembali untuk melanjutkan." };
  if (
    !["business", "experience"].includes(kind) ||
    !["save", "publish"].includes(mode)
  )
    return { error: "Perintah tidak valid." };
  const stale = { error: "Versi berubah. Salin perubahanmu dan muat ulang." };
  const published = mode === "publish";
  const slug = published ? "editor-live" : "editor-draft";
  const revision = crypto.randomUUID();
  let source: Row;
  if (published) {
    const { data, error } = await db
      .from("portfolio_entries")
      .select(columns)
      .eq("section", kind)
      .eq("slug", "editor-draft")
      .eq("published", false)
      .eq("revision", draft)
      .maybeSingle<Row>();
    if (error || !data || !usable(kind, data)) return stale;
    source = data;
  } else {
    if (typeof raw !== "string" || raw.length > 125000)
      return { error: "Teks terlalu panjang." };
    try {
      source = JSON.parse(raw);
    } catch {
      return { error: "Format tidak valid." };
    }
    for (const l of ["content_id", "content_en"] as const) {
      const message = problem(kind, source?.[l]);
      if (message)
        return { error: (l === "content_id" ? "ID · " : "EN · ") + message };
    }
    if (!usable(kind, source))
      return { error: "Jumlah baris dua bahasa harus sama." };
  }
  const values = {
    revision,
    published,
    content_id: { groups: source.content_id.groups },
    content_en: { groups: source.content_en.groups },
  };
  const expected = published ? live : draft;
  const table = db.from("portfolio_entries");
  const q = expected
    ? table
        .update(values)
        .eq("section", kind)
        .eq("slug", slug)
        .eq("revision", expected)
    : table.insert({ ...values, section: kind, slug });
  const { data, error } = await q.select("revision").maybeSingle();
  if (error && error.code !== "23505")
    return { error: "Gagal menyimpan. Periksa koneksi atau akses admin." };
  if (!data) return stale;
  revalidatePath(kind === "business" ? "/admin/bisnis" : "/admin/pengalaman");
  if (published) revalidatePath("/");
  return { revision };
}
