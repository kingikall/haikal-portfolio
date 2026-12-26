"use server";
import sharp from "sharp";
import { revalidatePath } from "next/cache";
import { sessionClient, checkAdmin } from "../../../lib/supabase/admin-session";
import { uuid, valid } from "../../../lib/certificate";
export async function updateCert(f: FormData): Promise<string> {
  const db = await sessionClient(true);
  if (!(await checkAdmin(db))) return "Sesi berakhir. Masuk kembali.";
  const get = (key: string) => String(f.get(key) ?? "").trim();
  const id = get("id") || crypto.randomUUID(),
    mode = get("mode"),
    d = get("draft"),
    l = get("live");
  if (!uuid.test(id) || !["save", "publish", "hide", "delete"].includes(mode))
    return "Perintah tidak valid.";
  const draft = "draft-" + id,
    live = "live-" + id,
    section = "certificates";
  const table = () => db.from("portfolio_entries");
  const stale = "Data berubah. Muat ulang sebelum mencoba lagi.";
  const fail = "Gagal menyimpan. Periksa koneksi dan akses admin.";
  const rev = crypto.randomUUID();
  if (mode === "hide" || mode === "delete") {
    const hide = mode === "hide";
    if (!hide) {
      const { data, error } = await table()
        .select("revision")
        .eq("section", section)
        .eq("slug", live)
        .maybeSingle();
      if (error || data) return "Tarik versi publik terlebih dahulu.";
    }
    const { data, error } = await table()
      .delete()
      .eq("section", section)
      .eq("slug", hide ? live : draft)
      .eq("revision", hide ? l : d)
      .select("revision")
      .maybeSingle();
    if (error) return fail;
    if (!data) return stale;
  } else {
    const publish = mode === "publish";
    let values;
    if (publish) {
      const { data, error } = await table()
        .select("slug,revision,position,content_id,content_en,published,has_cover,cover_webp")
        .eq("section", section)
        .eq("slug", draft)
        .eq("revision", d)
        .eq("published", false)
        .maybeSingle();
      if (error || !data || !valid(data) || !data.cover_webp) return stale;
      values = {
        content_id: data.content_id,
        content_en: data.content_en,
        position: data.position,
        cover_webp: data.cover_webp,
      };
    } else {
      const title = get("title"),
        issuer = get("issuer"),
        year = get("year"),
        english = get("english") || title;
      if (
        !title ||
        !issuer ||
        Math.max(title.length, issuer.length, english.length) > 150 ||
        !/^\d{4}$/.test(year) ||
        !/^\d{1,4}$/.test(get("position"))
      )
        return "Isi judul, penerbit, tahun empat digit dan urutan 0–9999.";
      const file = f.get("image");
      let cover_webp: string | undefined;
      if (file instanceof File && file.size) {
        if (file.size > 800 * 1024) return "Gambar maksimal 800 KB.";
        try {
          const raw = Buffer.from(await file.arrayBuffer());
          if (!/^(ffd8ff|89504e47|52494646)/.test(raw.toString("hex", 0, 4)))
            return "Format gambar tidak sesuai.";
          const input = sharp(raw, { limitInputPixels: 16000000 });
          const meta = await input.metadata();
          if (
            !["jpeg", "png", "webp"].includes(meta.format) ||
            (meta.pages ?? 1) > 1
          )
            return "Pilih gambar statis JPG, PNG atau WebP.";
          for (const [size, quality] of [
            [2000, 90],
            [1800, 82],
            [1500, 76],
            [1200, 70],
          ]) {
            cover_webp = (
              await input
                .clone()
                .rotate()
                .resize(size, size, { fit: "inside", withoutEnlargement: true })
                .webp({ quality })
                .toBuffer()
            ).toString("base64");
            if (cover_webp.length <= 410000) break;
          }
          if (!cover_webp || cover_webp.length > 410000)
            return "Gambar terlalu besar setelah kompresi.";
        } catch {
          return "Gambar rusak atau melebihi 16 megapiksel.";
        }
      } else if (!d) return "Pilih gambar sertifikat.";
      values = {
        content_id: { title, issuer, year },
        content_en: { title: english },
        position: Number(get("position")),
        ...(cover_webp ? { cover_webp } : {}),
      };
    }
    const expected = publish ? l : d,
      slug = publish ? live : draft;
    const payload = { ...values, published: publish, revision: rev };
    const query = expected
      ? table()
          .update(payload)
          .eq("section", section)
          .eq("slug", slug)
          .eq("revision", expected)
      : table().insert({ ...payload, section, slug });
    const { data, error } = await query.select("revision").maybeSingle();
    if (error && error.code !== "23505") return fail;
    if (!data) return stale;
  }
  revalidatePath("/admin/sertifikat");
  if (mode === "publish" || mode === "hide") revalidatePath("/");
  return "";
}
