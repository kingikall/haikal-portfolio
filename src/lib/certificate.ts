export type Cert = {
  slug: string;
  revision: string;
  position: number;
  content_id: { title: string; issuer: string; year: string };
  content_en: { title: string };
  published: boolean;
  has_cover: boolean;
};
export const columns =
  "slug,revision,position,content_id,content_en,published,has_cover";
export const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export function valid(r: Cert) {
  const t = (v: unknown) =>
    typeof v === "string" && !!v.trim() && v.length <= 150;
  return (
    r &&
    r.has_cover &&
    r.slug.startsWith(r.published ? "live-" : "draft-") &&
    uuid.test(r.slug.slice(r.slug.indexOf("-") + 1)) &&
    uuid.test(r.revision) &&
    t(r.content_id?.title) &&
    t(r.content_en?.title) &&
    t(r.content_id?.issuer) &&
    /^\d{4}$/.test(r.content_id.year)
  );
}
export function imageUrl(r: Cert) {
  return "/api/certificate?slug=" + r.slug + "&v=" + r.revision;
}
