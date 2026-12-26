import { Reveal } from "@/components/animations/reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { StaggerReveal } from "@/components/animations/stagger-reveal";

import { skillsData } from "@/config/skills";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-padding border-t border-border"
    >
      <div className="container-main">

        {/* SECTION LABEL */}

        <Reveal distance={20}>
          <div className="mb-16 flex items-center gap-4">

            <span className="text-label text-accent">
              02
            </span>

            <span className="text-label text-secondary">
              Skills & Technologies
            </span>

          </div>
        </Reveal>

        {/* SECTION TITLE */}

        <h2 className="text-display mb-20 max-sm:text-[10vw]">

          <TextReveal
            text="What I work"
            duration={1.2}
            stagger={0.08}
          />

          <TextReveal
            text="with."
            className="text-secondary"
            duration={1.3}
            delay={0.15}
          />

        </h2>

        {/* SKILLS LIST */}

        <StaggerReveal
          stagger={0.12}
          duration={1}
          distance={45}
          className="border-t border-border"
        >
          {skillsData.map((category) => (
            <div
              key={category.id}
              className="
                group
                grid
                grid-cols-1
                gap-6
                border-b
                border-border
                py-10
                md:grid-cols-12
                md:items-start
                md:gap-8
              "
            >

              {/* NUMBER */}

              <div className="md:col-span-1">
                <span
                  className="
                    text-label
                    text-secondary
                    transition-colors
                    duration-300
                    group-hover:text-accent
                  "
                >
                  {category.id}
                </span>
              </div>

              {/* CATEGORY */}

              <div className="md:col-span-5">
                <h3
                  className="
                    font-display
                    text-2xl
                    font-medium
                    tracking-tight
                    transition-smooth
                    group-hover:translate-x-2
                    md:text-3xl
                    lg:text-4xl
                  "
                >
                  {category.title}
                </h3>
              </div>

              {/* TECHNOLOGIES */}

              <div className="md:col-span-6">
                <ul className="flex flex-wrap gap-x-6 gap-y-3">

                  {category.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="
                        text-base
                        text-secondary
                        transition-colors
                        duration-300
                        hover:text-accent
                        md:text-lg
                      "
                    >
                      {technology}
                    </li>
                  ))}

                </ul>
              </div>

            </div>
          ))}
        </StaggerReveal>

      </div>
    </section>
  );
}