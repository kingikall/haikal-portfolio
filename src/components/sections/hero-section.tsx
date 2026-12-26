"use client";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

import { Magnetic } from "@/components/animations/magnetic";
import { TitaniumArt } from "../three/titanium-art";
import "./hero-section.css";

export function HeroSection() {
  const { locale, t } = usePortfolioLanguage();
  return (
    <section
      id="hero"
      lang={locale}
      aria-labelledby="hero-title"
      className="container-main rhr-hero"
    >
      <div className="rhr-copy">
        <div className="text-label text-secondary rhr-place">
          <span aria-hidden="true" className="bg-accent" />
          Tasikmalaya, Indonesia
        </div>
        <h1 id="hero-title" className="text-hero">
          Raia Haikal
          <br />
          Rabbani<span className="text-accent">.</span>
        </h1>
        <p className="text-body-lg text-secondary">{t.role}</p>
        <div className="rhr-actions">
          <Button href="#projects" size="lg" strength={0.18}>
            {t.explore}
          </Button>
          <Button href="#contact" variant="secondary" size="lg" strength={0.18}>
            {t.connect}
          </Button>
        </div>
      </div>
      <TitaniumArt />
      <div className="rhr-down">
        <Magnetic strength={0.35}>
          <a
            href="#about"
            aria-label={t.aboutLink}
            className="border border-border-strong rounded-full hover:text-accent"
          >
            <ArrowDown size={19} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </Magnetic>
        <span className="text-label text-secondary">{t.scroll}</span>
      </div>
    </section>
  );
}
