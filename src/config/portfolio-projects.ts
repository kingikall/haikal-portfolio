// Isi awal untuk ditinjau sebelum dipublikasikan.
export const portfolioProjects = [
  {
    id: "prianglab",
    name: "PRIANGLAB",
    category: "E-commerce · Elektronik",
    role: "Pemilik usaha",
    field: "Operasional toko",
    lead: "Mengelola pesanan suku cadang elektronik dari rak hingga siap kirim.",
    context:
      "Dua komponen bisa terlihat hampir sama meski kode produknya berbeda. Saat pesanan masuk bersamaan, saya juga perlu tahu berapa unit yang masih bisa ditawarkan kepada pembeli berikutnya.",
    approach:
      "Sejak membuka PRIANGLAB pada 2023, saya memakai pengalaman di toko untuk merancang alur pengecekan SKU dan reservasi stok. Misalnya, dari lima unit di rak, dua yang sudah dipesan menyisakan tiga unit untuk dijual.",
    detail: "Rancangan sistem stok",
    tags: ["SKU", "Barcode", "Manajemen stok"],
  },
  {
    id: "myduit",
    name: "MyDuit",
    category: "Aplikasi web · Keuangan",
    role: "Pengembang",
    field: "Keuangan pribadi",
    lead: "Mencatat pengeluaran tanpa menghitung transfer antar rekening sebagai belanja.",
    context:
      "Saat memindahkan uang dari rekening bank ke dompet digital, saldo bank saya berkurang. Kalau semua uang keluar dianggap belanja, total pengeluaran bulanan jadi terlalu besar.",
    approach:
      "Saya merancang MyDuit dengan tiga jenis transaksi utama, yaitu pemasukan, pengeluaran, dan transfer. Dalam rancangan ini, transfer Rp100.000 mengurangi saldo asal dan menambah saldo tujuan dengan nilai yang sama, selama tidak ada biaya admin.",
    detail: "Dalam pengembangan",
    tags: ["PHP", "MySQL", "Pencatatan transaksi"],
  },
  {
    id: "seegloss",
    name: "SEEGLOSS",
    category: "Brand · Perawatan otomotif",
    role: "Pemilik usaha",
    field: "Perawatan kendaraan",
    lead: "Membantu pembeli memilih produk perawatan motor sesuai kebutuhan.",
    context:
      "Pembeli yang ingin mencuci bodi motor dan pembeli yang ingin mengangkat kotoran berminyak di area mesin membutuhkan produk berbeda. Nama produk saja belum tentu membantu mereka memilih.",
    approach:
      "Saya membedakan produk berdasarkan kegunaannya, mulai dari sampo kendaraan, pembersih mesin, hingga pengilap. Dalam penawaran produk, saya juga menjelaskan ukuran kemasan dan alat yang disertakan, seperti kuas atau spons.",
    detail: "Pengembangan merek",
    tags: ["Katalog produk", "Marketplace", "Komunikasi produk"],
  },
] as const;
