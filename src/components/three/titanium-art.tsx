"use client";
import { preload } from "react-dom";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function TitaniumArt() {
  preload("/images/rhr-titanium.webp", { as: "image", fetchPriority: "high" });
  const { t } = usePortfolioLanguage();
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let generation = 0;
    function setup() {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      if (
        !canvas ||
        query.matches ||
        document.documentElement.dataset.performance === "low"
      )
        return;
      const target = canvas;
      void import("./titanium")
        .then(({ mountTitanium }) => {
          if (current === generation) dispose = mountTitanium(target);
        })
        .catch(() => {
          delete target.dataset.ready;
        });
    }
    const element = canvas;
    let visible = false;
    let started = false;
    let cancelWait = () => {};
    function scheduleTitanium() {
      cancelWait();
      if (query.matches) {
        started = false;
        setup();
        return;
      }
      if (started || !visible || document.hidden ||
          element.dataset.paused === "true" || document.readyState !== "complete") return;
      const begin = () => {
        if (!visible || document.hidden || query.matches ||
            element.dataset.paused === "true" || started ||
            document.documentElement.dataset.performance === "low") return;
        started = true;
        setup();
      };
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(begin, { timeout: 1200 });
        cancelWait = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(begin, 150);
        cancelWait = () => window.clearTimeout(id);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      scheduleTitanium();
    });
    observer.observe(element);
    window.addEventListener("load", scheduleTitanium);
    document.addEventListener("visibilitychange", scheduleTitanium);
    element.addEventListener("rhr-playback", scheduleTitanium);
    query.addEventListener("change", scheduleTitanium);
    return () => {
      generation++;
      observer.disconnect();
      cancelWait();
      window.removeEventListener("load", scheduleTitanium);
      document.removeEventListener("visibilitychange", scheduleTitanium);
      element.removeEventListener("rhr-playback", scheduleTitanium);
      query.removeEventListener("change", scheduleTitanium);
      dispose?.();
    };
  }, []);
  useEffect(() => {
    ref.current?.dispatchEvent(new Event("rhr-playback"));
  }, [paused]);
  return (
    <div className="rhr-art">
      <canvas ref={ref} data-paused={paused} aria-hidden="true" />
      <div className="rhr-poster" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? t.play : t.pause}
      >
        {paused ? (
          <Play size={16} aria-hidden="true" />
        ) : (
          <Pause size={16} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
