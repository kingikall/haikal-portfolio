import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Parallax } from "@/components/animations/parallax";
import { StaggerReveal } from "@/components/animations/stagger-reveal";

import { siteConfig } from "@/config/site";

const personalInfo = [
  {
    label: "Based in",
    value: "Tasikmalaya, Indonesia",
  },
  {
    label: "Education",
    value: "Universitas Bina Sarana Informatika",
  },
  {
    label: "Major",
    value: "Sistem Informasi",
  },
  {
    label: "Focus",
    value: "Web Development & E-Commerce",
  },
  {
    label: "Business",
    value: "PRIANGLAB & SEEGLOSS",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden border-t border-border"
    >
      <div className="container-main">

        {/* SECTION LABEL */}

        <Reveal distance={20}>
          <div className="mb-14 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-label text-accent">
                01
              </span>

              <span className="text-label text-secondary">
                About me
              </span>
            </div>

            <span className="text-label hidden text-secondary md:block">
              Behind the work
            </span>
          </div>
        </Reveal>

        {/* MAIN HEADLINE */}

        <h2 className="text-display mb-16 max-w-6xl max-sm:text-[8.5vw] md:mb-24">
          <TextReveal
            text="Technology meets"
            duration={1.3}
            stagger={0.1}
            rotation={4}
          />

          <TextReveal
            text="entrepreneurship."
            className="text-secondary"
            duration={1.4}
            delay={0.15}
            rotation={4}
          />
        </h2>

        {/* MAIN CONTENT */}

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-20">

          {/* LEFT COLUMN - PERSONAL PHOTO */}

          <div className="lg:col-span-5">
            <Reveal
              distance={60}
              duration={1.3}
            >
              <figure className="group">

                <Parallax
                  speed={5}
                  className="relative aspect-4/5 w-full overflow-hidden bg-surface"
                >
                  <div className="relative h-full w-full md:scale-[1.14]">
                    <Image
                      src="/images/profile/haikal.webp"
                      alt="Raia Haikal Rabbani"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="
                        object-cover
                        object-bottom
                        transition-[filter,transform,scale]
                        duration-700
                        ease-out
                        md:grayscale
                        md:group-hover:scale-[1.035]
                        md:group-hover:grayscale-0
                        motion-reduce:transition-none
                      "
                    />
                  </div>
                </Parallax>

                {/* PHOTO CAPTION */}

                <figcaption className="mt-5 flex items-center justify-between gap-4">
                  <span className="text-label text-secondary">
                    Fig. 01
                  </span>

                  <span className="h-px flex-1 bg-border" />

                  <span className="text-label text-secondary">
                    Haikal Rabbani
                  </span>
                </figcaption>

              </figure>
            </Reveal>
          </div>

          {/* RIGHT COLUMN - PERSONAL INFORMATION */}

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">

            {/* INTRODUCTION */}

            <Reveal distance={30}>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-accent" />

                <span className="text-label text-secondary">
                  A little about myself
                </span>
              </div>
            </Reveal>

            {/* PERSONAL NAME */}

            <h3
              className="
                mb-8
                font-display
                text-4xl
                font-medium
                leading-[1.1]
                tracking-tighter
                md:text-5xl
                xl:text-6xl
              "
            >
              <TextReveal
                text="Raia Haikal"
                duration={1.1}
              />

              <TextReveal
                text="Rabbani."
                className="text-accent"
                duration={1.2}
                delay={0.1}
              />
            </h3>

            {/* BIOGRAPHY */}

            <Reveal
              distance={30}
              duration={1}
              delay={0.1}
            >
              <p className="text-body-lg mb-6 text-secondary">
                Saya mahasiswa Sistem Informasi yang memiliki
                ketertarikan pada pengembangan website,
                teknologi, dan dunia bisnis digital.
              </p>
            </Reveal>

            <Reveal
              distance={30}
              duration={1}
              delay={0.15}
            >
              <p className="text-body mb-6 text-secondary">
                Sejak 2023, saya membangun PRIANGLAB,
                sebuah bisnis e-commerce yang bergerak
                di bidang suku cadang elektronik. Saya
                juga mengembangkan SEEGLOSS di bidang
                perawatan otomotif.
              </p>
            </Reveal>

            <Reveal
              distance={30}
              duration={1}
              delay={0.2}
            >
              <p className="text-body text-secondary">
                Pengalaman mengelola bisnis membuat saya
                memahami bagaimana teknologi dapat
                menyelesaikan masalah sehari-hari,
                mulai dari pengelolaan stok hingga
                efisiensi operasional.
              </p>
            </Reveal>

            {/* PERSONAL DETAILS */}

            <StaggerReveal
              className="mt-12 border-t border-border"
              stagger={0.08}
              distance={20}
              duration={0.8}
            >
              {personalInfo.map((info) => (
                <div
                  key={info.label}
                  className="
                    grid
                    grid-cols-1
                    gap-2
                    border-b
                    border-border
                    py-5
                    sm:grid-cols-[120px_1fr]
                    sm:gap-6
                  "
                >
                  <span className="text-label text-secondary">
                    {info.label}
                  </span>

                  <span className="text-sm font-medium md:text-base">
                    {info.value}
                  </span>
                </div>
              ))}
            </StaggerReveal>

            {/* SOCIAL LINK */}

            <Reveal
              distance={25}
              duration={1}
              delay={0.1}
            >
              <div className="mt-10">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    border-b
                    border-foreground
                    pb-2
                    text-base
                    font-medium
                    transition-colors
                    duration-300
                    hover:border-accent
                    hover:text-accent
                  "
                >
                  Let&apos;s connect

                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.6}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  />
                </a>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}