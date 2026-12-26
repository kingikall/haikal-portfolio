"use client";
import { useState, useTransition, useEffect } from "react";
import { type Cert, imageUrl } from "../../../lib/certificate";
import { updateCert } from "./actions";
import "../profil/profile-editor.css";
export function LibraryEditor({ rows }: { rows: Cert[] }) {
  const [selected, select] = useState("");
  const [pending, start] = useTransition();
  const [msg, say] = useState("");
  const [dirty, mark] = useState(false);
  const [url, preview] = useState("");
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  const drafts = rows.filter((r) => !r.published);
  const draft = drafts.find((r) => r.slug === selected);
  const liveFor = (r: Cert) =>
    rows.find((v) => v.slug === "live-" + r.slug.slice(6));
  const live = draft && liveFor(draft);
  function open(key: string) {
    if (dirty && !confirm("Tinggalkan perubahan yang belum disimpan?")) return;
    select(key);
    mark(false);
    say("");
    preview("");
  }
  function submit(f: FormData) {
    const mode = f.get("mode");
    if (
      mode === "publish" &&
      !confirm("Terbitkan teks dan gambar ini untuk umum?")
    )
      return;
    if (
      mode === "hide" &&
      !confirm("Tarik dari halaman publik dan simpan draf?")
    )
      return;
    if (mode === "delete" && !confirm("Hapus permanen draf dan gambarnya?"))
      return;
    say("");
    start(async () => {
      try {
        const err = await updateCert(f);
        if (err) {
          say(err);
          return;
        }
        select("");
        mark(false);
        preview("");
        say(
          mode === "save"
            ? "Draf tersimpan. Buka kembali untuk memeriksa gambar dan menerbitkan."
            : mode === "hide"
              ? "Versi publik ditarik."
              : mode === "delete"
                ? "Draf dihapus."
                : "Sertifikat terbit.",
        );
      } catch {
        say("Terjadi gangguan. Muat ulang untuk memeriksa data.");
      }
    });
  }
  return (
    <div className="pc">
      <div className="d-top">
        <h1>
          Sertifikat<span>.</span>
        </h1>
        <button
          className="d-new"
          disabled={pending}
          onClick={() => open(selected ? "" : "new")}
        >
          {selected ? "← Daftar" : "+ Tambah sertifikat"}
        </button>
      </div>
      {!selected ? (
        <>
          <div className="d-bar">
            {drafts.length} entri admin · {drafts.filter(liveFor).length} terbit
          </div>
          {!drafts.length && (
            <p>
              Belum ada unggahan admin. Dokumen lokal tetap tampil di
              portofolio.
            </p>
          )}
          {drafts.map((r) => (
            <button
              key={r.slug}
              className="d-row"
              disabled={pending}
              onClick={() => open(r.slug)}
            >
              <span>{r.position}</span>
              <strong>{r.content_id.title}</strong>
              <span>{r.content_id.year}</span>
              <span>{liveFor(r) ? "Ada versi terbit" : "Draf"} ↗</span>
            </button>
          ))}
        </>
      ) : (
        <form
          key={selected}
          onChange={() => {
            mark(true);
            say("");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            f.set(
              "mode",
              (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ||
                "save",
            );
            submit(f);
          }}
        >
          <fieldset disabled={pending}>
            <input type="hidden" name="id" value={draft?.slug.slice(6) ?? ""} />
            <input type="hidden" name="draft" value={draft?.revision ?? ""} />
            <input type="hidden" name="live" value={live?.revision ?? ""} />
            <div className="pc-grid">
              <label>
                Judul Indonesia
                <input
                  required
                  name="title"
                  maxLength={150}
                  defaultValue={draft?.content_id.title}
                />
              </label>
              <label>
                Judul English (opsional)
                <input
                  name="english"
                  maxLength={150}
                  defaultValue={draft?.content_en.title}
                  placeholder="Ikuti judul Indonesia"
                />
              </label>
              <label>
                Penerbit
                <input
                  required
                  name="issuer"
                  maxLength={150}
                  defaultValue={draft?.content_id.issuer}
                />
              </label>
              <label>
                Tahun
                <input
                  required
                  name="year"
                  inputMode="numeric"
                  pattern="[0-9]{4}"
                  defaultValue={draft?.content_id.year}
                />
              </label>
              <label>
                Urutan tampil
                <input
                  required
                  name="position"
                  type="number"
                  min={0}
                  max={9999}
                  defaultValue={draft?.position ?? drafts.length + 1}
                />
              </label>
            </div>
            <div className="d-cover">
              <div
                style={{
                  aspectRatio: "1.414",
                  backgroundImage:
                    url || draft
                      ? 'url("' + (url || imageUrl(draft!)) + '")'
                      : undefined,
                }}
              >
                {!url && !draft && "Pratinjau"}
              </div>
              <div>
                <label>
                  Gambar sertifikat
                  <input
                    type="file"
                    name="image"
                    required={!draft}
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      e.target.setCustomValidity(
                        f && f.size > 819200 ? "Maksimal 800 KB." : "",
                      );
                      e.target.reportValidity();
                      preview(
                        f && f.size <= 819200 ? URL.createObjectURL(f) : "",
                      );
                    }}
                  />
                </label>
                <p>
                  JPG, PNG, WebP · 800 KB · 16 MP. Tutupi data pribadi sebelum
                  mengunggah.
                </p>
                {draft && (
                  <a
                    href={imageUrl(draft)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Periksa gambar tersimpan ↗
                  </a>
                )}
              </div>
            </div>
            {live && (
              <p>
                Versi publik · {live.content_id.title} ·{" "}
                <a
                  href={imageUrl(live)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Lihat gambar ↗
                </a>
              </p>
            )}
            <div className="d-actions">
              <button value="save">Simpan draf</button>
              {draft && (
                <button disabled={dirty} value={live ? "hide" : "delete"}>
                  {live ? "Tarik dari publik" : "Hapus draf"}
                </button>
              )}
              <button disabled={!draft || dirty} value="publish">
                Terbitkan
              </button>
            </div>
          </fieldset>
        </form>
      )}
      <p role="status">{pending ? "Memproses…" : msg}</p>
    </div>
  );
}
