"use client";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { interfaceText } from "@/messages/interface";
import "./theme-switcher.css";
const listen = () => () => {};
const options = [
  ["light", Sun],
  ["dark", Moon],
  ["system", Monitor],
] as const;
export function ThemeSwitcher() {
  const { locale } = usePortfolioLanguage();
  const text = interfaceText[locale];
  const { theme, setTheme } = useTheme();
  const ready = useSyncExternalStore(
    listen,
    () => true,
    () => false,
  );
  return (
    <div
      className="rhr-themes"
      role="group"
      lang={locale}
      aria-label={text.theme}
    >
      {options.map(([key, Icon]) => (
        <button
          key={key}
          type="button"
          aria-label={text[key]}
          title={text[key]}
          aria-pressed={ready && theme === key}
          onClick={() => setTheme(key)}
        >
          <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
