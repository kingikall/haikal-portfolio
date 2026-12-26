"use client";
import { useState, useEffect } from "react";
import {
  fields,
  links,
  initialContact,
  unpack,
  issue,
  type Entry,
} from "../../../lib/contact-data";
import { saveContact } from "./actions";
import "../profil/profile-editor.css";
const labels = [
  "Instagram",
  "Email",
  "WhatsApp",
  "GitHub",
  "LinkedIn",
  "TikTok",
];
const tips = [
  "Username tanpa @",
  "Alamat email publik",
  "628… tanpa tanda +",
  "Username GitHub",
  "Bagian setelah /in/",
  "Username tanpa @",
];
export function ContactEditor({
  draft,
  live,
}: {
  draft?: Entry;
  live?: Entry;
}) {
  const [value, set] = useState(() =>
    draft ? unpack(draft) : live ? unpack(live) : initialContact(),
  );
  const [dr, setDr] = useState(draft?.revision ?? "");
  const [lr, setLr] = useState(live?.revision ?? "");
  const [busy, lock] = useState(false);
  const [dirty, mark] = useState(false);
  const [message, say] = useState("");
  const error = issue(value);
  useEffect(() => {
    if (!dirty) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  async function run(mode: "save" | "publish") {
    if (error) return;
    if (
      mode === "publish" &&
      !confirm(
        "Tampilkan kedua deskripsi dan semua kontak yang terisi kepada pengunjung?",
      )
    )
      return;
    lock(true);
    say("Memproses…");
    try {
      const result = await saveContact(mode, dr, lr, value);
      if (!result.revision) {
        say(result.error ?? "Gagal menyimpan.");
        return;
      }
      if (mode === "save") {
        setDr(result.revision);
        mark(false);
        say("Draf tersimpan.");
      } else {
        setLr(result.revision);
        say("Kontak terbit.");
      }
    } catch {
      say("Koneksi terputus. Periksa data sebelum mencoba lagi.");
    } finally {
      lock(false);
    }
  }
  return (
    <div className="pc">
      <h1>
        Kontak<span>.</span>
      </h1>
      <div className="d-bar">
        <span>01 / Kanal publik</span>
        <span>
          {lr ? "Versi publik tersedia" : "Publik memakai data lokal"}
        </span>
      </div>
      <p>
        Instagram dipakai untuk DM. Kosongkan kolom lain untuk menyembunyikan
        tautannya. Email dan nomor yang diterbitkan dapat dilihat siapa saja.
      </p>
      <fieldset
        disabled={busy}
        onChange={() => {
          mark(true);
          say("Belum disimpan.");
        }}
      >
        <div className="pc-grid">
          {fields.map((key, i) => (
            <label key={key} style={{ marginBlock: 12 }}>
              {labels[i]}
              {i === 0 ? " (wajib)" : ""}
              <input
                autoComplete="off"
                spellCheck={false}
                maxLength={200}
                placeholder={tips[i]}
                value={value.channels[key]}
                onChange={(e) => {
                  let v = e.target.value.trim();
                  if (key === "whatsapp") v = v.replace(/[ ()+-]/g, "");
                  else if (key !== "email") v = v.replace(/^@/, "");
                  set({ ...value, channels: { ...value.channels, [key]: v } });
                }}
              />
            </label>
          ))}
        </div>
        <h2>Deskripsi kontak</h2>
        <div className="pc-grid">
          {(["id", "en"] as const).map((lang) => (
            <label key={lang}>
              {lang === "id" ? "Indonesia" : "English"}
              <textarea
                rows={5}
                maxLength={420}
                value={value[lang]}
                onChange={(e) => set({ ...value, [lang]: e.target.value })}
              />
            </label>
          ))}
        </div>
        <h2>Periksa tujuan</h2>
        {!error &&
          links(value.channels).map((l) => (
            <a
              key={l.label}
              className="pc-line"
              style={{ display: "block", overflowWrap: "anywhere" }}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{l.label} ↗</strong>　{l.href}
            </a>
          ))}
      </fieldset>
      <div className="pc-bottom">
        <span role="status">{error || message}</span>
        <div className="d-actions">
          <button disabled={busy || !!error} onClick={() => run("save")}>
            Simpan draf
          </button>
          <button
            disabled={busy || !!error || dirty || !dr}
            onClick={() => run("publish")}
          >
            Terbitkan
          </button>
        </div>
      </div>
    </div>
  );
}
