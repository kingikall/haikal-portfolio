export const sections = [
  { key: "projects", title: "Proyek", path: "/admin/proyek" },
  { key: "profile", title: "Profil & keahlian", path: "/admin/profil" },
  { key: "experience", title: "Pengalaman", path: "/admin/pengalaman" },
  { key: "business", title: "Bisnis", path: "/admin/bisnis" },
  { key: "certificates", title: "Sertifikat", path: "/admin/sertifikat" },
  { key: "contact", title: "Kontak", path: "/admin/kontak" },
] as const;
export type RecordStatus = {
  section: string;
  slug: string;
  published: boolean;
};
function identity({ section, slug, published }: RecordStatus) {
  const state = published ? "live" : "draft";
  switch (section) {
    case "projects":
      return slug;
    case "certificates":
      return slug.startsWith(state + "-") ? slug.slice(state.length + 1) : null;
    case "contact":
      return slug === "channels-" + state ? "contact" : null;
    case "experience":
    case "business":
      return slug === "editor-" + state ? section : null;
    case "profile":
      return slug === "bio-" + state ? "profile" : null;
    default:
      return null;
  }
}
export function summarize(rows: RecordStatus[]) {
  return sections.map((s) => {
    const items = new Map<string, boolean>();
    for (const r of rows) {
      if (r.section !== s.key) continue;
      const key = identity(r);
      if (key) items.set(key, !!items.get(key) || r.published);
    }
    const live = Array.from(items.values()).filter(Boolean).length;
    return { ...s, live, drafts: items.size - live };
  });
}
