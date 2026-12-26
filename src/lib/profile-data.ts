import { profile } from "../messages/profile";
export type Bio = {
  first: string;
  last: string;
  caption: string;
  title: string[];
  bio: string[];
  facts: string[][];
  heading: string;
  rows: string[][];
};
export type Pair = { id: Bio; en: Bio };
export type Snapshot = {
  content_id: Bio;
  content_en: Bio;
  revision: string;
  has_cover: boolean;
  slug: string;
};
export const cols = "slug,content_id,content_en,revision,has_cover";
export function initial(): Pair {
  function make(locale: "id" | "en"): Bio {
    const { title, bio, facts, heading, rows } = profile[locale];
    return {
      first: "Raia Haikal",
      last: "Rabbani",
      caption: "Haikal Rabbani",
      title,
      bio,
      facts,
      heading,
      rows,
    };
  }
  return { id: make("id"), en: make("en") };
}
export function valid(b: Bio) {
  const text = (v: unknown, n = 140) =>
    typeof v === "string" && v.trim().length > 0 && v.length <= n;
  const group = (v: unknown, n: number) =>
    Array.isArray(v) &&
    v.length >= 1 &&
    v.length <= 12 &&
    v.every(
      (r) =>
        Array.isArray(r) &&
        r.length === n &&
        r.every((v, i) => text(v, i ? 500 : 70)),
    );
  return (
    b &&
    text(b.first, 45) &&
    text(b.last, 45) &&
    text(b.caption, 60) &&
    text(b.heading, 70) &&
    Array.isArray(b.title) &&
    b.title.length === 2 &&
    b.title.every((v) => text(v, 60)) &&
    Array.isArray(b.bio) &&
    b.bio.length >= 1 &&
    b.bio.length <= 6 &&
    b.bio.every((v) => text(v, 1200)) &&
    group(b.facts, 2) &&
    group(b.rows, 3)
  );
}
export function usable(row: Snapshot) {
  return row && valid(row.content_id) && valid(row.content_en);
}
