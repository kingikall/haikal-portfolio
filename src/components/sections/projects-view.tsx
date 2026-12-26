"use client";

import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Entry } from "../../lib/project-entry";
import {
  usePortfolioLanguage,
  LanguageSwitcher,
} from "@/components/layout/language-switcher";
import { projectLabels } from "@/messages/projects";
import "./projects-section.css";
import "./projects-language.css";

type Project = Entry & { id: string };

// Simpan file di public/images/projects. Isi myduit jika gambarnya sudah tersedia.
const covers: Record<string, string> = {
  prianglab: "/images/projects/prianglab.webp",
  seegloss: "/images/projects/seegloss.webp",
  // myduit: "/images/projects/myduit.webp",
};

function Cover({ project }: { project: Project }) {
  const src = project.has_cover
    ? "/api/project-cover?v=" + project.revision
    : Object.hasOwn(covers, project.id)
      ? covers[project.id]
      : "";
  const [broken, setBroken] = useState("");
  if (src && broken !== src) {
    return (
      <span
        className="work-cover"
        aria-hidden="true"
        style={{ backgroundColor: "var(--surface)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setBroken(src)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </span>
    );
  }
  if (
    project.has_cover ||
    !["prianglab", "myduit", "seegloss"].includes(project.id)
  )
    return (
      <span
        aria-hidden="true"
        className="work-cover"
        style={{
          background: "var(--surface)",
          color: "var(--accent)",
          display: "grid",
          placeItems: "center",
          fontSize: "clamp(42px,9vw,124px)",
        }}
      >
        {project.content_id.name.slice(0, 2).toUpperCase()}
      </span>
    );
  return (
    <span className={"work-cover work-" + project.id} aria-hidden="true">
      {project.id === "prianglab" ? (
        <span className="work-chip">
          <b>PL</b>
          <small>PRIANGLAB</small>
        </span>
      ) : project.id === "myduit" ? (
        <span className="work-wallet">
          <b>MyDuit</b>
          <span>
            {[4, 6, 5, 8, 7, 9, 12, 10, 14, 16].map((h, i) => (
              <i key={i} style={{ height: h * 5 + "%" }} />
            ))}
          </span>
        </span>
      ) : (
        <span className="work-bottle">
          <span>
            <b>SEEGLOSS</b>
            <small>
              ENGINE
              <br />
              DEGREASER
            </small>
            <em>250 ML</em>
          </span>
        </span>
      )}
    </span>
  );
}

export function ProjectsView({
  entries: projects,
  loading = false,
  failed = false,
}: {
  entries: Project[];
  loading?: boolean;
  failed?: boolean;
}) {
  const { locale } = usePortfolioLanguage();
  const copy = projectLabels[locale];
  const language = locale === "id" ? "content_id" : "content_en";
  const row = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);

  const story = selected && selected[language];
  useEffect(() => {
    const track = row.current;
    if (!track || track.children.length < 2) return;
    const update = () => {
      const step =
        track.children[1].getBoundingClientRect().left -
        track.children[0].getBoundingClientRect().left;
      if (step > 0)
        setActive(
          Math.max(
            0,
            Math.min(projects.length - 1, Math.round(track.scrollLeft / step)),
          ),
        );
    };
    const resize = new ResizeObserver(update);
    resize.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, [projects.length]);

  useEffect(() => {
    const dialog = modal.current;
    if (!dialog || !selected) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    dialog.showModal();
    dialog.scrollTop = 0;
    root.style.overflow = "hidden";
    return () => {
      dialog.close();
      root.style.overflow = previous;
    };
  }, [selected]);

  function go(index: number) {
    const track = row.current;
    if (!track) return;
    const next = Math.max(0, Math.min(projects.length - 1, index));
    track.scrollTo({
      left: (track.children[next] as HTMLElement).offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section
      id="projects"
      lang={locale}
      aria-labelledby="work-title"
      className="section-padding border-t border-border"
    >
      <div className="container-main">
        <div className="work-head">
          <div>
            <div className="text-label text-secondary">
              <span className="text-accent">03</span> &nbsp; {copy.label}
            </div>
            <h2 id="work-title">
              {copy.title}
              <span className="text-accent">.</span>
            </h2>
          </div>
          {projects.length > 1 && (
            <div className="work-nav">
              <span className="text-label" aria-live="polite">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => go(active - 1)}
                disabled={!active}
                aria-label={copy.previous}
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                disabled={active === projects.length - 1}
                aria-label={copy.next}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
        {!projects.length && (
          <p role="status" className="text-secondary">
            {locale === "id"
              ? loading
                ? "Memuat proyek…"
                : failed
                  ? "Galeri belum bisa dimuat."
                  : "Belum ada proyek yang diterbitkan."
              : loading
                ? "Loading projects…"
                : failed
                  ? "The gallery is unavailable."
                  : "No projects have been published yet."}
          </p>
        )}
        <div
          className="work-row"
          ref={row}
          data-lenis-prevent-horizontal=""
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const start = Array.from(event.currentTarget.children).indexOf(
              event.target as HTMLElement,
            );
            const next = Math.min(
              projects.length - 1,
              Math.max(
                0,
                (start === -1 ? active : start) +
                  (event.key === "ArrowRight" ? 1 : -1),
              ),
            );
            (event.currentTarget.children[next] as HTMLElement).focus({
              preventScroll: true,
            });
            go(next);
          }}
        >
          {projects.map((item, i) => (
            <button
              className="work-card"
              type="button"
              key={item.id}
              aria-label={copy.open + " " + item[language].name}
              aria-haspopup="dialog"
              onClick={() => setSelected(item)}
            >
              <span data-cursor="view">
                <Cover project={item} />
              </span>
              <span className="work-title">
                <strong>{item[language].name}</strong>
                <ArrowUpRight aria-hidden="true" size={25} />
              </span>
              <span className="work-meta text-secondary">
                {String(i + 1).padStart(2, "0")} &nbsp; / &nbsp;{" "}
                {item[language].category}
              </span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={modal}
        className="work-modal"
        aria-labelledby="work-name"
        data-cursor="native"
        data-lenis-prevent=""
        onCancel={(event) => {
          event.preventDefault();
          setSelected(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        {selected && story && (
          <div className="work-details">
            <div className="work-bar">
              <span className="text-label">{story.detail}</span>
              <LanguageSwitcher />
              <button
                type="button"
                aria-label={copy.close}
                onClick={() => setSelected(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="work-story">
              <h3 id="work-name">{story.name}</h3>
              <p className="work-lead">{story.lead}</p>
              <div className="work-role">
                {story.role} &nbsp; &middot; &nbsp; {story.field}
              </div>
              <h4>{copy.challenge}</h4>
              <p>{story.context}</p>
              <h4>{copy.approach}</h4>
              <p>{story.approach}</p>
              <div className="work-role">{story.tags.join("  /  ")}</div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
