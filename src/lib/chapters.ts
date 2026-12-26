import { journey } from "../config/journey";
import { achievements, products } from "../config/business";
import { highlights, stories, localLabel } from "../messages/highlights";
export type Kind = "experience" | "business";
export type Data = { groups: string[][][] };
export type Row = {
  content_id: Data;
  content_en: Data;
  revision: string;
  slug: string;
};
export const columns = "content_id,content_en,revision,slug";
type Group = { name: string; max: number; fields: [string, number][] };
export const schema: Record<Kind, Group[]> = {
  experience: [
    {
      name: "Riwayat",
      max: 20,
      fields: [
        ["Periode", 45],
        ["Kategori", 50],
        ["Judul", 100],
        ["Peran", 130],
        ["Ringkasan", 600],
        ["Cerita lengkap", 1600],
      ],
    },
  ],
  business: [
    {
      name: "Narasi",
      max: 1,
      fields: [
        ["Tentang PRIANGLAB", 800],
        ["Catatan capaian", 400],
        ["Tentang SEEGLOSS", 800],
      ],
    },
    {
      name: "Capaian PRIANGLAB",
      max: 3,
      fields: [
        ["Label", 90],
        ["Angka", 9],
        ["Awalan (opsional)", 8],
        ["Akhiran (opsional)", 12],
      ],
    },
    {
      name: "Produk SEEGLOSS",
      max: 12,
      fields: [
        ["Nama produk", 70],
        ["Volume", 24],
        ["Kegunaan", 300],
      ],
    },
  ],
};
export function initial(kind: Kind, l: "id" | "en"): Data {
  const t = (s: string) => localLabel(s, l);
  const h = highlights[l];
  if (kind === "experience")
    return {
      groups: [
        journey.map((e) => {
          const v = l === "en" ? (stories[e.title] ?? e) : e;
          return [
            t(e.period),
            t(e.category),
            v.title,
            v.role,
            v.summary,
            v.detail,
          ];
        }),
      ],
    };
  return {
    groups: [
      [[h.shop, h.note, h.care]],
      achievements.map((a) => [
        t(a.label),
        a.value.toFixed(a.digits),
        a.prefix,
        t(a.suffix),
      ]),
      products.map((p) => [t(p.name), p.volume, t(p.use)]),
    ],
  };
}
export function problem(kind: Kind, d: Data) {
  const specs = schema[kind];
  if (!Array.isArray(d?.groups) || d.groups.length !== specs.length)
    return "Format tidak sesuai.";
  for (const [i, s] of specs.entries()) {
    const list = d.groups[i];
    if (!Array.isArray(list) || !list.length || list.length > s.max)
      return "Periksa jumlah entri " + s.name;
    for (const [j, r] of list.entries()) {
      if (!Array.isArray(r) || r.length !== s.fields.length)
        return "Format baris tidak sesuai.";
      for (const [k, [label, max]] of s.fields.entries()) {
        const v = r[k];
        if (
          typeof v !== "string" ||
          v.length > max ||
          (!label.includes("opsional") && !v.trim())
        )
          return s.name + " " + (j + 1) + " · Periksa " + label;
        if (label === "Angka" && !/^\d{1,9}([.,]\d{1,2})?$/.test(v))
          return "Gunakan angka seperti 5000 atau 4,9 tanpa pemisah ribuan.";
      }
    }
  }
  return "";
}
export function usable(kind: Kind, r: Row) {
  return (
    !!r &&
    !problem(kind, r.content_id) &&
    !problem(kind, r.content_en) &&
    r.content_id.groups.every(
      (g, i) => g.length === r.content_en.groups[i].length,
    )
  );
}
