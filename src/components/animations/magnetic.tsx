"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils/cn";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  duration?: number;
}

export function Magnetic({
  children,
  className,
  strength = 0.3,
  duration = 0.4,
}: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const content = contentRef.current;

      if (!container || !content) return;

      const media = gsap.matchMedia();

      media.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const moveX = gsap.quickTo(content, "x", {
            duration,
            ease: "power3.out",
          });

          const moveY = gsap.quickTo(content, "y", {
            duration,
            ease: "power3.out",
          });

          const handleMouseMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;

            const rect = container.getBoundingClientRect();

            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const offsetX = event.clientX - centerX;
            const offsetY = event.clientY - centerY;

            moveX(offsetX * strength);
            moveY(offsetY * strength);
          };

          const handleMouseLeave = () => {
            moveX.tween.pause();
            moveY.tween.pause();

            gsap.to(content, {
              x: 0,
              y: 0,
              duration: 0.85,
              ease: "elastic.out(1, 0.45)",
              overwrite: "auto",
            });
          };

          container.addEventListener(
            "pointermove",
            handleMouseMove
          );

          container.addEventListener(
            "pointerleave",
            handleMouseLeave
          );

          container.addEventListener(
            "pointercancel",
            handleMouseLeave
          );

          return () => {
            container.removeEventListener(
              "pointermove",
              handleMouseMove
            );

            container.removeEventListener(
              "pointerleave",
              handleMouseLeave
            );

            container.removeEventListener(
              "pointercancel",
              handleMouseLeave
            );

            gsap.killTweensOf(content);

            gsap.set(content, {
              clearProps: "transform",
            });
          };
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [strength, duration],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={cn("inline-flex", className)}
    >
      <div
        ref={contentRef}
        className="inline-flex"
      >
        {children}
      </div>
    </div>
  );
}