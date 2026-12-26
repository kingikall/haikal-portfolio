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
    const ids = links.slice(1).map(({ id }) => id);
    const main = el.closest("#home")?.querySelector("main");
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
      // Suspense can replace all section nodes after this effect mounts.
      // Measure only the current, visible nodes, including on back navigation.
      if (y > 2) {
        for (const id of ids) {
          const section = document.getElementById(id);
          if (!section) continue;
          const rect = section.getBoundingClientRect();
          if (rect.height > 0 && rect.top <= innerHeight * 0.35) current = id;
        }
      }
      setActive(
        end &&
          y > 2 &&
          document.getElementById("contact")?.getClientRects().length
          ? "contact"
          : current,
      );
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
    const changes = new MutationObserver(queue);
    if (main) {
      observer.observe(main);
      changes.observe(main, { childList: true, subtree: true });
    }
    window.addEventListener("pageshow", queue);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    el.addEventListener("focusin", show);
    measure();
    return () => {
      observer.disconnect();
      changes.disconnect();
      window.removeEventListener("pageshow", queue);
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
