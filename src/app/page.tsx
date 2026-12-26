import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactSection } from "@/components/sections/contact-section";
import { CredentialsSection } from "@/components/sections/credentials-section";
import { BusinessSection } from "@/components/sections/business-section";
import { JourneySection } from "@/components/sections/journey-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { FloatingDock } from "@/components/layout/floating-dock";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { HeroSection } from "@/components/sections/hero-section";
import {
  AboutSection,
  SkillsSection,
} from "@/components/sections/profile-bilingual";
import { Magnetic } from "@/components/animations/magnetic";
import {
  PersonalMark,
  PortfolioIntro,
} from "@/components/animations/portfolio-intro";

import "@/styles/portfolio-polish.css";

import { homeMetadata, person } from "../lib/portfolio-seo";
export const metadata = homeMetadata;
export default function Home() {
  return (
    <div id="home" className="relative bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioIntro />
      <FloatingDock />
      <header className="container-main rhr-header py-8">
        <Magnetic strength={0.25}>
          <a
            href="#home"
            aria-label="Raia Haikal Rabbani"
            className="inline-flex items-center py-2"
          >
            <PersonalMark />
          </a>
        </Magnetic>
        <div className="rhr-preferences">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </header>
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <BusinessSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
