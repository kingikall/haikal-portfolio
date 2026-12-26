"use client";
import { initial, type Snapshot } from "../../lib/profile-data";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Parallax } from "@/components/animations/parallax";
import { StaggerReveal } from "@/components/animations/stagger-reveal";
import { usePortfolioLanguage } from "@/components/layout/language-switcher";
import { siteConfig } from "@/config/site";
import { profile } from "@/messages/profile";
import "./profile-bilingual.css";

export function AboutView({
  row,
  instagram = siteConfig.social.instagram,
}: {
  row: Snapshot | null;
  instagram?: string;
}) {
  const { locale } = usePortfolioLanguage();
  const copy = {
    ...profile[locale],
    ...(row
      ? row[locale === "id" ? "content_id" : "content_en"]
      : initial()[locale]),
  };
  return (
    <section
      id="about"
      lang={locale}
      aria-labelledby="bio-heading"
      className="section-padding border-t border-border rhr-profile"
    >
      <div className="container-main">
        <Reveal distance={20}>
          <div className="bio-label text-label text-secondary">
            <span className="text-accent">01</span>
            {copy.about}
            <span>{copy.behind}</span>
          </div>
        </Reveal>
        <h2 id="bio-heading" key={locale} className="font-display">
          <TextReveal text={copy.title[0]} duration={1.1} rotation={4} />
          <TextReveal
            text={copy.title[1]}
            className="text-secondary"
            delay={0.12}
            rotation={4}
          />
        </h2>
        <div className="bio-grid">
          <Reveal distance={36}>
            <figure>
              <Parallax speed={5} className="bio-photo">
                <Image
                  unoptimized={!!row?.has_cover}
                  src={
                    row?.has_cover
                      ? "/api/portrait?v=" + row.revision
                      : "/images/profile/haikal.webp"
                  }
                  alt={copy.first + " " + copy.last}
                  fill
                  sizes="(max-width: 900px) 90vw, 40vw"
                />
              </Parallax>
              <figcaption className="text-label text-secondary">
                Fig. 01 <span /> {copy.caption}
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <Reveal distance={20}>
              <div className="bio-label text-label text-secondary">
                <i aria-hidden="true" />
                {copy.intro}
              </div>
            </Reveal>
            <h3 className="font-display">
              <TextReveal text={copy.first} />
              <TextReveal
                text={copy.last + "."}
                className="text-accent"
                delay={0.1}
              />
            </h3>
            {copy.bio.map((p, i) => (
              <Reveal key={i} distance={22}>
                <p className="text-secondary">{p}</p>
              </Reveal>
            ))}
            <StaggerReveal
              className="bio-facts"
              stagger={0.08}
              distance={16}
              duration={0.8}
            >
              {copy.facts.map(([label, value], i) => (
                <div key={i}>
                  <span className="text-label text-secondary">{label}</span>
                  <span>{value}</span>
                </div>
              ))}
            </StaggerReveal>
            <a
              className="bio-social"
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.connect} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function SkillsView({ row }: { row: Snapshot | null }) {
  const { locale } = usePortfolioLanguage();
  const copy = {
    ...profile[locale],
    ...(row
      ? row[locale === "id" ? "content_id" : "content_en"]
      : initial()[locale]),
  };
  return (
    <section
      id="skills"
      lang={locale}
      aria-labelledby="skills-heading"
      className="section-padding border-t border-border rhr-profile"
    >
      <div className="container-main">
        <Reveal distance={20}>
          <div className="bio-label text-label text-secondary">
            <span className="text-accent">02</span>
            {copy.skills}
          </div>
        </Reveal>
        <h2 id="skills-heading" key={locale} className="font-display">
          <TextReveal text={copy.heading.replace(/[.]$/, "") + "."} />
        </h2>
        <StaggerReveal
          className="bio-list"
          stagger={0.09}
          distance={18}
          duration={0.85}
        >
          {copy.rows.map(([title, description, tools], i) => (
            <article key={i}>
              <span className="text-label text-accent" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display">{title}</h3>
              <div>
                <p>{description}</p>
                <p className="text-secondary">{tools}</p>
              </div>
            </article>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
