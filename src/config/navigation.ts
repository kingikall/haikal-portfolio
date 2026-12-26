import {
  House,
  UserRound,
  Layers3,
  BriefcaseBusiness,
  FolderKanban,
  Award,
  Mail,
} from "lucide-react";

export const navigationItems = [
  {
    id: "home",
    href: "#home",
    icon: House,
    label: {
      id: "Beranda",
      en: "Home",
    },
  },
  {
    id: "about",
    href: "#about",
    icon: UserRound,
    label: {
      id: "Tentang",
      en: "About",
    },
  },
  {
    id: "skills",
    href: "#skills",
    icon: Layers3,
    label: {
      id: "Keahlian",
      en: "Skills",
    },
  },
  {
    id: "experience",
    href: "#experience",
    icon: BriefcaseBusiness,
    label: {
      id: "Pengalaman",
      en: "Experience",
    },
  },
  {
    id: "projects",
    href: "#projects",
    icon: FolderKanban,
    label: {
      id: "Proyek",
      en: "Projects",
    },
  },
  {
    id: "certificates",
    href: "#certificates",
    icon: Award,
    label: {
      id: "Sertifikat",
      en: "Certificates",
    },
  },
  {
    id: "contact",
    href: "#contact",
    icon: Mail,
    label: {
      id: "Kontak",
      en: "Contact",
    },
  },
] as const;

export type NavigationItem =
  (typeof navigationItems)[number];