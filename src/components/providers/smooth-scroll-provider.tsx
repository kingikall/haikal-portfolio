"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

import Lenis from "lenis";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { lenisConfig } from "@/config/lenis";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis: Lenis | null = null;

    const update = (time: number) => {
      lenis?.raf(time * 1000);
    };

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    const destroyLenis = () => {
      gsap.ticker.remove(update);

      if (lenis) {
        lenis.off("scroll", handleScroll);
        lenis.destroy();
        lenis = null;
      }
    };

    const initializeLenis = () => {
      destroyLenis();

      if (mediaQuery.matches) return;

      lenis = new Lenis(lenisConfig);

      lenis.on("scroll", handleScroll);

      gsap.ticker.add(update);

      ScrollTrigger.refresh();
    };

    initializeLenis();

    mediaQuery.addEventListener(
      "change",
      initializeLenis
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        initializeLenis
      );

      destroyLenis();
    };
  }, []);

  return <>{children}</>;
}