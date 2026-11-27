import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  ArrowUpRight,
  FileText,
  Wifi,
  Server,
  ShieldCheck,
  MapPin,
  Sparkles,
} from "lucide-react";
import profileImg from "../assets/foto_jas-removebg-preview.png";

const ROLES = [
  "IT Support & Network Engineer",
  "Automation & Bot Developer",
  "Frontend & Web Developer",
];

const TERMINAL_RESPONSES = {
  help: [
    "Perintah yang tersedia:",
    "  whoami    -> Profil singkat & latar belakang pendidikan",
    "  skills    -> Keahlian jaringan, cloud, & pemrograman",
    "  exp       -> Riwayat pengalaman kerja & sertifikasi",
    "  projects  -> Ringkasan proyek unggulan",
    "  contact   -> Informasi kontak & lokasi",
    "  clear     -> Bersihkan layar terminal",
  ],
  whoami: [
    "Nama       : M. Ari Rahman",
    "Pendidikan : S1 Teknik Informatika - Univ. Suryakancana (IPK 3.37)",
    "Latar SMK  : Teknik Komputer dan Jaringan (TKJ)",
    "Status     : Ready for MagangHub & Entry-Level IT Roles",
  ],
  skills: [
    "[Networking] LAN/Wi-Fi, Router, Switch, IPv4/IPv6, DNS, CCTV",
    "[Server/OS]  Windows Server 2019, Linux Rescue, VPS/RDP Provisioning",
    "[Dev & Bot]  React, Vite, Node.js, discord.js, Lua, MongoDB",
  ],
  exp: [
    "• Robotics Instructor @ MyRobo Cianjur (Okt 2025 - Jun 2026)",
    "• IT Support @ RS dr. Hafiz Cianjur (Mar 2021 - Mei 2021)",
    "• Certified: Cisco Networking Academy - Network Basics",
  ],
  projects: [
    "01. Job Application Tracker (React, Vite, Vercel)",
    "02. Automated Cloud & Windows RDP Provisioning (Node.js, MongoDB)",
    "03. HS Discord Store & Edge Telemetry Monitor (Cloudflare Workers)",
    "Klik 'Lihat Proyek' di sebelah kiri untuk studi kasus lengkap.",
  ],
  contact: [
    "Email    : marirahmanar@gmail.com",
    "WhatsApp : +62 878-9792-4637",
    "Domisili : Cianjur, Jawa Barat",
  ],
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [cmdInput, setCmdInput] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      text: "AriOS v2.6 [Cianjur-Node] — Ketik 'help' untuk daftar perintah.",
    },
  ]);

  // Menggunakan ref pada container terminal agar hanya box terminal yang scroll (bukan halaman browser)
  const terminalContainerRef = useRef(null);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 40 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop =
        terminalContainerRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const clean = rawCmd.trim().toLowerCase();
    if (!clean) return;

    if (clean === "clear") {
      setHistory([]);
      setCmdInput("");
      return;
    }

    const outputLines = TERMINAL_RESPONSES[clean] || [
      `Perintah '${clean}' tidak dikenali. Ketik 'help' untuk melihat perintah yang tersedia.`,
    ];

    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: clean },
      ...outputLines.map((line) => ({ type: "out", text: line })),
    ]);
    setCmdInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(cmdInput);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#090d16] text-slate-100 pt-24 pb-16 overflow-hidden flex flex-col justify-between border-b border-slate-800/80"
    >
      {/* Background Grid & Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Konten Utama */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
        {/* KOLOM KIRI */}
        <div data-aos="fade-right" className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Open for MagangHub & IT Infrastructure / Dev Roles
          </div>

          <div className="space-y-3">
            <p className="text-sm font-mono text-cyan-400 tracking-wider uppercase">
              // Halo, Saya
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              M. Ari{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Rahman.
              </span>
            </h1>
            <div className="h-9 flex items-center">
              <span className="text-lg sm:text-2xl font-mono text-slate-300">
                {displayText}
                <span className="inline-block w-2.5 h-6 ml-1 bg-emerald-400 animate-pulse align-middle" />
              </span>
            </div>
          </div>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            Lulusan <strong className="text-slate-200">S1 Teknik Informatika</strong> dengan latar belakang{" "}
            <strong className="text-slate-200">SMK TKJ</strong>. Terbiasa menangani troubleshooting jaringan, administrasi server & cloud VPS, otomasi bot berbasis Node.js, hingga pengembangan aplikasi web modern.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              Cianjur, Jawa Barat
            </span>
            <span className="text-slate-700">|</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Cisco Network Basics Certified
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20"
            >
              Lihat Proyek
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium text-sm transition-all"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              Hubungi & Unduh CV
            </a>
          </div>
        </div>

        {/* KOLOM KANAN: Interactive Node Shell */}
        <div data-aos="fade-left" className="lg:col-span-5">
          <div className="rounded-2xl bg-[#0d1320]/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-sm">
            <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 overflow-hidden flex items-center justify-center">
                  <img
                    src={profileImg}
                    alt="M. Ari Rahman"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                    ari@cianjur-node
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Wifi className="w-3 h-3 text-emerald-400" />
                    Status: Online · Latency 12ms
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-mono text-cyan-400 border border-slate-700">
                bash
              </span>
            </div>

            {/* Area Output Terminal dengan Internal Scroll */}
            <div
              ref={terminalContainerRef}
              className="p-4 h-64 overflow-y-auto font-mono text-xs space-y-1.5 bg-[#070b12] scroll-smooth"
            >
              {history.map((item, idx) => (
                <div key={idx} className="leading-relaxed">
                  {item.type === "cmd" ? (
                    <div className="text-emerald-400">
                      <span className="text-cyan-400">ari@portfolio:~$</span>{" "}
                      {item.text}
                    </div>
                  ) : item.type === "system" ? (
                    <div className="text-slate-400 italic">{item.text}</div>
                  ) : (
                    <div className="text-slate-300 pl-2">{item.text}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2 bg-slate-900/60 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono text-slate-500 mr-1">
                Quick:
              </span>
              {["whoami", "skills", "exp", "projects", "clear"].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-emerald-500/20 hover:text-emerald-300 hover:border-emerald-500/40 text-slate-300 border border-slate-700 text-[11px] font-mono transition"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input Terminal */}
            <div className="px-4 py-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2 font-mono text-xs">
              <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-cyan-400 shrink-0">$</span>
              <input
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ketik 'help' lalu tekan Enter..."
                className="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Strip Bottom */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full mt-14 pt-6 border-t border-slate-800/70">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" />
            <span>CORE STACK & ECOSYSTEM:</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-300">
            <span>Cisco Networking</span>
            <span>•</span>
            <span>Windows Server & Linux</span>
            <span>•</span>
            <span>React + Vite</span>
            <span>•</span>
            <span>Node.js & MongoDB</span>
            <span>•</span>
            <span>Cloudflare Workers</span>
          </div>
        </div>
      </div>
    </section>
  );
}