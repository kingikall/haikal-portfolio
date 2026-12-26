"use server";
import sharp from "sharp";
import { checkAdmin, sessionClient } from "../../lib/supabase/admin-session";
import { keys, type Story } from "../../lib/project-entry";
import { revalidatePath } from "next/cache";
function read(form: FormData, locale: string) {
  const story: Story = {
    name: "",
    category: "",
    role: "",
    field: "",
    detail: "",
    lead: "",
    context: "",
    approach: "",
    tags: [],
  };
  for (const key of keys) {
    const value = form.get(locale + "-" + key);
    if (typeof value !== "string" || !value.trim() || value.length > 3000)
      return null;
    if (key === "tags") {
      story.tags = value
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (!story.tags.length) return null;
    } else story[key] = value.trim();
  }
  return story;
}
export async function saveProject(form: FormData) {
  const client = await sessionClient(true);
  if (!(await checkAdmin(client)))
    return "Sesi atau akses admin tidak valid. Masuk lagi.";
  const slug = String(form.get("slug") ?? "").trim();
  const mode = form.get("mode"),
    revision = String(form.get("revision") ?? "");
  const create = revision === "new";
  if (
    !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
    slug.length > 68 ||
    (!create && !/^[a-f0-9-]{36}$/.test(revision))
  )
    return "Periksa slug dan versi proyek.";
  const db = client.from("portfolio_entries");
  const conflict =
    "Data sudah berubah atau tidak ditemukan. Muat ulang sebelum mencoba lagi.";
  if (mode === "delete") {
    if (create || form.get("confirm") !== slug)
      return "Konfirmasi tidak sesuai.";
    const { data, error } = await db
      .delete()
      .eq("section", "projects")
      .eq("slug", slug)
      .eq("published", false)
      .eq("revision", revision)
      .select("slug")
      .maybeSingle();
    if (error || !data) return conflict;
    revalidatePath("/admin");
    revalidatePath("/admin/proyek");
    return "";
  }
  if (mode !== "draft" && mode !== "live") return "Pilihan tidak valid.";
  const content_id = read(form, "id"),
    content_en = read(form, "en");
  if (!content_id || !content_en)
    return "Lengkapi kedua bahasa dan isi minimal satu tag. Maksimal 3.000 karakter per kolom.";
  const file = form.get("cover");
  let cover_webp: string | null | undefined = form.has("reset-cover")
    ? null
    : undefined;
  if (file instanceof File && file.size) {
    if (file.size > 650 * 1024) return "Maksimal 650 KB.";
    try {
      const buffer = Buffer.from(await file.arrayBuffer());
      if (
        !["89504e47", "ffd8ff", "52494646"].some((sig) =>
          buffer.toString("hex", 0, 4).startsWith(sig),
        )
      )
        return "Format gambar tidak didukung.";
      const img = sharp(buffer, { limitInputPixels: 16000000 });
      const info = await img.metadata();
      if (
        !["webp", "png", "jpeg"].includes(info.format) ||
        (info.pages ?? 1) > 1
      )
        return "Gunakan JPG, PNG atau WebP statis.";
      cover_webp = (
        await img
          .rotate()
          .resize({
            width: 1440,
            height: 1080,
            fit: "inside",
            withoutEnlargement: true,
          })
          .webp({ quality: 82 })
          .toBuffer()
      ).toString("base64");
      if (cover_webp.length > 410000)
        return "Gambar masih terlalu besar. Kurangi resolusi dan coba lagi.";
    } catch {
      return "Gambar tidak dapat dibaca. Pilih gambar lain.";
    }
  }
  const values = {
    content_id,
    content_en,
    published: mode === "live",
    revision: crypto.randomUUID(),
    ...(cover_webp !== undefined ? { cover_webp } : {}),
  };
  const query = create
    ? db.insert({ ...values, slug, section: "projects", position: 100 })
    : db
        .update(values)
        .eq("section", "projects")
        .eq("slug", slug)
        .eq("revision", revision);
  const { data, error } = await query.select("slug").maybeSingle();
  if (error?.code === "23505") return "Slug sudah dipakai. Pilih slug lain.";
  if (error || !data) return conflict;
  revalidatePath("/admin");
  revalidatePath("/admin/proyek");
  return "";
}
