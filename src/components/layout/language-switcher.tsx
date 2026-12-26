"use client";
import { useSyncExternalStore } from "react";
import { messages, type Locale } from "@/messages/portfolio";
import "./language-switcher.css";

const key = "haikal:locale:v1";
const changed = "haikal:locale-change";
let fallback: Locale | undefined;
function read(): Locale {
  if (fallback) return fallback;
  try {
    return localStorage.getItem(key) === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}
function subscribe(update: () => void) {
  function sync(event: StorageEvent) {
    if (event.key === key || event.key === null) {
      fallback = undefined;
      update();
    }
  }
  window.addEventListener("storage", sync);
  window.addEventListener(changed, update);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(changed, update);
  };
}
function choose(locale: Locale) {
  try {
    localStorage.setItem(key, locale);
    fallback = undefined;
  } catch {
    fallback = locale;
  }
  window.dispatchEvent(new Event(changed));
}
function server(): Locale {
  return "id";
}
export function usePortfolioLanguage() {
  const locale = useSyncExternalStore(subscribe, read, server);
  return { locale, t: messages[locale] };
}
export function LanguageSwitcher() {
  const { locale } = usePortfolioLanguage();
  return (
    <div
      className="rhr-language"
      role="group"
      lang={locale}
      aria-label={locale === "id" ? "Bahasa" : "Language"}
    >
      {(["id", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={locale === code}
          aria-label={code === "id" ? "ID — Bahasa Indonesia" : "EN — English"}
          onClick={() => choose(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
