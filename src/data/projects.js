export const PROJECTS_DATA = [
  {
    id: "job-tracker",
    title: "Job Application Tracker Web App",
    category: "Web App",
    status: "Live Production",
    summary:
      "Aplikasi web untuk mencatat, memantau progres lamaran kerja, jadwal psikotes, dan tahapan wawancara secara terpusat.",
    problem:
      "Pencatatan lamaran kerja dan jadwal seleksi di berbagai platform sering tercecer sehingga menyulitkan evaluasi progres tiap tahapan.",
    solution:
      "Membangun antarmuka dashboard responsif berbasis React & Vite dengan autentikasi OTP email serta deployment otomatis melalui Vercel.",
    highlights: [
      "Pelacakan status tahapan seleksi (Administrasi, Psikotes, Wawancara User, Offering)",
      "Verifikasi login aman berbasis kode autentikasi email",
      "Deploy otomatis CI/CD terintegrasi dengan repositori GitHub",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Vercel", "Email Auth"],
    liveUrl: "https://ari-portofolio-psi.vercel.app/",
    repoUrl: "https://github.com",
  },
  {
    id: "cloud-rdp-pipeline",
    title: "Automated Cloud & RDP Provisioning System",
    category: "Cloud & Server",
    status: "Infrastructure",
    summary:
      "Sistem penyediaan instance Windows Server 2019 berbasis KVM/VirtIO dan pengelolaan layanan RDP/VPS secara otomatis.",
    problem:
      "Instalasi manual OS Windows Server pada instance cloud VPS memakan waktu lama dan berisiko gagal mengenali storage/jaringan tanpa driver VirtIO.",
    solution:
      "Menyiapkan pre-configured disk image Windows Server 2019 terintegrasi driver VirtIO untuk deployment cepat via Linux Rescue Mode menggunakan dd/zstd, dikombinasikan dengan bot automasi untuk manajemen pesanan dan masa aktif.",
    highlights: [
      "Deployment image OS terkompresi (zstd) langsung ke block storage VPS",
      "Integrasi driver VirtIO storage & network agar instance langsung siap pakai",
      "Pelacakan masa berlaku layanan dan alur perpanjangan otomatis via database",
    ],
    tech: ["Windows Server 2019", "Linux Rescue", "KVM / VirtIO", "Node.js", "MongoDB"],
    liveUrl: null,
    repoUrl: "https://github.com",
  },
  {
    id: "hs-automation-bot",
    title: "HS Automated Digital Service & Store Bot",
    category: "Automation",
    status: "Active Bot",
    summary:
      "Bot otomasi multi-fungsi berbasis Node.js untuk pengelolaan layanan digital, pengiriman produk otomatis, dan sistem tiket bantuan.",
    problem:
      "Proses pengiriman akses layanan, verifikasi stok, dan penanganan kendala pengguna secara manual memperlambat waktu respons.",
    solution:
      "Mengembangkan bot berbasis discord.js dan MongoDB Atlas dengan menu pilihan dinamis, sistem tiket terstruktur, serta pencatatan riwayat transaksi dan pengembalian dana otomatis.",
    highlights: [
      "Menu dropdown interaktif dengan indikator ketersediaan stok real-time",
      "Sistem tiket dukungan pelanggan dengan routing kategori otomatis",
      "Manajemen database pengguna, masa aktif layanan, dan log transaksi di MongoDB",
    ],
    tech: ["Node.js", "discord.js", "MongoDB Atlas", "JavaScript"],
    liveUrl: null,
    repoUrl: "https://github.com",
  },
  {
    id: "edge-telemetry-worker",
    title: "Edge Status & Player Telemetry Monitor",
    category: "Automation",
    status: "Serverless",
    summary:
      "Layanan pemantauan status server dan aktivitas pemain secara real-time di jaringan edge menggunakan Cloudflare Workers.",
    problem:
      "Kebutuhan pemantauan status server dan anomali jaringan secara berkala tanpa membebani server utama serta tetap hemat kuota request harian.",
    solution:
      "Membangun worker ringan di atas Cloudflare Edge dengan penjadwalan polling efisien, filtering threshold alert, dan notifikasi webhook instan.",
    highlights: [
      "Optimasi kuota request harian dengan manajemen interval terukur",
      "Peringatan otomatis melalui webhook saat terdeteksi perubahan status signifikan",
      "Arsitektur serverless tanpa biaya pemeliharaan server tambahan",
    ],
    tech: ["Cloudflare Workers", "JavaScript", "REST API", "Webhooks"],
    liveUrl: null,
    repoUrl: "https://github.com",
  },
  {
    id: "interactive-portfolio",
    title: "Developer & IT Infrastructure Portfolio",
    category: "Web App",
    status: "Live Production",
    summary:
      "Web portofolio interaktif yang menggabungkan antarmuka CLI terminal Linux dengan showcase studi kasus proyek dan keahlian IT.",
    problem:
      "CV statis sering kali belum cukup menggambarkan kemampuan teknis praktis di bidang jaringan, administrasi server, dan pemrograman.",
    solution:
      "Merancang portofolio berbasis React + Vite dengan simulasi shell terminal interaktif, filter proyek, dan struktur informasi terukur.",
    highlights: [
      "Terminal interaktif dengan dukungan perintah kustom & quick-action buttons",
      "Desain responsif berorientasi keterbacaan untuk HRD maupun User teknis",
      "Skor performa tinggi dengan aset teroptimasi di Vercel Edge Network",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Lucide Icons"],
    liveUrl: "https://ari-portofolio-psi.vercel.app/",
    repoUrl: "https://github.com",
  },
];