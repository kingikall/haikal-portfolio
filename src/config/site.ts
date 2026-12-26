export const siteConfig = {
  name: "Raia Haikal Rabbani",

  shortName: "Haikal",

  initials: "RHR",

  role: "Developer & Entrepreneur",

  location: {
    city: "Tasikmalaya",
    province: "Jawa Barat",
    country: "Indonesia",
    timezone: "Asia/Jakarta",
  },

  education: {
    university: "Universitas Bina Sarana Informatika",
    major: "Sistem Informasi",
  },

  social: {
    instagram: "https://www.instagram.com/r.haikalrabbani/",
    github: "",
    linkedin: "",
    whatsapp: "",
  },

  contact: {
    email: "",
  },

  business: [
    {
      name: "PRIANGLAB",
      industry: "Electronic Spare Parts",
    },
    {
      name: "SEEGLOSS",
      industry: "Automotive Care",
    },
  ],

  languages: ["id", "en"],

  defaultLanguage: "id",

  defaultTheme: "dark",

} as const;

export type SiteConfig = typeof siteConfig;