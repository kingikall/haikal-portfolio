"use server";
import sharp from "sharp";
import { revalidatePath } from "next/cache";
import { sessionClient, checkAdmin } from "../../../lib/supabase/admin-session";
import { valid, usable, type Pair } from "../../../lib/profile-data";

export async function changeProfile(form: FormData) {
  const db = await sessionClient(true);
  if (!(await checkAdmin(db))) return "Sesi berakhir. Masuk kembali.";
  const intent = form.get("intent");
  const publish = intent === "publish";
  if (!publish && intent !== "save") return "Perintah tidak dikenal.";
  const draft = String(form.get("draft") || "");
  const live = String(form.get("live") || "");
  const stale = "Versi sudah berubah. Salin teksmu lalu muat ulang.";
  const revision = crypto.randomUUID();
  let values;
  if (publish) {
    const { data, error } = await db
      .from("portfolio_entries")
      .select("content_id,content_en,cover_webp,slug,revision,has_cover")
      .eq("section", "profile")
      .eq("slug", "bio-draft")
      .eq("published", false)
      .eq("revision", draft)
      .maybeSingle();
    if (error || !data || !usable(data)) return stale;
    values = {
      revision,
      published: true,
      content_id: data.content_id,
      content_en: data.content_en,
      cover_webp: data.cover_webp,
    };
  } else {
    const raw = form.get("text");
    if (typeof raw !== "string" || raw.length > 65000)
      return "Teks terlalu panjang.";
    let pair: Pair;
    try {
      pair = JSON.parse(raw);
    } catch {
      return "Format profil tidak valid.";
    }
    for (const locale of ["id", "en"] as const)
      if (!valid(pair?.[locale]))
        return (
          "Periksa kolom kosong atau terlalu panjang pada tab " +
          locale.toUpperCase() +
          "."
        );
    const photo = form.get("photo");
    let cover_webp: string | null | undefined = form.has("reset")
      ? null
      : undefined;
    if (photo instanceof File && photo.size) {
      if (photo.size > 650 * 1024) return "Foto maksimal 650 KB.";
      try {
        const bytes = Buffer.from(await photo.arrayBuffer());
        if (!/^(ffd8ff|89504e47|52494646)/.test(bytes.toString("hex", 0, 4)))
          return "Gunakan JPG, PNG, atau WebP.";
        const image = sharp(bytes, { limitInputPixels: 16000000 });
        const meta = await image.metadata();
        if (
          !["jpeg", "png", "webp"].includes(meta.format) ||
          (meta.pages ?? 1) > 1
        )
          return "Pilih foto statis.";
        cover_webp = (
          await image
            .rotate()
            .resize(960, 1200, { fit: "inside", withoutEnlargement: true })
            .webp({ quality: 82 })
            .toBuffer()
        ).toString("base64");
        if (cover_webp.length > 410000)
          return "Kurangi resolusi foto lalu coba lagi.";
      } catch {
        return "Foto tidak terbaca atau lebih dari 16 megapiksel.";
      }
    }
    values = {
      revision,
      published: false,
      content_id: pair.id,
      content_en: pair.en,
      ...(cover_webp !== undefined ? { cover_webp } : {}),
    };
  }
  const slug = publish ? "bio-live" : "bio-draft";
  const expected = publish ? live : draft;
  const table = db.from("portfolio_entries");
  const query = expected
    ? table
        .update(values)
        .eq("section", "profile")
        .eq("slug", slug)
        .eq("revision", expected)
    : table.insert({ ...values, section: "profile", slug });
  const { data, error } = await query.select("revision").maybeSingle();
  if (error && error.code !== "23505")
    return "Gagal menyimpan. Periksa koneksi dan kolom database 11B.";
  if (!data) return stale;
  revalidatePath("/admin/profil");
  if (publish) revalidatePath("/");
  return "";
}
