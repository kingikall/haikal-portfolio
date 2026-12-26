"use client";
import { initial, type Row } from "../../lib/chapters";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { highlights } from "@/messages/highlights";

import { useMemo, useEffect, useRef, useState } from "react";

import "./business-section.css";

function SalesFigures({ rows }: { rows: string[][] }) {
  const achievements = useMemo(
    () =>
      rows.map(([label, n, prefix, suffix]) => ({
        label,
        value: Number(n.replace(",", ".")),
        digits: n.split(/[.,]/)[1]?.length ?? 0,
        prefix,
        suffix,
      })),
    [rows],
  );
  const { locale } = usePortfolioLanguage();
  const format = locale === "id" ? "id-ID" : "en-US";
  const ref = useRef<HTMLDListElement>(null);
  useEffect(() => {
    const list = ref.current;
    if (!list || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const items = list.querySelectorAll<HTMLElement>("[data-figure]");
    const formats = achievements.map(
      ({ digits }) =>
        new Intl.NumberFormat(format, {
          maximumFractionDigits: digits,
          minimumFractionDigits: digits,
        }),
    );
    let frame = 0;
    function render(progress: number) {
      items.forEach((el, i) => {
        el.textContent = formats[i].format(achievements[i].value * progress);
      });
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.max(0, Math.min(1, (now - start) / 1050));
          render(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.15 },
    );
    const stop = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      render(1);
    };
    observer.observe(list);
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, [format, achievements]);
  return (
    <dl ref={ref} className="biz-figures">
      {achievements.map(({ label, value, digits, prefix, suffix }, index) => (
        <div key={index + label}>
          <dt>{label}</dt>
          <dd>
            <span className="sr-only">
              {prefix}
              {value.toLocaleString(format, { minimumFractionDigits: digits })}
              {suffix}
            </span>
            <span aria-hidden="true">
              <small>{prefix}</small>
              <span data-figure="">
                {value.toLocaleString(format, {
                  minimumFractionDigits: digits,
                })}
              </span>
              <small>{suffix}</small>
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function BusinessView({ row }: { row: Row | null }) {
  const { locale } = usePortfolioLanguage();
  const copy = highlights[locale];
  const groups = (
    row
      ? locale === "id"
        ? row.content_id
        : row.content_en
      : initial("business", locale)
  ).groups;
  const [store, setStore] = useState(true);
  return (
    <section
      lang={locale}
      className="section-padding border-t border-border"
      id="business"
      aria-labelledby="biz-title"
    >
      <div className="container-main">
        <div className="text-label text-secondary">
          <span className="text-accent">05</span> &nbsp; {copy.business}
        </div>
        <div className="biz-head">
          <h2 id="biz-title">
            {copy.ventures}
            <span className="text-accent">.</span>
          </h2>
          <div role="group" aria-label={copy.choose} className="biz-switch">
            <button
              type="button"
              aria-pressed={store}
              aria-controls="biz-panel"
              onClick={() => setStore(true)}
            >
              PRIANGLAB
            </button>
            <button
              type="button"
              aria-pressed={!store}
              aria-controls="biz-panel"
              onClick={() => setStore(false)}
            >
              SEEGLOSS
            </button>
          </div>
        </div>
        <div id="biz-panel">
          <div className="biz-description">
            <h3 aria-live="polite">{store ? "PRIANGLAB" : "SEEGLOSS"}</h3>
            <p>{store ? groups[0][0][0] : groups[0][0][2]}</p>
          </div>
          {store ? (
            <>
              <SalesFigures rows={groups[1]} key={locale} />
              <p className="biz-note">{groups[0][0][1]}</p>
            </>
          ) : (
            <ul className="biz-list">
              {groups[2].map(([name, volume, use], index) => (
                <li key={index + name}>
                  <strong>{name}</strong>
                  <span>{use}</span>
                  <b>{volume}</b>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
