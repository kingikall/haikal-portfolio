"use client";
import { useState, useEffect } from "react";
import { type Kind, type Row, initial, schema } from "../../lib/chapters";
import { saveChapter } from "./chapters-action";
import "./profil/profile-editor.css";
type Props = { kind: Kind; draft?: Row; live?: Row };
export function ChapterEditor({ kind, draft, live }: Props) {
  const [pair, setPair] = useState(() => ({
    content_id: (draft ?? live)?.content_id ?? initial(kind, "id"),
    content_en: (draft ?? live)?.content_en ?? initial(kind, "en"),
  }));
  const [lang, language] = useState<"content_id" | "content_en">("content_id");
  const [dirty, mark] = useState(false);
  const [busy, lock] = useState(false);
  const [msg, say] = useState("");
  const [dr, setDraft] = useState(draft?.revision ?? "");
  const [lr, setLive] = useState(live?.revision ?? "");
  const specs = schema[kind];
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function edit(fn: (v: typeof pair) => void) {
    const next = structuredClone(pair);
    fn(next);
    setPair(next);
    mark(true);
    say("Belum disimpan.");
  }
  function change(i: number, j: number, op: number) {
    if (op === 0 && !confirm("Hapus baris ini dari kedua bahasa dalam draf?"))
      return;
    edit((v) => {
      for (const side of Object.values(v)) {
        const a = side.groups[i];
        if (op === 2) a.push(specs[i].fields.map(() => ""));
        else if (!op) a.splice(j, 1);
        else a.splice(j + op, 0, a.splice(j, 1)[0]);
      }
    });
  }
  async function run(mode: "save" | "publish") {
    if (
      mode === "publish" &&
      !confirm("Terbitkan draf bagian ini untuk kedua bahasa?")
    )
      return;
    lock(true);
    say("Memproses…");
    try {
      const result = await saveChapter(
        kind,
        mode,
        dr,
        lr,
        mode === "save" ? JSON.stringify(pair) : "",
      );
      if (!result.revision) {
        say(result.error ?? "Gagal menyimpan.");
        return;
      }
      if (mode === "save") {
        setDraft(result.revision);
        mark(false);
        say("Draf tersimpan.");
      } else {
        setLive(result.revision);
        say("Sudah terbit.");
      }
    } catch {
      say("Koneksi terputus. Periksa versi sebelum mencoba lagi.");
    } finally {
      lock(false);
    }
  }
  return (
    <div className="pc">
      <h1>
        {kind === "business" ? "Bisnis" : "Pengalaman"}
        <span>.</span>
      </h1>
      <div className="d-bar">
        <div className="d-tabs">
          <button
            aria-pressed={lang === "content_id"}
            onClick={() => language("content_id")}
          >
            Indonesia
          </button>
          <button
            aria-pressed={lang === "content_en"}
            onClick={() => language("content_en")}
          >
            English
          </button>
        </div>
        <span>
          {lr ? "Versi publik tersedia" : "Publik memakai data lokal"}
        </span>
      </div>
      <p>
        Isi teks di kedua tab. Penambahan, penghapusan, dan urutan baris berlaku
        untuk kedua bahasa.
      </p>
      <fieldset disabled={busy}>
        {specs.map((s, i) => {
          const list = pair[lang].groups[i];
          return (
            <div key={s.name}>
              <h2>{s.name}</h2>
              {s.name === "Capaian PRIANGLAB" && (
                <p>
                  Contoh angka 5000 atau 4,9. Tambahkan Rp di awalan atau + di
                  akhiran. Periksa juga angka di tab English.
                </p>
              )}
              {list.map((r, j) => (
                <div className="pc-line" key={j}>
                  {s.max > 1 && (
                    <div className="pc-controls">
                      <b>{String(j + 1).padStart(2, "0")}</b>
                      <button disabled={!j} onClick={() => change(i, j, -1)}>
                        ↑ Naik
                      </button>
                      <button
                        disabled={j === list.length - 1}
                        onClick={() => change(i, j, 1)}
                      >
                        ↓ Turun
                      </button>
                      <button
                        disabled={list.length === 1}
                        onClick={() => change(i, j, 0)}
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                  <div className="pc-grid">
                    {s.fields.map(([label, max], k) => {
                      const props = {
                        maxLength: max,
                        value: r[k],
                        onChange: (
                          e: React.ChangeEvent<
                            HTMLInputElement | HTMLTextAreaElement
                          >,
                        ) =>
                          edit((v) => {
                            v[lang].groups[i][j][k] = e.target.value;
                          }),
                      };
                      return (
                        <label
                          key={label}
                          style={{
                            gridColumn: max > 150 ? "1 / -1" : undefined,
                            marginBlock: 10,
                          }}
                        >
                          {label}
                          {max > 150 ? (
                            <textarea {...props} rows={3} />
                          ) : (
                            <input {...props} />
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
              {s.max > 1 && (
                <button
                  className="on"
                  disabled={list.length >= s.max}
                  onClick={() => change(i, 0, 2)}
                >
                  + Tambah baris
                </button>
              )}
            </div>
          );
        })}
      </fieldset>
      <div className="pc-bottom">
        <span role="status">{msg}</span>
        <div className="d-actions">
          <button disabled={busy} onClick={() => run("save")}>
            Simpan draf
          </button>
          <button
            disabled={busy || dirty || !dr}
            onClick={() => run("publish")}
          >
            Terbitkan
          </button>
        </div>
      </div>
    </div>
  );
}
