"use client";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { interfaceText } from "@/messages/interface";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./portfolio-intro.css";

const SESSION_KEY = "haikal:intro:v1";

// Kedua huruf R berbagi batang dengan H di tengah.
const wing =
  "M100 80V0H144L162 18V40L146 54L166 80H144L124 52V40H140L145 35V23L139 17H117V80Z";

export function PersonalMark({ metal = false }: { metal?: boolean }) {
  const fill = metal ? "url(#rhr-metal)" : "currentColor";
  return (
    <svg
      viewBox="0 0 166 80"
      width="62"
      height="30"
      aria-hidden="true"
      focusable="false"
    >
      {metal && (
        <defs>
          <linearGradient id="rhr-metal" x1="0" y1="0" x2="0.28" y2="1">
            <stop stopColor="#fafafa" />
            <stop offset=".36" stopColor="#b8bbc2" />
            <stop offset=".53" stopColor="#858993" />
            <stop offset=".59" stopColor="#e7e8eb" />
            <stop offset="1" stopColor="#a2a6b0" />
          </linearGradient>
          <linearGradient
            id="rhr-glint"
            gradientUnits="userSpaceOnUse"
            x1="-60"
            x2="-10"
            y1="0"
            y2="12"
          >
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".5" stopColor="white" stopOpacity=".88" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      )}
      <g data-piece="left">
        <path transform="translate(166 0) scale(-1 1)" fill={fill} d={wing} />
      </g>
      <path data-piece="middle" fill="#ff5722" d="M66 32H100V48H66Z" />
      <g data-piece="right">
        <path fill={fill} d={wing} />
      </g>
      {metal && (
        <g data-shine="" opacity="0" fill="url(#rhr-glint)">
          <path d={wing} />
          <path d="M66 80V0H22L4 18V40L20 54L0 80H22L42 52V40H26L21 35V23L27 17H49V80Z" />
        </g>
      )}
    </svg>
  );
}

export function PortfolioIntro() {
  const { locale } = usePortfolioLanguage();
  const text = interfaceText[locale];
  useLayoutEffect(() => {
    const html = document.documentElement;
    const previous = html.lang;
    html.lang = locale;
    return () => {
      html.lang = previous;
    };
  }, [locale]);
  const dialog = useRef<HTMLDialogElement>(null);
  const skip = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const panel = dialog.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !panel ||
      !panel.showModal ||
      motion.matches ||
      location.hash ||
      window.scrollY > 0
    )
      return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }

    const root = document.documentElement;
    const before = root.style.overflow;
    const compact =
      window.matchMedia("(max-width: 767px)").matches ||
      root.dataset.performance === "low";
    let finished = false;
    let timer = 0;
    const counter = panel.querySelector("output")!;
    const hero = Array.from(
      document.querySelectorAll<HTMLElement>("#hero > *"),
    );
    const progress = { value: 0 };
    const duration = compact ? 1.25 : 2.35;

    panel.showModal();
    root.style.overflow = "hidden";
    const timeline = gsap.timeline({ paused: true });

    function finish() {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      timeline.kill();
      root.style.overflow = before;
      panel?.close();
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* Penyimpanan dibatasi */
      }
    }

    timer = window.setTimeout(finish, 4600);

    const ctx = gsap.context(() => {
      timeline
        .from(
          '[data-piece="left"]',
          { x: -34, opacity: 0, duration: 0.68, ease: "power3.out" },
          0,
        )
        .from(
          '[data-piece="right"]',
          { x: 34, opacity: 0, duration: 0.68, ease: "power3.out" },
          0,
        )
        .from(
          '[data-piece="middle"]',
          { scaleX: 0, transformOrigin: "center", duration: 0.32 },
          0.3,
        )
        .from(
          ".rhr-name",
          { yPercent: 110, duration: 0.54, ease: "power3.out" },
          0.48,
        )
        .to(
          progress,
          {
            value: 100,
            duration,
            ease: "power1.inOut",
            onUpdate: () => {
              counter.textContent = String(Math.floor(progress.value)).padStart(
                3,
                "0",
              );
            },
          },
          0,
        )
        .from(".rhr-track i", { scaleX: 0, duration, ease: "power1.inOut" }, 0);

      if (!compact) {
        timeline.set("[data-shine]", { attr: { opacity: 1 } }, 0.75).to(
          "#rhr-glint",
          {
            attr: { gradientTransform: "translate(235 0)" },
            duration: 1.04,
            ease: "power2.inOut",
          },
          0.75,
        );
      }

      timeline
        .to(
          ".rhr-center",
          { opacity: 0, y: -16, duration: 0.26 },
          duration - 0.14,
        )
        .to(
          panel,
          {
            yPercent: -100,
            duration: compact ? 0.42 : 0.7,
            ease: "power3.inOut",
          },
          duration,
        )
        .call(finish);
    }, panel);

    // Hero hanya dianimasikan saat tirai terbuka. Skip selalu memulihkan posisinya.
    const entrance = gsap.from(hero, {
      y: compact ? 10 : 24,
      duration: 0.5,
      stagger: 0.045,
      ease: "power3.out",
      paused: true,
      immediateRender: false,
    });
    timeline.call(() => entrance.play(), [], duration + 0.12);

    const cancel = (event: Event) => {
      event.preventDefault();
      skip.current();
    };
    const stop = () => {
      entrance.revert();
      finish();
    };
    skip.current = stop;
    panel.addEventListener("cancel", cancel);

    motion.addEventListener("change", stop);
    timeline.play();
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", stop);
      panel.removeEventListener("cancel", cancel);
      timeline.kill();
      ctx.revert();
      entrance.revert();
      if (!finished) {
        root.style.overflow = before;
        panel.close();
      }
      skip.current = () => {};
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="rhr-intro"
      lang={locale}
      aria-label={text.intro}
      data-cursor="native"
      data-lenis-prevent=""
    >
      <div className="rhr-frame">
        <div className="rhr-top">
          <span>{text.portfolio} / 2026</span>
          <button type="button" onClick={() => skip.current()}>
            {text.skip} ↗
          </button>
        </div>
        <div className="rhr-center">
          <PersonalMark metal />
          <div className="rhr-mask">
            <div className="rhr-name">Raia Haikal Rabbani</div>
          </div>
        </div>
        <div aria-hidden="true">
          <div className="rhr-bottom">
            <span>Tasikmalaya, ID</span>
            <output aria-live="off">000</output>
          </div>
          <div className="rhr-track">
            <i />
          </div>
        </div>
      </div>
    </dialog>
  );
}
