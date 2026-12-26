"use server";
import { checkAdmin, sessionClient } from "../../../lib/supabase/admin-session";
import { revalidatePath } from "next/cache";
import {
  columns,
  type Contact,
  type Entry,
  type Channels,
  fields,
  unpack,
  issue,
} from "../../../lib/contact-data";
export async function saveContact(
  mode: "save" | "publish",
  draft: string,
  live: string,
  form: Contact,
) {
  const db = await sessionClient(true);
  if (!(await checkAdmin(db))) return { error: "Masuk kembali sebagai admin." };
  if (mode !== "save" && mode !== "publish")
    return { error: "Perintah tidak valid." };
  const published = mode === "publish";
  const conflict = {
    error: "Versi berubah. Salin perubahanmu dan muat ulang.",
  };
  let source = form;
  if (published) {
    const { data, error } = await db
      .from("portfolio_entries")
      .select(columns)
      .eq("section", "contact")
      .eq("slug", "channels-draft")
      .eq("published", false)
      .eq("revision", draft)
      .maybeSingle<Entry>();
    if (error || !data) return conflict;
    source = unpack(data);
  }
  const errorText = issue(source);
  if (errorText) return { error: errorText };
  const revision = crypto.randomUUID();
  const channels = Object.fromEntries(
    fields.map((k) => [k, source.channels[k]]),
  ) as Channels;
  const values = {
    revision,
    published,
    content_id: { channels, description: source.id.trim() },
    content_en: { description: source.en.trim() },
  };
  const slug = published ? "channels-live" : "channels-draft";
  const rev = published ? live : draft;
  const table = db.from("portfolio_entries");
  const q = rev
    ? table
        .update(values)
        .eq("section", "contact")
        .eq("slug", slug)
        .eq("revision", rev)
    : table.insert({ ...values, slug, section: "contact" });
  const { data, error } = await q.select("revision").maybeSingle();
  if (error && error.code !== "23505")
    return { error: "Gagal menyimpan. Periksa koneksi dan akses admin." };
  if (!data) return conflict;
  revalidatePath("/admin/kontak");
  if (published) revalidatePath("/");
  return { revision };
}
