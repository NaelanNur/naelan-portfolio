import {
  BookOpen,
  Camera,
  Clapperboard,
  Droplets,
  Lightbulb,
  Palette,
  Search,
} from "lucide-react";

export const SITE = {
  brand: "ELAN",
  fullName: "Naelan Nur Kartiko",
  nickname: "Elan",
  email: "naelannn1@gmail.com",
  instagramHandle: "@xzzlan_nk",
  instagramUrl: "https://www.instagram.com/xzzlan_nk?igsh=MTVzNTQ0YWEzMWJzOA==",
  instagramReelUrl:
    "https://www.instagram.com/reel/DGnZb83TTf1/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  tiktokUrl: "https://vt.tiktok.com/ZS4rePnes/",
  heroImage: "/images/foto_elan.jpeg",
  videoPreviewImage: "/images/video.svg",
};

export const HERO_STATS = [
  { value: "4+", label: "Brand ditangani" },
  { value: "5", label: "Creative tools" },
  { value: "2026", label: "Magang Industri" },
];

export const EDUCATION = {
  university: "Universitas Amikom Purwokerto",
  degree: "Sarjana Teknik Informatika",
  period: "2024 – Sekarang",
};

export const EXPERIENCES = [
  {
    id: "wiratek",
    badge: "MAGANG KAMPUS BERDAMPAK",
    role: "Content Creator Intern",
    company: "PT Wiratek Solusi Asia",
    period: "Agu 2026 — 9 Des 2026",
    highlights: [
      "Produksi & editing video pembelajaran Starter Class Kesatria Academy.",
      "Pengelolaan materi LMS dan produksi Reels promosi.",
      "Desain visual (sampul program, poster, flyer) menggunakan Canva.",
      "Penyusunan Daily Reporting (EOD) dan logbook mingguan.",
    ],
    badgeLabel: "BRANDS HANDLED",
    badges: [
      "Kesatria Academy",
      "Heivo.AI",
      "LPKS Pelita Sirkular Nusantara",
      "Swissbit iShield Key",
    ],
  },
  {
    id: "deksoft",
    badge: "PRAKTIK KERJA LAPANGAN (PKL)",
    role: "Frontend Web Intern (PKL)",
    company: "CV. Deksoft Indo",
    period: "Februari 2022 — Juli 2022",
    description:
      "Merancang frontend aplikasi kasir berbasis web menggunakan Bootstrap dengan tampilan antarmuka yang bersih, responsif, dan mudah digunakan untuk operasional transaksi.",
    badgeLabel: "TECH USED",
    badges: ["HTML", "CSS", "Bootstrap"],
  },
];

export const SKILLS = [
  {
    icon: Camera,
    title: "Photography",
    text: "Mengambil foto dengan memperhatikan sudut, komposisi, dan pencahayaan.",
  },
  {
    icon: Palette,
    title: "Photo Editing",
    text: "Mengatur warna dan pencahayaan supaya hasil foto terlihat lebih enak.",
  },
  {
    icon: Clapperboard,
    title: "Video Editing",
    text: "Membuat dan mengedit video pendek untuk media sosial.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    text: "Mencari ide dan konsep untuk membuat konten yang menarik.",
  },
];

export const CREATIVE_STACK = [
  { name: "Canva", role: "Social Feed & Visual Layout" },
  { name: "Figma", role: "UI Design & Concept" },
  { name: "CapCut", role: "Short-form Video Editing" },
  { name: "Adobe Lightroom", role: "Color Grading & Retouch" },
  { name: "VSCO", role: "Mobile Editorial Tone" },
];

export const TECH_STACK = [
  "PHP",
  "Dart",
  "C#",
  "HTML",
  "CSS",
  "Bootstrap",
  "CodeIgniter 4",
  "ASP.NET Core",
  "Flutter",
  "MySQL",
  "SQL Server",
  "Firebase",
];

export const WORK_CATEGORIES = [
  "All",
  "Photography",
  "Content & Brand",
  "Tech & Apps",
];

