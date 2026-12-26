"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { ANIMATION } from "@/config/animations";
import { cn } from "@/lib/utils/cn";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  rotation?: number;
  once?: boolean;
}

export function TextReveal({
  text,
  className,
  delay = 0,
  duration = 1.2,
  stagger = 0.08,
  rotation = 4,
  once = true,
}: TextRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  const words = text.trim().split(/\s+/);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const elements =
            container.querySelectorAll("[data-reveal-word]");

          gsap.fromTo(
            elements,
            {
              yPercent: 115,
              rotation,
              opacity: 0,
              transformOrigin: "left bottom",
            },
            {
              yPercent: 0,
              rotation: 0,
              opacity: 1,
              duration,
              delay,
              stagger,

              ease: ANIMATION.ease.reveal,

              scrollTrigger: {
                trigger: container,
                start: "top 88%",
                once,
                toggleActions: once
                  ? "play none none none"
                  : "play none none reverse",
              },
            }
          );
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [
        text,
        delay,
        duration,
        stagger,
        rotation,
        once,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <span
      ref={containerRef}
      className={cn("block", className)}
    >
      <span className="sr-only">
        {text}
      </span>

      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>

            <span
              className="inline-block overflow-hidden align-bottom"
              style={{
                paddingBlock: "0.12em",
                marginBlock: "-0.12em",
              }}
            >
              <span
                data-reveal-word
                className="inline-block"
              >
                {word}
              </span>
            </span>

            {index < words.length - 1 && " "}

          </span>
        ))}
      </span>
    </span>
  );
}