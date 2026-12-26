"use client";
import { useState, useTransition, useRef } from "react";
import { initial, type Bio, type Snapshot } from "../../../lib/profile-data";
import { changeProfile } from "./actions";
import "./profile-editor.css";

export function ProfileEditor({
  draft,
  live,
}: {
  draft?: Snapshot;
  live?: Snapshot;
}) {
  const [pair, setPair] = useState(() =>
    draft ? { id: draft.content_id, en: draft.content_en } : initial(),
  );
  const [lang, choose] = useState<"id" | "en">("id");
  const [dirty, mark] = useState(false);
  const [msg, say] = useState("");
  const [pending, start] = useTransition();
  const [preview, show] = useState("");
  const [reset, clear] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const b = pair[lang];
  const photo =
    preview ||
    (!reset && draft?.has_cover
      ? "/api/portrait?preview=1&v=" + draft.revision
      : "/images/profile/haikal.webp");
  function changed() {
    mark(true);
    say("");
  }
  function update(fn: (copy: Bio) => void) {
    const copy = structuredClone(b);
    fn(copy);
    setPair({ ...pair, [lang]: copy });
    changed();
  }
  function field(
    label: string,
    value: string,
    fn: (copy: Bio, v: string) => void,
    max = 60,
  ) {
    const props = {
      value,
      lang,
      maxLength: max,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => {
        const v = e.target.value;
        update((c) => fn(c, v));
      },
    };
    return (
      <label>
        {label}
        {max > 200 ? <textarea {...props} rows={3} /> : <input {...props} />}
      </label>
    );
  }
  function group(k: "rows" | "facts") {
    const skills = k === "rows";
    const titles = skills
      ? ["Keahlian", "Penjelasan", "Alat atau platform"]
      : ["Label", "Isi"];
    return (
      <>
        <h2>{skills ? "Daftar keahlian" : "Informasi pribadi"}</h2>
        {b[k].map((line, i) => (
          <div className="pc-line" key={i}>
            <div className="pc-controls">
              <b>{String(i + 1).padStart(2, "0")}</b>
              <button
                type="button"
                disabled={i === 0}
                onClick={() =>
                  update((c) => {
                    const v = c[k].splice(i, 1)[0];
                    c[k].splice(i - 1, 0, v);
                  })
                }
              >
                ↑ Naik
              </button>
              <button
                type="button"
                disabled={b[k].length === 1}
                onClick={() => {
                  if (
                    confirm(
                      "Hapus baris ini dari versi " + lang.toUpperCase() + "?",
                    )
                  )
                    update((c) => c[k].splice(i, 1));
                }}
              >
                Hapus
              </button>
            </div>
            <div className="pc-grid">
              {titles.map((t, j) => (
                <div key={t}>
                  {field(
                    t,
                    line[j],
                    (c, v) => {
                      c[k][i][j] = v;
                    },
                    j ? 500 : 70,
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        <button
          type="button"
          disabled={b[k].length >= 12}
          onClick={() => update((c) => c[k].push(titles.map(() => "")))}
        >
          + Tambah {skills ? "keahlian" : "informasi"}
        </button>
      </>
    );
  }
  function run(intent: "save" | "publish") {
    if (pending) return;
    if (
      intent === "publish" &&
      (dirty ||
        !draft ||
        !confirm("Terbitkan draf tersimpan untuk kedua bahasa beserta foto?"))
    )
      return;
    const form = new FormData();
    form.set("intent", intent);
    form.set("draft", draft?.revision ?? "");
    form.set("live", live?.revision ?? "");
    if (intent === "save") {
      form.set("text", JSON.stringify(pair));
      const f = file.current?.files?.[0];
      if (f) form.set("photo", f);
      if (reset) form.set("reset", "yes");
    }
    say("");
    start(async () => {
      try {
        const error = await changeProfile(form);
        if (error) {
          say(error);
          return;
        }
        if (file.current) file.current.value = "";
        mark(false);
        clear(false);
        show("");
        say(
          intent === "save"
            ? "Draf tersimpan. Halaman publik belum berubah."
            : "Profil dan keahlian sudah terbit.",
        );
      } catch {
        say("Periksa koneksi. Muat ulang untuk memastikan status penyimpanan.");
      }
    });
  }
  return (
    <div className="pc">
      <h1>
        Profil<span>.</span>
      </h1>
      <div className="d-bar">
        <span>
          {live ? "Versi publik tersedia" : "Publik masih memakai profil lokal"}
        </span>
        <a href="/#about" target="_blank" rel="noopener noreferrer">
          Lihat halaman publik ↗︎
        </a>
      </div>
      <fieldset disabled={pending}>
        <div className="pc-photo">
          <div
            role="img"
            aria-label="Pratinjau foto"
            style={{ backgroundImage: "url(" + photo + ")" }}
          />
          <div>
            <label>
              Foto untuk kedua bahasa
              <input
                ref={file}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const input = e.currentTarget;
                  const f = input.files?.[0];
                  show("");
                  clear(false);
                  changed();
                  if (!f) return;
                  if (f.size > 650 * 1024) {
                    input.value = "";
                    say("Foto maksimal 650 KB.");
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (input.files?.[0] === f) show(String(reader.result));
                  };
                  reader.readAsDataURL(f);
                }}
              />
            </label>
            <p>JPG, PNG, WebP · 650 KB · Disarankan 4:5</p>
            <button
              onClick={() => {
                if (file.current) file.current.value = "";
                show("");
                clear(true);
                changed();
              }}
            >
              Gunakan foto bawaan
            </button>
          </div>
        </div>
        <div className="d-tabs">
          {(["id", "en"] as const).map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => choose(l)}>
              {l === "id" ? "Indonesia" : "English"}
            </button>
          ))}
        </div>
        <h2>Tentang saya</h2>
        <div className="pc-grid">
          {field("Nama baris 1", b.first, (c, v) => (c.first = v), 45)}
          {field("Nama baris 2", b.last, (c, v) => (c.last = v), 45)}
          {field("Judul baris 1", b.title[0], (c, v) => (c.title[0] = v))}
          {field("Judul baris 2", b.title[1], (c, v) => (c.title[1] = v))}
          {field("Keterangan foto", b.caption, (c, v) => (c.caption = v))}
          {field("Judul keahlian", b.heading, (c, v) => (c.heading = v), 70)}
        </div>
        {b.bio.map((p, i) => (
          <div key={i}>
            {field("Paragraf " + (i + 1), p, (c, v) => (c.bio[i] = v), 1200)}
          </div>
        ))}
        <div className="pc-controls">
          <button
            disabled={b.bio.length >= 6}
            onClick={() => update((c) => c.bio.push(""))}
          >
            + Paragraf
          </button>
          <button
            disabled={b.bio.length === 1}
            onClick={() => {
              if (confirm("Hapus paragraf terakhir?"))
                update((c) => c.bio.pop());
            }}
          >
            Hapus terakhir
          </button>
        </div>
        {group("facts")}
        {group("rows")}
        <div className="pc-bottom">
          <div role="status">
            {pending
              ? "Memproses…"
              : msg || (dirty ? "Ada perubahan yang belum disimpan." : "")}
          </div>
          <div className="d-actions">
            <button onClick={() => run("save")}>Simpan draf</button>
            <button disabled={!draft || dirty} onClick={() => run("publish")}>
              Terbitkan
            </button>
          </div>
        </div>
      </fieldset>
    </div>
  );
}
