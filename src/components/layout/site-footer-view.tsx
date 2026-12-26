"use client";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PersonalMark } from "@/components/animations/portfolio-intro";
import { links, type Contact } from "../../lib/contact-data";
import "./site-footer.css";

const localClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const localYear = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
});

function Clock() {
  const [clock, setClock] = useState("");
  useEffect(() => {
    let timer = 0;
    function update() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      setClock(localClock.format(new Date()));
      timer = window.setTimeout(update, 1010 - (Date.now() % 1000));
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <span className="signature-clock">
      Tasikmalaya <span aria-hidden="true">/</span>{" "}
      <time>{clock || "--:--:--"}</time> WIB
    </span>
  );
}

const aShape = "M0 150 47 0H89L136 150H101L93 121H43L35 150ZM51 92H85L68 32Z";
function Wordmark() {
  return (
    <svg
      viewBox="0 0 754 150"
      fill="currentColor"
      className="signature-word"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 0H34V59H89V0H123V150H89V90H34V150H0Z" />
      <path transform="translate(130)" fillRule="evenodd" d={aShape} />
      <path d="M273 0H307V150H273Z" />
      <path d="M322 0H356V62L407 0H448L389 69L450 150H408L367 94L356 107V150H322Z" />
      <path transform="translate(450)" fillRule="evenodd" d={aShape} />
      <path d="M593 0H627V119H697V150H593Z" />
      <circle cx="732" cy="130" r="20" fill="var(--accent)" />
    </svg>
  );
}

export function SiteFooterView({ contact }: { contact: Contact }) {
  const { locale, t } = usePortfolioLanguage();
  const footer = useRef<HTMLElement>(null);
  const [year, setYear] = useState("");
  useEffect(() => {
    const el = footer.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    function draw() {
      frame = 0;
      if (!el || !visible) return;
      const { top, height } = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight - top) / height));
      el.style.setProperty(
        "--signature-shift",
        motion.matches ? "0px" : (1 - p) * Math.min(height * 0.08, 52) + "px",
      );
    }
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        setYear(localYear.format(new Date()));
        el.dataset.seen = "true";
        schedule();
      }
    });
    observer.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <footer lang={locale} ref={footer} className="signature-footer">
      <div className="container-main">
        <div className="signature-top">
          <div className="signature-brand">
            <PersonalMark />
            <Clock />
          </div>
          <a className="signature-up" href="#home">
            {t.back}{" "}
            <span>
              <ArrowUp size={20} aria-hidden="true" />
            </span>
          </a>
        </div>
        <div className="signature-stage">
          <Wordmark />
        </div>
        <div className="signature-bottom">
          <span>© {year} Raia Haikal Rabbani</span>
          <div>
            <a href="#projects">{t.projects}</a>
            <a href="#contact">{t.contact}</a>
            <a
              href={links(contact.channels)[0].href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
