"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    if (!cursor || !dot || !ring || !label) return;

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        let visible = false;
        let activeMode = "";

        gsap.set(cursor, {
          autoAlpha: 0,
        });

        gsap.set([dot, ring], {
          xPercent: -50,
          yPercent: -50,
        });

        const dotX = gsap.quickSetter(dot, "x", "px");
        const dotY = gsap.quickSetter(dot, "y", "px");

        const ringX = gsap.quickTo(ring, "x", {
          duration: 0.35,
          ease: "power3.out",
        });

        const ringY = gsap.quickTo(ring, "y", {
          duration: 0.35,
          ease: "power3.out",
        });

        const showCursor = () => {
          if (visible) return;

          visible = true;

          document.documentElement.classList.add(
            "custom-cursor-active"
          );

          gsap.to(cursor, {
            autoAlpha: 1,
            duration: 0.2,
            overwrite: true,
          });
        };

        const hideCursor = () => {
          visible = false;

          document.documentElement.classList.remove(
            "custom-cursor-active"
          );

          gsap.to(cursor, {
            autoAlpha: 0,
            duration: 0.15,
            overwrite: true,
          });
        };

        const updateMode = (mode: string) => {
          if (activeMode === mode) return;

          activeMode = mode;

          const isInteractive = mode === "interactive";
          const isView = mode === "view";

          gsap.to(ring, {
            width: isView ? 84 : isInteractive ? 62 : 36,
            height: isView ? 84 : isInteractive ? 62 : 36,

            backgroundColor: isView
              ? "#ff5722"
              : isInteractive
                ? "rgba(255, 87, 34, 0.12)"
                : "rgba(255, 87, 34, 0)",

            borderColor:
              isInteractive || isView
                ? "#ff5722"
                : "rgba(255, 87, 34, 0.6)",

            duration: 0.35,
            ease: "power3.out",
            overwrite: "auto",
          });

          gsap.to(dot, {
            opacity: isView ? 0 : 1,
            duration: 0.2,
            overwrite: "auto",
          });

          gsap.to(label, {
            opacity: isView ? 1 : 0,
            scale: isView ? 1 : 0.7,
            duration: 0.25,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        const handlePointerMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") {
            hideCursor();
            return;
          }

          const target = event.target;

          if (!(target instanceof Element)) return;

          if (
            target.closest(
              "input, textarea, select, [contenteditable='true'], [data-cursor='native']"
            )
          ) {
            hideCursor();
            return;
          }

          const x = event.clientX;
          const y = event.clientY;

          if (!visible) {
            gsap.set(ring, { x, y });
          }

          showCursor();

          dotX(x);
          dotY(y);

          ringX(x);
          ringY(y);

          if (target.closest("[data-cursor='view']")) {
            updateMode("view");
          } else if (
            target.closest(
              "a, button, [role='button'], [data-cursor='interactive']"
            )
          ) {
            updateMode("interactive");
          } else {
            updateMode("default");
          }
        };

        const handlePointerDown = () => {
          gsap.to(ring, {
            scale: 0.75,
            duration: 0.15,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const handlePointerUp = () => {
          gsap.to(ring, {
            scale: 1,
            duration: 0.45,
            ease: "back.out(2)",
            overwrite: "auto",
          });
        };

        const handleLeave = () => {
          hideCursor();
          handlePointerUp();
        };

        window.addEventListener(
          "pointermove",
          handlePointerMove
        );

        window.addEventListener(
          "pointerdown",
          handlePointerDown
        );

        window.addEventListener(
          "pointerup",
          handlePointerUp
        );

        window.addEventListener(
          "pointercancel",
          handleLeave
        );

        document.documentElement.addEventListener(
          "pointerleave",
          handleLeave
        );

        window.addEventListener("blur", handleLeave);

        return () => {
          window.removeEventListener(
            "pointermove",
            handlePointerMove
          );

          window.removeEventListener(
            "pointerdown",
            handlePointerDown
          );

          window.removeEventListener(
            "pointerup",
            handlePointerUp
          );

          window.removeEventListener(
            "pointercancel",
            handleLeave
          );

          document.documentElement.removeEventListener(
            "pointerleave",
            handleLeave
          );

          window.removeEventListener("blur", handleLeave);

          document.documentElement.classList.remove(
            "custom-cursor-active"
          );

          gsap.killTweensOf([cursor, dot, ring, label]);
        };
      }
    );

    return () => {
      media.revert();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="
        pointer-events-none
        invisible
        fixed
        inset-0
        z-900
        opacity-0
      "
    >
      {/* CURSOR DOT */}

      <div
        ref={dotRef}
        className="
          absolute
          top-0
          left-0
          h-2
          w-2
          rounded-full
          bg-accent
          will-change-transform
        "
      />

      {/* CURSOR RING */}

      <div
        ref={ringRef}
        className="
          absolute
          top-0
          left-0
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          border
          border-accent/60
          will-change-transform
        "
      >
        <span
          ref={labelRef}
          className="
            font-mono
            text-[10px]
            font-semibold
            tracking-widest
            text-black
            uppercase
            opacity-0
          "
        >
          View
        </span>
      </div>
    </div>
  );
}