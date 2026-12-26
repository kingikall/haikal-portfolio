import type { Locale } from "./portfolio";

export const highlights = {
  id: {
    experience: "Pengalaman & pendidikan",
    journey: "Perjalanan saya",
    read: "Baca cerita",
    hide: "Tutup cerita",
    business: "Bisnis",
    ventures: "Usaha saya",
    choose: "Pilih usaha",
    shop: "Sejak 2023, saya menjual suku cadang elektronik lewat Shopee dan TikTok Shop. Di balik setiap pesanan, saya perlu memastikan kode barang, stok di rak, dan isi paket cocok.",
    care: "Di SEEGLOSS, saya mengelompokkan produk perawatan motor berdasarkan bagian yang ingin dibersihkan pembeli, dari area mesin hingga bodi.",
    note: "Capaian toko yang pernah saya catat. Angka omzet menunjukkan penjualan kotor dalam satu bulan.",
    highlights: "Pencapaian",
    contributions: "Kontribusi",
    both: "Kontribusi & sertifikat",
    certs: "Sertifikat",
    education: "Materi edukasi",
    title: "Jualan di marketplace",
    description:
      "Untuk perajin bambu di Kampung Cikiray, Salawu, saya menyiapkan materi tentang cara menjelaskan produk kepada pembeli yang belum pernah melihatnya secara langsung.",
    summary: "Ringkasan materi",
    close: "Tutup pratinjau",
    failed: "Pratinjau tidak tersedia. Periksa file asli.",
    open: "Buka dokumen asli",
    notes: [
      [
        "Foto",
        "Ambil satu foto anyaman secara utuh dan satu foto jarak dekat. Letakkan benda pembanding agar pembeli bisa memperkirakan ukurannya.",
      ],
      [
        "Judul",
        "Ganti judul umum seperti “Keranjang bagus” dengan rincian yang dicari pembeli, misalnya “Keranjang bambu anyaman untuk hampers”. Tambahkan ukuran sesuai produk.",
      ],
      [
        "Pengiriman",
        "Ukur dan timbang barang setelah dibungkus. Masukkan berat serta ukuran paket itu saat mengatur pengiriman di marketplace.",
      ],
    ],
  },
  en: {
    experience: "Experience & education",
    journey: "My journey",
    read: "Read story",
    hide: "Close story",
    business: "Business",
    ventures: "My businesses",
    choose: "Choose a business",
    shop: "I’ve sold electronic spare parts on Shopee and TikTok Shop since 2023. For every order, I check the product code against the stock on the shelf and the parts in the package.",
    care: "At SEEGLOSS, I organize motorcycle care products by the part a customer wants to clean, from the engine to the bodywork.",
    note: "These are past store milestones. The revenue figure represents gross sales in a single month.",
    highlights: "Highlights",
    contributions: "Contributions",
    both: "Contributions & certificates",
    certs: "Certificates",
    education: "Learning materials",
    title: "Selling on online marketplaces",
    description:
      "I prepared a guide for bamboo artisans in Kampung Cikiray, Salawu, on how to describe their products to buyers who can’t see them in person.",
    summary: "What the guide covers",
    close: "Close preview",
    failed: "Preview unavailable. Open the original document.",
    open: "Open original document",
    notes: [
      [
        "Photos",
        "Show the whole piece and a close-up of the weave. Include a familiar object for scale.",
      ],
      [
        "Titles",
        "Replace a vague title like “Nice basket” with details buyers search for, such as “Woven bamboo basket for gift hampers”. Include the dimensions.",
      ],
      [
        "Shipping",
        "Weigh and measure the item after packing it. Use the package weight and dimensions when setting up shipping on the marketplace.",
      ],
    ],
  },
} as const satisfies Record<
  Locale,
  Record<string, string | readonly (readonly [string, string])[]>
>;

type Entry = { title: string; role: string; summary: string; detail: string };
export const stories: Partial<Record<string, Entry>> = {
  PRIANGLAB: {
    title: "PRIANGLAB",
    role: "Owner of an electronic spare parts store",
    summary:
      "I opened an online shop and manage its listings, stock and orders across marketplaces.",
    detail:
      "Two parts can look almost identical. I started designing a way to check item codes before shipping because product names alone can be misleading.",
  },
  "IREMA Al-Furqon": {
    title: "IREMA Al-Furqon",
    role: "Secretary · Rancapaku",
    summary:
      "I write invitations and keep meeting minutes for our mosque youth group.",
    detail:
      "For our community prayer gathering, I documented the tasks, deadlines and people responsible so the whole committee could follow the plan.",
  },
  "Sistem Informasi": {
    title: "Information Systems",
    role: "Universitas Bina Sarana Informatika · Tasikmalaya",
    summary: "I study database design and web development at university.",
    detail:
      "I practice by working through everyday problems. For MyDuit, I designed a way to record transfers between accounts without counting them as spending.",
  },
  SEEGLOSS: {
    title: "SEEGLOSS",
    role: "Owner of a vehicle care brand",
    summary:
      "I develop a catalog of motorcycle care products for online shoppers.",
    detail:
      "I use examples to explain when to use vehicle shampoo, engine degreaser or polish. I also list the pack size and any included tools, such as a brush or sponge.",
  },
};
export const labels: Partial<Record<string, string>> = {
  "Saat ini": "Present",
  "Sejak 2023": "Since 2023",
  Usaha: "Business",
  Organisasi: "Community",
  Pendidikan: "Education",
  "Produk terjual": "Units sold",
  "Rating dari 1.500+ penilaian": "Rating from 1,500+ reviews",
  "Omzet dalam satu bulan": "Gross sales in one month",
  " jt": "M",
  Pengilap: "Polish",
  "Sampo kendaraan": "Vehicle shampoo",
  "Membersihkan minyak dan kotoran di area mesin.":
    "Removes grease and grime around the engine.",
  "Mengilapkan permukaan bodi motor.": "Adds shine to motorcycle bodywork.",
  "Mencuci bodi motor dan mengangkat kotoran.":
    "Washes dirt off motorcycle bodywork.",
};
export function localLabel(text: string, locale: Locale) {
  return locale === "en" ? (labels[text] ?? text) : text;
}
