"use client";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  House,
  UserRound,
  Layers,
  FolderOpen,
  Milestone,
  Store,
  Award,
  MessageCircle,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import { useTheme } from "next-themes";
import "./floating-dock.css";

const links = [
  { id: "home", Icon: House },
  { id: "about", Icon: UserRound },
  { id: "skills", Icon: Layers },
  { id: "projects", Icon: FolderOpen },
  { id: "experience", Icon: Milestone },
  { id: "business", Icon: Store },
  { id: "certificates", Icon: Award },
  { id: "contact", Icon: MessageCircle },
] as const;

const subscribe = () => () => {};
const modes = {
  dark: { icon: Moon, next: "light" },
  light: { icon: Sun, next: "system" },
  system: { icon: Monitor, next: "dark" },
};

export function FloatingDock() {
  const { locale, t } = usePortfolioLanguage();
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState("home");
  const { theme, setTheme } = useTheme();
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const modeKey =
    ready && (theme === "dark" || theme === "light") ? theme : "system";
  const mode = modes[modeKey];
  const ThemeIcon = mode.icon;

  useEffect(() => {
    const el = nav.current;
    if (!el) return;
    const sections = links
      .slice(1)
      .map(({ id }) => document.getElementById(id));
    let frame = 0;
    let timer = 0;
    let previous = window.scrollY;
    let distance = 0;
    const show = () => {
      el.removeAttribute("data-away");
      distance = 0;
    };
    const measure = () => {
      frame = 0;
      const y = window.scrollY;
      const end = y + innerHeight >= document.documentElement.scrollHeight - 3;
      let current = "home";
      for (const section of sections) {
        if (
          section &&
          section.getBoundingClientRect().top <= innerHeight * 0.35
        )
          current = section.id;
      }
      setActive(end && y > 0 ? links[links.length - 1].id : current);
      if (
        y <= previous ||
        y < 110 ||
        end ||
        el.matches(":focus-within, :hover")
      ) {
        show();
      } else {
        distance += y - previous;
        if (distance > 95) {
          el.dataset.away = "true";
          window.clearTimeout(timer);
          timer = window.setTimeout(show, 420);
        }
      }
      previous = y;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    el.addEventListener("focusin", show);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      el.removeEventListener("focusin", show);
    };
  }, []);

  return (
    <nav ref={nav} lang={locale} aria-label={t.nav} className="rhr-dock">
      {links.map(({ id, Icon }) => (
        <a
          key={id}
          href={"#" + id}
          aria-label={t[id]}
          aria-current={active === id ? "location" : undefined}
        >
          <Icon size={21} strokeWidth={1.65} aria-hidden="true" />
          <span aria-hidden="true">{t[id]}</span>
        </a>
      ))}
      <i aria-hidden="true" />
      <button
        type="button"
        aria-label={t.theme + ": " + t[modeKey]}
        onClick={() => setTheme(mode.next)}
      >
        <ThemeIcon size={21} strokeWidth={1.65} aria-hidden="true" />
        <span aria-hidden="true">{t[modeKey]}</span>
      </button>
    </nav>
  );
}
