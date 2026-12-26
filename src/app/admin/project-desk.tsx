"use client";
import { useState, useRef, useTransition } from "react";
import { fields, keys, type Entry } from "../../lib/project-entry";
import { saveProject } from "./save-project";
const empty = {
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
const blank: Entry = {
  revision: "new",
  has_cover: false,
  slug: "",
  published: false,
  content_id: empty,
  content_en: empty,
};
export function ProjectDesk({ entries }: { entries: Entry[] }) {
  const [selected, select] = useState<string | null>(null);
  const [lang, setLang] = useState("id");
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();
  const dirty = useRef(false);
  const [preview, setPreview] = useState("");
  const creating = selected === "";
  const current = creating ? blank : entries.find((p) => p.slug === selected);
  const live = entries.filter((p) => p.published).length;
  function open(slug: string | null) {
    if (
      pending ||
      (dirty.current && !window.confirm("Buang perubahan yang belum disimpan?"))
    )
      return;
    dirty.current = false;
    select(slug);
    setPreview("");
    setLang("id");
    setNotice("");
  }
  return (
    <>
      <div className="d-bar">
        <span>
          {entries.length} proyek &nbsp; / &nbsp; {live} terbit &nbsp; / &nbsp;{" "}
          {entries.length - live} draf
        </span>
        {!current && (
          <button className="d-new" onClick={() => open("")}>
            + Tambah proyek
          </button>
        )}
        <a href="/#projects" target="_blank" rel="noopener noreferrer">
          Lihat galeri ↗︎
        </a>
      </div>
      <div role="status">{!current && notice}</div>
      {current ? (
        <form
          key={current.slug}
          className="d-edit"
          onChange={() => {
            dirty.current = true;
            setNotice("");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            if (pending) return;
            const form = new FormData(e.currentTarget);
            const mode = (e.nativeEvent as SubmitEvent).submitter?.getAttribute(
              "value",
            );
            if (!mode) return;
            const file = form.get("cover");
            if (file instanceof File && file.size > 650 * 1024) {
              setNotice("Maksimal 650 KB.");
              return;
            }
            if (mode === "delete") {
              const confirmation = window.prompt(
                "Hapus permanen proyek dan sampul unggahannya? Ketik " +
                  current.slug +
                  " untuk melanjutkan.",
              );
              if (confirmation !== current.slug) {
                if (confirmation !== null)
                  setNotice("Slug tidak cocok, penghapusan dibatalkan.");
                return;
              }
              form.set("confirm", confirmation);
              form.delete("cover");
            }
            if (
              (mode === "live" || current.published) &&
              !window.confirm(
                mode === "live"
                  ? "Simpan dan tampilkan kedua bahasa di galeri publik?"
                  : "Simpan sebagai draf dan sembunyikan dari galeri publik?",
              )
            )
              return;
            form.set("mode", mode);
            start(async () => {
              try {
                const error = await saveProject(form);
                if (error) {
                  setNotice(error);
                  return;
                }
                dirty.current = false;
                select(null);
                setNotice(
                  mode === "delete"
                    ? "Proyek dihapus."
                    : String(form.get("id-name")) +
                        (mode === "live"
                          ? " sudah terbit."
                          : " disimpan sebagai draf."),
                );
              } catch {
                setNotice(
                  "Penyimpanan belum terkonfirmasi. Cek koneksi dan status proyek.",
                );
              }
            });
          }}
        >
          <input type="hidden" name="revision" value={current.revision} />
          {!creating && (
            <input type="hidden" name="slug" value={current.slug} />
          )}
          <input
            type="hidden"
            name="previous"
            value={String(current.published)}
          />
          <div className="d-bar">
            <button type="button" disabled={pending} onClick={() => open(null)}>
              ← Daftar proyek
            </button>
            <b>{creating ? "Proyek baru" : current.slug}</b>
          </div>
          <fieldset disabled={pending}>
            {creating && (
              <label>
                Slug permanen
                <input
                  name="slug"
                  required
                  maxLength={68}
                  placeholder="contoh-proyek"
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                />
              </label>
            )}
            <div className="d-cover">
              <div
                style={{
                  backgroundImage: preview
                    ? "url(" + preview + ")"
                    : current.has_cover
                      ? "url(/api/project-cover?preview=1&v=" +
                        current.revision +
                        ")"
                      : "none",
                }}
              >
                {!preview && !current.has_cover && "Sampul bawaan"}
              </div>
              <div>
                <label>
                  Sampul baru
                  <input
                    name="cover"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => {
                      const input = e.currentTarget;
                      const file = input.files?.[0];
                      setPreview("");
                      if (!file) return;
                      if (file.size > 650 * 1024) {
                        input.setCustomValidity("Maksimal 650 KB");
                        input.reportValidity();
                        input.value = "";
                        input.setCustomValidity("");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (input.files?.[0] === file)
                          setPreview(String(reader.result));
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>
                <p>JPG, PNG, WebP · Maks. 650 KB</p>
                {current.has_cover && !preview && (
                  <label>
                    <input type="checkbox" name="reset-cover" /> Hapus sampul
                    unggahan
                  </label>
                )}
              </div>
            </div>
            <div className="d-tabs">
              {["id", "en"].map((l) => (
                <button
                  type="button"
                  key={l}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                >
                  {l === "id" ? "Indonesia" : "English"}
                </button>
              ))}
            </div>
            {(["id", "en"] as const).map((l) => (
              <div hidden={lang !== l} key={l}>
                <div className="d-fields">
                  {keys.map((k) => {
                    const value =
                      current[l === "id" ? "content_id" : "content_en"][k];
                    const props = {
                      name: l + "-" + k,
                      lang: l,
                      maxLength: 3000,
                      defaultValue: Array.isArray(value)
                        ? value.join(", ")
                        : value,
                    };
                    const long = ["lead", "context", "approach"].includes(k);
                    return (
                      <label key={k} className={long ? "wide" : ""}>
                        {fields[k]}
                        {long ? (
                          <textarea {...props} rows={4} />
                        ) : (
                          <input {...props} />
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="d-actions">
              <button value="draft" type="submit">
                {current.published ? "Kembalikan ke draf" : "Simpan draf"}
              </button>
              <button value="live" type="submit">
                {current.published ? "Perbarui di galeri" : "Terbitkan"}
              </button>
            </div>
            <p role="status">{pending ? "Menyimpan…" : notice}</p>
            {!creating && !current.published && (
              <button type="submit" value="delete" className="d-delete">
                Hapus draf permanen
              </button>
            )}
          </fieldset>
        </form>
      ) : (
        <div>
          {entries.map((p, i) => (
            <button className="d-row" key={p.slug} onClick={() => open(p.slug)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{p.content_id.name}</strong>
              <span className={p.published ? "on" : ""}>
                {p.published ? "Terbit" : "Draf"}
              </span>
              <span>Edit ↗︎</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
