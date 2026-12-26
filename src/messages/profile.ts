import type { Locale } from "./portfolio";
type Copy = {
  about: string;
  behind: string;
  title: [string, string];
  intro: string;
  bio: string[];
  facts: [string, string][];
  connect: string;
  skills: string;
  heading: string;
  rows: [string, string, string][];
};
export const profile = {
  id: {
    about: "Tentang saya",
    behind: "Di balik karya",
    title: ["Teknologi dan", "bisnis."],
    intro: "Perkenalan singkat",
    bio: [
      "Saya Raia Haikal Rabbani, mahasiswa Sistem Informasi di Tasikmalaya. Saya belajar membuat aplikasi web sambil mengelola dua usaha.",
      "Sejak 2023, saya menjual suku cadang elektronik lewat PRIANGLAB. Di SEEGLOSS, saya mengembangkan produk perawatan kendaraan.",
      "Mengurus pesanan membuat saya sering memikirkan satu hal sederhana. Kalau lima barang ada di rak dan dua sudah dipesan, bagaimana supaya toko hanya menawarkan tiga? Pertanyaan seperti ini yang membuat saya tertarik membangun sistem stok.",
    ],
    facts: [
      ["Domisili", "Tasikmalaya, Indonesia"],
      ["Kampus", "Universitas Bina Sarana Informatika"],
      ["Program studi", "Sistem Informasi"],
      ["Fokus", "Pengembangan web dan e-commerce"],
      ["Usaha", "PRIANGLAB dan SEEGLOSS"],
    ],
    connect: "Hubungi saya di Instagram",
    skills: "Keahlian",
    heading: "Cara saya bekerja",
    rows: [
      [
        "Antarmuka web",
        "Saya membuat halaman responsif dan mengatur gerak elemen saat pengunjung menggulir halaman.",
        "Next.js · React · TypeScript · Tailwind CSS · GSAP",
      ],
      [
        "Data dan aplikasi",
        "Saya merancang alur pencatatan transaksi di MyDuit dan pengelolaan stok untuk PRIANGLAB.",
        "PHP · MySQL · Firestore",
      ],
      [
        "Operasional toko",
        "Saya mengelola katalog, mengecek stok, dan menyiapkan pesanan untuk pelanggan.",
        "Shopee · TikTok Shop",
      ],
    ],
  },
  en: {
    about: "About me",
    behind: "Behind the work",
    title: ["Technology and", "business."],
    intro: "A little about me",
    bio: [
      "I’m Raia Haikal Rabbani, an Information Systems student in Tasikmalaya. I’m learning to build web apps while running two businesses.",
      "I’ve sold electronic spare parts through PRIANGLAB since 2023. At SEEGLOSS, I develop vehicle care products.",
      "Packing orders got me thinking about a simple question. If there are five parts on the shelf and two are already reserved, how do I make sure the store only offers three? That’s what drew me to building inventory software.",
    ],
    facts: [
      ["Based in", "Tasikmalaya, Indonesia"],
      ["University", "Universitas Bina Sarana Informatika"],
      ["Major", "Information Systems"],
      ["Focus", "Web development and e-commerce"],
      ["Businesses", "PRIANGLAB and SEEGLOSS"],
    ],
    connect: "Connect on Instagram",
    skills: "Skills",
    heading: "How I work",
    rows: [
      [
        "Web interfaces",
        "I build responsive pages and fine-tune how elements move as visitors scroll.",
        "Next.js · React · TypeScript · Tailwind CSS · GSAP",
      ],
      [
        "Data and apps",
        "I design workflows for recording transactions in MyDuit and managing inventory at PRIANGLAB.",
        "PHP · MySQL · Firestore",
      ],
      [
        "Store operations",
        "I manage product listings, check stock, and pack orders for customers.",
        "Shopee · TikTok Shop",
      ],
    ],
  },
} satisfies Record<Locale, Copy>;