export const WORKS = [
  {
    no: "01",
    type: "GRADUATION PHOTOGRAPHY",
    category: "Photography",
    title: "Universitas Wijaya Kusuma (Meylani) Graduation Session",
    description:
      "Mengabadikan momen kebahagiaan dan pencapaian akademik melalui sesi foto wisuda yang ceria dan profesional.",
    image: "/images/foto_wisuda2.jpeg",
    imagePosition: "50% 22%",
    tools: ["Photography", "Adobe Lightroom"],
    year: "2026",
    slides: [
      {
        kind: "photo",
        src: "/images/foto_wisuda2.jpeg",
        alt: "Universitas Wijaya Kusuma Graduation Session 01",
        caption: "Editorial graduation portrait — ekspresi perayaan kelulusan.",
      },
      {
        kind: "photo",
        src: "/images/foto_wisuda3.jpeg",
        alt: "Universitas Wijaya Kusuma Graduation Session 02",
        caption: "Outdoor framing dengan pencahayaan natural lembut.",
      },
      {
        kind: "photo",
        src: "/images/foto_wisuda4.jpeg",
        alt: "Universitas Wijaya Kusuma Graduation Session 03",
        caption: "Detail toga dan komposisi vertical portrait.",
      },
      {
        kind: "photo",
        src: "/images/foto_wisuda5.jpeg",
        alt: "Universitas Wijaya Kusuma Graduation Session 04",
        caption: "Pose natural dengan depth of field halus.",
      },
      {
        kind: "photo",
        src: "/images/foto_wisuda6.jpeg",
        alt: "Universitas Wijaya Kusuma Graduation Session 05",
        caption: "Sudut candid menangkap momen hangat keluarga dan pencapaian.",
      },
      {
        kind: "photo",
        src: "/images/foto_wisuda7.jpeg",
        alt: "Universitas Wijaya Kusuma Graduation Session 06",
        caption: "Color grading editorial bernuansa bersih dan timeless.",
      },
    ],
  },
  {
    no: "02",
    type: "LIFESTYLE PORTRAITURE",
    category: "Photography",
    title: "Casual Outdoor Portrait (Azria)",
    description:
      "Sesi pemotretan portrait dengan gaya kasual, menonjolkan karakter natural dan estetika visual di luar ruangan.",
    image: "/images/foto_shoot.jpeg",
    imagePosition: "50% 20%",
    tools: ["Photography", "Adobe Lightroom"],
    year: "2026",
    slides: [
      {
        kind: "photo",
        src: "/images/foto_shoot.jpeg",
        alt: "Casual Outdoor Portrait Azria 01",
        caption: "Framing kasual di area arsitektural hijau terbuka.",
      },
      {
        kind: "photo",
        src: "/images/foto_shoot1.jpeg",
        alt: "Casual Outdoor Portrait Azria 02",
        caption: "Tone warna natural yang lembut untuk suasana outdoor.",
      },
      {
        kind: "photo",
        src: "/images/foto_shoot2.jpeg",
        alt: "Casual Outdoor Portrait Azria 03",
        caption: "Permainan pose dan komposisi ruang negatif.",
      },
      {
        kind: "photo",
        src: "/images/foto_shoot3.jpeg",
        alt: "Casual Outdoor Portrait Azria 04",
        caption: "Penonjolan ekspresi dan karakter subjek secara candid.",
      },
    ],
  },
  {
    no: "03",
    type: "COMMERCIAL PRODUCT PHOTOGRAPHY",
    category: "Photography",
    title: "Legensari Herbal Spice Shoot",
    description:
      "Fotografi komersial untuk produk Gula Rempah Legensari, menonjolkan komposisi bahan alami untuk meningkatkan daya tarik promosi.",
    image: "/images/foto_produk3.jpeg",
    imagePosition: "50% 50%",
    tools: ["Product Photography", "Adobe Lightroom"],
    year: "2026",
    slides: [
      {
        kind: "photo",
        src: "/images/foto_produk3.jpeg",
        alt: "Legensari Herbal Spice Shoot 01",
        caption: "Hero shot kemasan dengan bahan jahe dan gula rempah asli.",
      },
      {
        kind: "photo",
        src: "/images/foto_produk.jpeg",
        alt: "Legensari Herbal Spice Shoot 02",
        caption: "Komposisi styling hangat untuk materi promosi UMKM.",
      },
      {
        kind: "photo",
        src: "/images/foto_produk4.jpeg",
        alt: "Legensari Herbal Spice Shoot 03",
        caption: "Detail tekstur rempah dengan latar bersih dan fokus tajam.",
      },
    ],
  },
  {
    no: "04",
    type: "SOCIAL MEDIA & LMS CONTENT",
    category: "Content & Brand",
    title: "Kesatria Academy & Brand Campaigns",
    description:
      "Produksi & editing video pembelajaran Starter Class, pengelolaan materi LMS, Reels promosi, serta desain visual sampul program, poster, dan flyer selama magang di PT Wiratek Solusi Asia.",
    image: "/images/social.svg",
    imagePosition: "50% 50%",
    isCampaignCard: true,
    company: "PT Wiratek Solusi Asia",
    brands: [
      "Kesatria Academy",
      "Heivo.AI",
      "LPKS Pelita Sirkular Nusantara",
      "Swissbit iShield Key",
    ],
    tools: ["Canva", "CapCut", "Figma"],
    year: "2026",
    slides: [
      {
        kind: "campaign",
        index: "01",
        brand: "Kesatria Academy",
        scope: "Video Pembelajaran · LMS · Reels Promosi",
        summary:
          "Memproduksi & mengedit video pembelajaran Starter Class, mengelola materi LMS dan kuis interaktif, serta membuat Reels promosi dan aset visual menggunakan Canva & CapCut.",
        deliverables: [
          "Video Starter Class",
          "Pengelolaan LMS",
          "Desain Sampul & Poster",
        ],
        accent: "#E66D4C",
      },
      {
        kind: "campaign",
        index: "02",
        brand: "Heivo.AI",
        scope: "Content Brief · LinkedIn Promo Video",
        summary:
          "Menyusun brief kreatif dan produksi visual promosi berbasis teknologi AI untuk membangun awareness audiens profesional di LinkedIn.",
        deliverables: ["Content Brief", "Visual Post", "Video Promosi LinkedIn"],
        accent: "#1E3A5F",
      },
      {
        kind: "campaign",
        index: "03",
        brand: "LPKS Pelita Sirkular Nusantara",
        scope: "Social Media Content · Storytelling",
        summary:
          "Mengolah topik pelatihan dan keberlanjutan menjadi konten visual yang rapi, terstruktur, dan mudah dipahami audiens muda maupun calon peserta.",
        deliverables: ["Carousel Edukasi", "Poster & Flyer", "Desain Canva"],
        accent: "#2D6A4F",
      },
      {
        kind: "campaign",
        index: "04",
        brand: "Swissbit iShield Key",
        scope: "Product Campaign · Short Video",
        summary:
          "Menerjemahkan fitur keamanan perangkat keras ke dalam brief pesan promosi dan video pendek yang ringkas serta siap tayang di LinkedIn.",
        deliverables: ["Brief Promosi", "Editing CapCut", "Aset LinkedIn"],
        accent: "#3A4B5C",
      },
    ],
  },
  {
    no: "05",
    type: "MOBILE APP & REST API",
    category: "Tech & Apps",
    title: "Novela",
    description:
      "Aplikasi membaca dan menulis cerita dengan pengalaman baca nyaman, dibangun menggunakan Flutter/Dart dan CodeIgniter 4 REST API.",
    isAppCard: true,
    appIcon: BookOpen,
    appTheme: {
      gradient: "linear-gradient(135deg, #1b2838 0%, #3d2420 55%, #e66d4c 100%)",
      accent: "#e66d4c",
      kicker: "READING & WRITING APP",
      stackShort: "Flutter · CodeIgniter 4",
    },
    tools: ["Flutter", "Dart", "CodeIgniter 4", "MySQL"],
    year: "2026",
    slides: [
      {
        kind: "app",
        index: "01",
        appName: "Novela",
        label: "Mobile App Overview",
        icon: BookOpen,
        accent: "#e66d4c",
        gradient: "linear-gradient(135deg, #17212b 0%, #33201e 100%)",
        summary:
          "Platform membaca dan menulis cerita digital yang memudahkan pengguna menjelajahi karya berdasarkan genre, menyimpan bacaan, serta mempublikasikan bab baru langsung dari perangkat mobile.",
        highlights: ["Baca & Tulis Cerita", "Eksplorasi Genre", "Manajemen Bab"],
      },
      {
        kind: "app",
        index: "02",
        appName: "Novela — Architecture",
        label: "Tech Stack & Integration",
        icon: BookOpen,
        accent: "#f3a188",
        gradient: "linear-gradient(135deg, #1e2d3d 0%, #141c26 100%)",
        summary:
          "Antarmuka mobile dikembangkan secara lintas platform dengan Flutter dan Dart, terhubung ke backend CodeIgniter 4 REST API serta database MySQL untuk autentikasi dan penyimpanan cerita.",
        highlights: ["Flutter / Dart", "CodeIgniter 4 REST API", "Database MySQL"],
      },
    ],
  },
  {
    no: "06",
    type: "MOBILE APP & REST API",
    category: "Tech & Apps",
    title: "KerjaIn",
    description:
      "Aplikasi pencarian kerja yang membantu pengguna menemukan lowongan relevan secara praktis menggunakan Flutter/Dart dan CodeIgniter 4 REST API.",
    isAppCard: true,
    appIcon: Search,
    appTheme: {
      gradient: "linear-gradient(135deg, #102030 0%, #1e3f5c 58%, #3c7a99 100%)",
      accent: "#5ba4c7",
      kicker: "JOB DISCOVERY PLATFORM",
      stackShort: "Flutter · CodeIgniter 4",
    },
    tools: ["Flutter", "Dart", "CodeIgniter 4", "MySQL"],
    year: "2026",
    slides: [
      {
        kind: "app",
        index: "01",
        appName: "KerjaIn",
        label: "Mobile App Overview",
        icon: Search,
        accent: "#5ba4c7",
        gradient: "linear-gradient(135deg, #12202e 0%, #1b344a 100%)",
        summary:
          "Aplikasi pencarian kerja modern dengan alur navigasi ringkas untuk menelusuri daftar lowongan, melihat detail posisi, serta mengelola lamaran kerja dengan cepat.",
        highlights: ["Pencarian Lowongan", "Detail Posisi", "Navigasi Ringkas"],
      },
      {
        kind: "app",
        index: "02",
        appName: "KerjaIn — Architecture",
        label: "Tech Stack & Integration",
        icon: Search,
        accent: "#7cc1e2",
        gradient: "linear-gradient(135deg, #17212b 0%, #101b27 100%)",
        summary:
          "Dibangun menggunakan Flutter dan Dart untuk antarmuka mobile yang responsif, didukung CodeIgniter 4 REST API sebagai layanan data lowongan dan autentikasi pengguna.",
        highlights: ["Flutter / Dart", "CodeIgniter 4 REST API", "Database MySQL"],
      },
    ],
  },
  {
    no: "07",
    type: "WEB MANAGEMENT SYSTEM",
    category: "Tech & Apps",
    title: "Cleanzy",
    description:
      "Sistem manajemen laundry untuk mencatat pesanan, pelanggan, dan status layanan menggunakan C# serta ASP.NET Core / .NET 8.",
    isAppCard: true,
    appIcon: Droplets,
    appTheme: {
      gradient: "linear-gradient(135deg, #112628 0%, #1e4d4f 56%, #4da1a0 100%)",
      accent: "#5ec0bd",
      kicker: "LAUNDRY MANAGEMENT SYSTEM",
      stackShort: "C# · ASP.NET Core",
    },
    tools: ["C#", "ASP.NET Core", ".NET 8", "SQL Server"],
    year: "2026",
    slides: [
      {
        kind: "app",
        index: "01",
        appName: "Cleanzy",
        label: "Web System Overview",
        icon: Droplets,
        accent: "#5ec0bd",
        gradient: "linear-gradient(135deg, #13282a 0%, #193e40 100%)",
        summary:
          "Aplikasi web manajemen operasional laundry yang merapikan pencatatan order masuk, data pelanggan, pilihan layanan cuci, serta pelacakan status pengerjaan hingga selesai.",
        highlights: ["Manajemen Pesanan", "Data Pelanggan", "Status Layanan"],
      },
      {
        kind: "app",
        index: "02",
        appName: "Cleanzy — Architecture",
        label: "Tech Stack & Integration",
        icon: Droplets,
        accent: "#7fd4d1",
        gradient: "linear-gradient(135deg, #17212b 0%, #122126 100%)",
        summary:
          "Dikembangkan di ekosistem .NET 8 menggunakan bahasa C# dan ASP.NET Core dengan struktur arsitektur terorganisir untuk pengelolaan data transaksi berbasis SQL Server.",
        highlights: ["C# & .NET 8", "ASP.NET Core", "SQL Server"],
      },
    ],
  },
];
