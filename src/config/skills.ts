export const skillsData = [
  {
    id: "01",
    title: "Frontend",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },

  {
    id: "02",
    title: "Backend & Database",
    technologies: [
      "PHP",
      "MySQL",
      "Firebase",
      "Firestore",
      "Supabase",
    ],
  },

  {
    id: "03",
    title: "Creative Development",
    technologies: [
      "Three.js",
      "GSAP",
      "React Three Fiber",
      "Motion",
      "Lenis",
    ],
  },

  {
    id: "04",
    title: "Tools & Workflow",
    technologies: [
      "Visual Studio Code",
      "Git",
      "GitHub",
      "Vercel",
      "pnpm",
    ],
  },

  {
    id: "05",
    title: "Entrepreneurship",
    technologies: [
      "E-Commerce",
      "Digital Marketing",
      "Product Management",
      "Marketplace Management",
      "Business Development",
    ],
  },
] as const;

export type SkillCategory =
  (typeof skillsData)[number];