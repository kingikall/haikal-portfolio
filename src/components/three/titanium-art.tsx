"use client";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function TitaniumArt() {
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
    const id = requestAnimationFrame(setup);
    query.addEventListener("change", setup);
    return () => {
      generation++;
      cancelAnimationFrame(id);
      query.removeEventListener("change", setup);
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
