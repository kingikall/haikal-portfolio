"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Layers,
  UserRound,
  Route,
  Store,
  FileBadge,
  AtSign,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { sections } from "./sections";
import { logout } from "./actions";
const icons = [
  LayoutDashboard,
  Layers,
  UserRound,
  Route,
  Store,
  FileBadge,
  AtSign,
];
const entries = [{ path: "/admin", title: "Ringkasan" }, ...sections];
export function Sidebar() {
  const path = usePathname();
  const [open, set] = useState(false);
  return (
    <div
      className="studio-rail"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          document.getElementById("studio-menu")?.focus();
        }
      }}
    >
      <button
        id="studio-menu"
        aria-expanded={open}
        aria-controls="studio-links"
        onClick={() => set(!open)}
      >
        {entries.find((item) => item.path === path)?.title ?? "Menu admin"}
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav aria-label="Menu admin" id="studio-links" data-open={open}>
        <div className="studio-label">Ruang kerja</div>
        {entries.map(({ path: href, title }, i) => {
          const Icon = icons[i];
          return (
            <a
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
              {title}
            </a>
          );
        })}
        <form action={logout}>
          <button>
            <LogOut size={17} aria-hidden="true" />
            Keluar
          </button>
        </form>
      </nav>
    </div>
  );
}
