export const fields = {
  name: "Nama proyek",
  category: "Kategori",
  role: "Peran",
  field: "Bidang",
  detail: "Label detail",
  lead: "Ringkasan",
  context: "Tantangan",
  approach: "Pendekatan",
  tags: "Tag (pisahkan dengan koma)",
};
export type Key = keyof typeof fields;
export const keys = Object.keys(fields) as Key[];
export type Story = Record<Exclude<Key, "tags">, string> & { tags: string[] };
export type Entry = {
  revision: string;
  has_cover: boolean;
  slug: string;
  published: boolean;
  content_id: Story;
  content_en: Story;
};
export const columns =
  "revision,has_cover,slug,published,content_id,content_en";
export function isEntry(item: Entry) {
  return (
    typeof item.slug === "string" &&
    typeof item.published === "boolean" &&
    [item.content_id, item.content_en].every(
      (story) =>
        story &&
        keys.every((k) =>
          k === "tags"
            ? Array.isArray(story.tags) &&
              story.tags.every((t) => typeof t === "string")
            : typeof story[k] === "string",
        ),
    )
  );
}
