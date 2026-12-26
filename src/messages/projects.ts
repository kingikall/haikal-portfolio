import type { portfolioProjects } from "@/config/portfolio-projects";
import type { Locale } from "./portfolio";

type Project = (typeof portfolioProjects)[number];
type Story = {
  category: string;
  role: string;
  field: string;
  lead: string;
  context: string;
  approach: string;
  detail: string;
  tags: readonly string[];
};

export const projectLabels = {
  id: {
    label: "Portofolio",
    title: "Proyek pilihan",
    previous: "Proyek sebelumnya",
    next: "Proyek berikutnya",
    open: "Lihat detail",
    close: "Tutup detail",
    challenge: "Tantangan",
    approach: "Pendekatan saya",
  },
  en: {
    label: "Portfolio",
    title: "Selected projects",
    previous: "Previous project",
    next: "Next project",
    open: "View details for",
    close: "Close details",
    challenge: "The challenge",
    approach: "My approach",
  },
} satisfies Record<Locale, Record<string, string>>;

const english: Record<Project["id"], Story> = {
  prianglab: {
    category: "E-commerce · Electronics",
    role: "Business owner",
    field: "Store operations",
    lead: "I manage electronic spare parts orders from the shelf to the shipping desk.",
    context:
      "Two components can look almost identical yet have different product codes. When several customers order at once, I also need to know how many units I can still sell.",
    approach:
      "Since opening PRIANGLAB in 2023, I’ve used what I learn in the shop to design a process for checking SKUs and reserving stock. If there are five units on the shelf and two are already reserved, the store should show three available.",
    detail: "Inventory system design",
    tags: ["SKU", "Barcodes", "Inventory management"],
  },
  myduit: {
    category: "Web app · Finance",
    role: "Developer",
    field: "Personal finance",
    lead: "MyDuit tracks spending while keeping transfers between my own accounts separate.",
    context:
      "Moving money from my bank account to a digital wallet lowers my bank balance. Counting that transfer as a purchase would inflate my monthly spending.",
    approach:
      "I designed MyDuit around three transaction types — income, expenses and transfers. For a transfer of Rp100,000 with no fees, the app subtracts that amount from one account and adds it to the other.",
    detail: "In development",
    tags: ["PHP", "MySQL", "Transaction tracking"],
  },
  seegloss: {
    category: "Brand · Vehicle care",
    role: "Business owner",
    field: "Motorcycle care",
    lead: "I help riders choose the right product for the part of their motorcycle they want to clean.",
    context:
      "Washing the bodywork and removing oily grime around the engine call for different products. A product name alone can leave shoppers guessing.",
    approach:
      "I group products by what they do, from vehicle shampoo to engine degreaser and polish. Each listing explains the pack size and which accessories come with it, such as a brush or sponge.",
    detail: "Brand development",
    tags: ["Product catalog", "Marketplaces", "Product descriptions"],
  },
};
export function projectStory(project: Project, locale: Locale): Story {
  return locale === "en" ? (english[project.id] ?? project) : project;
}
