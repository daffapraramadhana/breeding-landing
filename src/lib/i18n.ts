export type Locale = "id" | "en";

export const translations = {
  id: {
    nav: {
      features: "Fitur",
      analytics: "Analitik",
      modules: "Modul",
      testimonials: "Testimoni",
      cta: "Mulai Sekarang",
    },
    hero: {
      badge: "Platform Peternakan Berbasis AI #1 di Indonesia",
      headline: "Ternak Cerdas.",
      headlineAccent: "Untung Maksimal.",
      subheadline:
        "Kelola seluruh operasi peternakan Anda — dari kandang hingga laporan keuangan — dalam satu dashboard cerdas yang didukung kecerdasan buatan.",
      cta: "Coba Gratis 14 Hari",
      ctaSecondary: "Lihat Demo",
      stats: [
        { value: "35%", label: "Peningkatan Profit Rata-rata" },
        { value: "10x", label: "Lebih Cepat dari Spreadsheet" },
        { value: "500+", label: "Peternak Aktif" },
      ],
    },
    problems: {
      badge: "Masalah Yang Kami Selesaikan",
      title: "Masih Pakai Cara Lama?",
      subtitle:
        "Ribuan peternak kehilangan jutaan rupiah setiap bulan karena manajemen yang tidak terorganisir.",
      items: [
        {
          icon: "spreadsheet",
          title: "Data Tersebar di Mana-mana",
          description:
            "Catatan di kertas, WhatsApp, dan spreadsheet yang berantakan. Sulit melacak profit per batch.",
        },
        {
          icon: "blind",
          title: "Keputusan Tanpa Data",
          description:
            "Tidak tahu batch mana yang untung atau rugi. Keputusan bisnis berdasarkan feeling, bukan fakta.",
        },
        {
          icon: "time",
          title: "Waktu Habis untuk Administrasi",
          description:
            "Berjam-jam mengurus pembukuan manual, padahal waktu bisa dipakai untuk mengembangkan usaha.",
        },
      ],
    },
    features: {
      badge: "Fitur Unggulan",
      title: "Semua yang Anda Butuhkan,",
      titleAccent: "Dalam Satu Platform",
      subtitle:
        "Dari manajemen kandang hingga laporan P&L per batch — semua terintegrasi sempurna.",
      items: [
        {
          icon: "barn",
          title: "Manajemen Peternakan",
          description:
            "Kelola farm, kandang, dan batch ternak dalam satu tempat. Pantau kapasitas, status, dan performa setiap unit.",
          highlights: ["Multi-farm", "Tracking batch", "Status kandang"],
        },
        {
          icon: "package",
          title: "Inventori & Gudang",
          description:
            "Lacak stok pakan, obat, dan barang jadi secara real-time. Transfer antar gudang dengan pelacakan biaya lengkap.",
          highlights: ["Stok real-time", "Multi-gudang", "Transfer barang"],
        },
        {
          icon: "cart",
          title: "Pembelian & Penjualan",
          description:
            "Kelola Purchase Order, Goods Receipt, Sales Order, dan Delivery Order dengan workflow status otomatis.",
          highlights: ["PO & SO", "Status workflow", "Tracking pengiriman"],
        },
        {
          icon: "factory",
          title: "Produksi",
          description:
            "Catat proses produksi dari bahan baku ke barang jadi. Lacak input-output dan biaya produksi per batch.",
          highlights: ["Input-output", "Biaya produksi", "Batch tracking"],
        },
        {
          icon: "chart",
          title: "Laporan P&L per Batch",
          description:
            "Lihat profit dan loss setiap batch ternak secara detail. Revenue, COGS, gross profit, dan margin — semuanya otomatis.",
          highlights: ["Profit per batch", "Margin analysis", "Cost breakdown"],
        },
        {
          icon: "wallet",
          title: "Keuangan Lengkap",
          description:
            "Chart of Accounts, jurnal umum, dan manajemen pembayaran. Double-entry accounting yang mudah digunakan.",
          highlights: ["Jurnal umum", "Pembayaran", "Chart of Accounts"],
        },
      ],
    },
    ai: {
      badge: "Didukung Kecerdasan Buatan",
      title: "AI yang Mengerti",
      titleAccent: "Bisnis Peternakan",
      subtitle:
        "Bukan sekadar chatbot. AI kami menganalisis data operasional Anda dan memberikan insight yang actionable.",
      features: [
        {
          title: "Analisis Profitabilitas Batch",
          description:
            "AI menganalisis performa setiap batch dan memberikan rating: Baik, Cukup, atau Buruk — lengkap dengan rekomendasi.",
        },
        {
          title: "Prediksi Produksi",
          description:
            "Dapatkan jadwal produksi bulanan yang direkomendasikan AI, lengkap dengan estimasi biaya dan revenue.",
        },
        {
          title: "Ringkasan Dashboard Eksekutif",
          description:
            "Insight bisnis tingkat eksekutif: highlight, concern, cash flow, dan prioritas aksi dengan tingkat urgensi.",
        },
        {
          title: "Asisten Chat Cerdas",
          description:
            "Tanya apa saja tentang data Anda. Lampirkan dokumen — PO, SO, batch, stok — dan dapatkan jawaban instan.",
        },
      ],
      chatExample: {
        user: "Analisis profitabilitas batch ayam bulan ini",
        ai: "Berdasarkan data 5 batch aktif bulan ini:\n\n📊 **Batch B-2024-001** — Margin 23.5% (Baik)\n📊 **Batch B-2024-003** — Margin 8.2% (Cukup)\n⚠️ **Batch B-2024-005** — Margin -2.1% (Buruk)\n\n**Rekomendasi:** Batch 005 mengalami kerugian akibat biaya pakan yang 35% di atas rata-rata. Pertimbangkan untuk mengganti supplier pakan.",
      },
    },
    workflow: {
      badge: "Alur Kerja Otomatis",
      title: "Dari Draft Sampai Selesai,",
      titleAccent: "Semua Terkontrol",
      subtitle:
        "Setiap dokumen mengikuti alur kerja yang jelas dan terstandar.",
      steps: [
        { label: "Draft", description: "Buat dokumen baru" },
        { label: "Submitted", description: "Ajukan untuk review" },
        { label: "Approved", description: "Disetujui atasan" },
        { label: "Processed", description: "Sedang diproses" },
        { label: "Closed", description: "Selesai" },
      ],
    },
    stats: {
      title: "Dipercaya Peternak di Seluruh Indonesia",
      items: [
        { value: "500+", label: "Peternak Aktif" },
        { value: "2,000+", label: "Batch Terkelola" },
        { value: "Rp 15M+", label: "Transaksi Diproses" },
        { value: "99.9%", label: "Uptime" },
      ],
    },
    testimonials: {
      badge: "Testimoni",
      title: "Apa Kata Mereka?",
      items: [
        {
          quote:
            "Sebelumnya saya catat semua di buku dan WhatsApp. Sekarang dengan BreedSmart, saya bisa lihat profit per batch dalam hitungan detik. Game changer!",
          name: "Pak Hendra",
          role: "Peternak Ayam, Jawa Barat",
          avatar: "H",
        },
        {
          quote:
            "Fitur AI-nya luar biasa. Saya tinggal tanya 'batch mana yang rugi?' dan langsung dapat jawabannya dengan rekomendasi. Seperti punya konsultan pribadi.",
          name: "Bu Sari",
          role: "Pemilik Farm, Jawa Timur",
          avatar: "S",
        },
        {
          quote:
            "Tim saya yang 5 orang sekarang bisa handle 3x lebih banyak batch tanpa tambah admin. Efisiensi operasional naik drastis.",
          name: "Pak Rizal",
          role: "Manager Peternakan, Sumatera",
          avatar: "R",
        },
      ],
    },
    cta: {
      title: "Siap Maksimalkan Profit Peternakan Anda?",
      subtitle:
        "Bergabung dengan ratusan peternak yang sudah beralih ke manajemen cerdas. Mulai gratis, tanpa kartu kredit.",
      button: "Mulai Gratis Sekarang",
      buttonSecondary: "Hubungi Sales",
      features: [
        "Gratis 14 hari",
        "Tanpa kartu kredit",
        "Setup 5 menit",
        "Support 24/7",
      ],
    },
    footer: {
      description:
        "Platform manajemen peternakan cerdas berbasis AI untuk peternak modern Indonesia.",
      product: "Produk",
      company: "Perusahaan",
      legal: "Legal",
      links: {
        features: "Fitur",
        pricing: "Harga",
        integrations: "Integrasi",
        changelog: "Changelog",
        about: "Tentang Kami",
        blog: "Blog",
        careers: "Karir",
        contact: "Kontak",
        privacy: "Kebijakan Privasi",
        terms: "Syarat & Ketentuan",
      },
      copyright: "Hak cipta dilindungi.",
    },
  },
  en: {
    nav: {
      features: "Features",
      analytics: "Analytics",
      modules: "Modules",
      testimonials: "Testimonials",
      cta: "Get Started",
    },
    hero: {
      badge: "#1 AI-Powered Breeding Platform in Indonesia",
      headline: "Smart Breeding.",
      headlineAccent: "Maximum Profit.",
      subheadline:
        "Manage your entire breeding operation — from barn to balance sheet — in one intelligent dashboard powered by AI.",
      cta: "Start Free 14-Day Trial",
      ctaSecondary: "Watch Demo",
      stats: [
        { value: "35%", label: "Average Profit Increase" },
        { value: "10x", label: "Faster Than Spreadsheets" },
        { value: "500+", label: "Active Breeders" },
      ],
    },
    problems: {
      badge: "Problems We Solve",
      title: "Still Using The Old Way?",
      subtitle:
        "Thousands of breeders lose millions every month due to disorganized management.",
      items: [
        {
          icon: "spreadsheet",
          title: "Data Scattered Everywhere",
          description:
            "Notes on paper, WhatsApp, and messy spreadsheets. Hard to track profit per batch.",
        },
        {
          icon: "blind",
          title: "Decisions Without Data",
          description:
            "No idea which batch is profitable or losing. Business decisions based on gut feeling, not facts.",
        },
        {
          icon: "time",
          title: "Hours Wasted on Admin",
          description:
            "Spending hours on manual bookkeeping, when that time could be used growing the business.",
        },
      ],
    },
    features: {
      badge: "Key Features",
      title: "Everything You Need,",
      titleAccent: "In One Platform",
      subtitle:
        "From barn management to batch P&L reports — everything is perfectly integrated.",
      items: [
        {
          icon: "barn",
          title: "Farm Management",
          description:
            "Manage farms, barns, and livestock batches in one place. Monitor capacity, status, and performance of every unit.",
          highlights: ["Multi-farm", "Batch tracking", "Barn status"],
        },
        {
          icon: "package",
          title: "Inventory & Warehouse",
          description:
            "Track feed, medicine, and finished goods stock in real-time. Transfer between warehouses with full cost tracking.",
          highlights: ["Real-time stock", "Multi-warehouse", "Goods transfer"],
        },
        {
          icon: "cart",
          title: "Purchasing & Sales",
          description:
            "Manage Purchase Orders, Goods Receipts, Sales Orders, and Delivery Orders with automated status workflows.",
          highlights: ["PO & SO", "Status workflow", "Delivery tracking"],
        },
        {
          icon: "factory",
          title: "Production",
          description:
            "Record production from raw materials to finished goods. Track input-output and production costs per batch.",
          highlights: [
            "Input-output",
            "Production cost",
            "Batch tracking",
          ],
        },
        {
          icon: "chart",
          title: "Batch P&L Reports",
          description:
            "See profit and loss for every livestock batch in detail. Revenue, COGS, gross profit, and margin — all automated.",
          highlights: [
            "Profit per batch",
            "Margin analysis",
            "Cost breakdown",
          ],
        },
        {
          icon: "wallet",
          title: "Complete Finance",
          description:
            "Chart of Accounts, general journal, and payment management. Easy-to-use double-entry accounting.",
          highlights: [
            "General ledger",
            "Payments",
            "Chart of Accounts",
          ],
        },
      ],
    },
    ai: {
      badge: "Powered by Artificial Intelligence",
      title: "AI that Understands",
      titleAccent: "Breeding Business",
      subtitle:
        "Not just a chatbot. Our AI analyzes your operational data and delivers actionable insights.",
      features: [
        {
          title: "Batch Profitability Analysis",
          description:
            "AI analyzes every batch performance and rates them: Good, Fair, or Poor — complete with recommendations.",
        },
        {
          title: "Production Forecast",
          description:
            "Get AI-recommended monthly production schedules, complete with cost and revenue estimates.",
        },
        {
          title: "Executive Dashboard Summary",
          description:
            "Executive-level business insights: highlights, concerns, cash flow, and action priorities with urgency levels.",
        },
        {
          title: "Smart Chat Assistant",
          description:
            "Ask anything about your data. Attach documents — PO, SO, batch, stock — and get instant answers.",
        },
      ],
      chatExample: {
        user: "Analyze this month's chicken batch profitability",
        ai: "Based on 5 active batches this month:\n\n📊 **Batch B-2024-001** — Margin 23.5% (Good)\n📊 **Batch B-2024-003** — Margin 8.2% (Fair)\n⚠️ **Batch B-2024-005** — Margin -2.1% (Poor)\n\n**Recommendation:** Batch 005 is losing money due to feed costs 35% above average. Consider switching feed suppliers.",
      },
    },
    workflow: {
      badge: "Automated Workflow",
      title: "From Draft to Done,",
      titleAccent: "Fully Controlled",
      subtitle:
        "Every document follows a clear and standardized workflow.",
      steps: [
        { label: "Draft", description: "Create new document" },
        { label: "Submitted", description: "Submit for review" },
        { label: "Approved", description: "Approved by manager" },
        { label: "Processed", description: "Being processed" },
        { label: "Closed", description: "Completed" },
      ],
    },
    stats: {
      title: "Trusted by Breeders Across Indonesia",
      items: [
        { value: "500+", label: "Active Breeders" },
        { value: "2,000+", label: "Batches Managed" },
        { value: "$1M+", label: "Transactions Processed" },
        { value: "99.9%", label: "Uptime" },
      ],
    },
    testimonials: {
      badge: "Testimonials",
      title: "What They Say?",
      items: [
        {
          quote:
            "I used to record everything in notebooks and WhatsApp. Now with BreedSmart, I can see profit per batch in seconds. Game changer!",
          name: "Mr. Hendra",
          role: "Chicken Breeder, West Java",
          avatar: "H",
        },
        {
          quote:
            "The AI feature is incredible. I just ask 'which batch is losing money?' and get the answer with recommendations instantly. Like having a personal consultant.",
          name: "Mrs. Sari",
          role: "Farm Owner, East Java",
          avatar: "S",
        },
        {
          quote:
            "My team of 5 can now handle 3x more batches without hiring more admin. Operational efficiency has skyrocketed.",
          name: "Mr. Rizal",
          role: "Farm Manager, Sumatra",
          avatar: "R",
        },
      ],
    },
    cta: {
      title: "Ready to Maximize Your Farm Profit?",
      subtitle:
        "Join hundreds of breeders who have switched to smart management. Start free, no credit card required.",
      button: "Start Free Now",
      buttonSecondary: "Contact Sales",
      features: [
        "14-day free trial",
        "No credit card",
        "5-minute setup",
        "24/7 support",
      ],
    },
    footer: {
      description:
        "AI-powered smart breeding management platform for modern Indonesian breeders.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      links: {
        features: "Features",
        pricing: "Pricing",
        integrations: "Integrations",
        changelog: "Changelog",
        about: "About Us",
        blog: "Blog",
        careers: "Careers",
        contact: "Contact",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
      },
      copyright: "All rights reserved.",
    },
  },
} as const;
