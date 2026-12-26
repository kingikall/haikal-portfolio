"use client";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { highlights } from "@/messages/highlights";

import { useRef, useState } from "react";
import { ArrowUpRight, Plus, X, FileText } from "lucide-react";
import files from "../../config/certificates.json";
import "./credentials-section.css";

type DocumentItem = {
  title: string;
  issuer: string;
  year: string;
  file: string;
  pdf: boolean;
};
import { imageUrl, type Cert } from "../../lib/certificate";
export function CredentialsView({ rows }: { rows: Cert[] }) {
  const { locale } = usePortfolioLanguage();
  const copy = highlights[locale];
  const certificates: DocumentItem[] = [
    ...rows.map((r) => ({
      ...r.content_id,
      title: locale === "en" ? r.content_en.title : r.content_id.title,
      file: imageUrl(r),
      pdf: false,
    })),
    ...files,
  ];
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<DocumentItem | null>(null);
  const [failed, setFailed] = useState(false);
  function openDocument(item: DocumentItem) {
    setFailed(false);
    setSelected(item);
    dialog.current?.showModal();
  }
  return (
    <section
      lang={locale}
      id="certificates"
      aria-labelledby="proof-heading"
      className="section-padding border-t border-border"
    >
      <div className="container-main">
        <div className="text-label text-secondary">
          <span className="text-accent">06</span> &nbsp; {copy.highlights}
        </div>
        <h2 id="proof-heading">
          {certificates.length ? copy.both : copy.contributions}
          <span className="text-accent">.</span>
        </h2>
        <article className="proof-feature">
          <div className="proof-art" aria-hidden="true">
            <div className="proof-weave" />
            <span>Cikiray / Salawu</span>
            <strong>
              Kampung
              <br />
              Bambu
              <br />
              <em>Go Online.</em>
            </strong>
          </div>
          <div className="proof-caption">
            <div className="text-label text-secondary">
              {copy.education} &nbsp; / &nbsp; 2026
            </div>
            <h3>{copy.title}</h3>
            <p>{copy.description}</p>
            <details>
              <summary>
                <Plus size={18} aria-hidden="true" />{" "}
                <span>{copy.summary}</span>
              </summary>
              <dl>
                {copy.notes.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
        </article>
        {certificates.length > 0 && (
          <div className="proof-library">
            <h3>
              {copy.certs} <sup>{certificates.length}</sup>
            </h3>
            {certificates.map((item) => (
              <button
                type="button"
                className="proof-item"
                key={item.file}
                aria-haspopup="dialog"
                onClick={() => openDocument(item)}
              >
                <FileText size={20} aria-hidden="true" />
                <span>
                  <strong>{item.title}</strong>
                  <small>
                    {[item.issuer, item.year].filter(Boolean).join(" · ")}
                  </small>
                </span>
                <ArrowUpRight aria-hidden="true" size={22} />
              </button>
            ))}
          </div>
        )}
        <dialog
          className="proof-dialog"
          ref={dialog}
          data-cursor="native"
          data-lenis-prevent=""
          aria-label={selected?.title ?? copy.certs}
          onClose={() => setSelected(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          <div className="proof-inner">
            <div className="proof-bar">
              <strong>{selected?.title}</strong>
              <button
                type="button"
                aria-label={copy.close}
                onClick={() => dialog.current?.close()}
              >
                <X size={20} />
              </button>
            </div>
            {selected && (
              <>
                {selected.pdf ? (
                  <iframe title={selected.title} src={selected.file} />
                ) : failed ? (
                  <p>{copy.failed}</p>
                ) : (
                  // Native image keeps original document resolution without Next.js transformations.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selected.file}
                    alt={selected.title}
                    onError={() => setFailed(true)}
                  />
                )}
                <a
                  href={selected.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.open} <ArrowUpRight size={16} />
                </a>
              </>
            )}
          </div>
        </dialog>
      </div>
    </section>
  );
}
