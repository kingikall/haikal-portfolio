"use client";
import { initial, type Row } from "../../lib/chapters";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { highlights } from "@/messages/highlights";

import { useEffect, useRef } from "react";
import { Plus } from "lucide-react";

import "./journey-section.css";

export function JourneyView({ row }: { row: Row | null }) {
  const { locale } = usePortfolioLanguage();
  const copy = highlights[locale];
  const groups = (
    row
      ? locale === "id"
        ? row.content_id
        : row.content_en
      : initial("experience", locale)
  ).groups;
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const dots = Array.from(
      element.querySelectorAll<HTMLElement>(".journey-dot"),
    );
    const line =
      element.parentElement?.querySelector<HTMLElement>(".journey-track");
    if (!line || !dots.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    const paint = () => {
      frame = 0;
      const first = dots[0].getBoundingClientRect().top + 6;
      const length = Math.max(
        1,
        dots[dots.length - 1].getBoundingClientRect().top + 6 - first,
      );
      const point = motion.matches
        ? length
        : Math.max(0, Math.min(length, innerHeight * 0.56 - first));
      const offsets = dots.map(
        (dot) => dot.getBoundingClientRect().top + 6 - first,
      );
      line.style.height = length + "px";
      line.style.setProperty("--journey-progress", String(point / length));
      dots.forEach((dot, i) =>
        dot.toggleAttribute("data-passed", offsets[i] <= point + 1),
      );
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    };
    const viewport = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      },
      { rootMargin: "200px" },
    );
    const size = new ResizeObserver(schedule);
    viewport.observe(element);
    size.observe(element);
    motion.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    paint();
    return () => {
      viewport.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [locale, row]);

  return (
    <section
      lang={locale}
      id="experience"
      className="section-padding border-t border-border"
      aria-labelledby="journey-heading"
    >
      <div className="container-main journey-grid">
        <div className="journey-heading">
          <div className="text-label text-secondary">
            <span className="text-accent">04</span> &nbsp; {copy.experience}
          </div>
          <h2 id="journey-heading">
            {copy.journey}
            <span className="text-accent">.</span>
          </h2>
        </div>
        <div className="journey-body">
          <div className="journey-track" aria-hidden="true" />
          <ol ref={list}>
            {groups[0].map(
              ([period, category, title, role, summary, detail], index) => {
                const item = { title, role, summary, detail };
                return (
                  <li key={index + "-" + title}>
                    <span className="journey-dot" aria-hidden="true" />
                    <div className="journey-meta text-label">
                      <span>{period}</span>
                      <span>{category}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <div className="journey-role">{item.role}</div>
                    <p>{item.summary}</p>
                    <details>
                      <summary>
                        <Plus size={15} aria-hidden="true" />
                        <span className="journey-open">{copy.read}</span>
                        <span className="journey-close">{copy.hide}</span>
                        <span className="sr-only"> {item.title}</span>
                      </summary>
                      <p>{item.detail}</p>
                    </details>
                  </li>
                );
              },
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
