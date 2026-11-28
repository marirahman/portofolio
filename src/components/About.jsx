import React, { useState, useEffect } from "react";
import {
  Briefcase,
  GraduationCap,
  Award,
  Network,
  Server,
  Code2,
  CheckCircle2,
  MapPin,
  Eye,
  X,
  FileText,
} from "lucide-react";
import profileImg from "../assets/foto_jas-removebg-preview.png";
import ciscoCertImg from "../assets/Networking_Basics_certificate.jpg";
import toeflCertImg from "../assets/sertif_toefl.jpg";
import frontendCertImg from "../assets/Front-end_for_Beginners.jpg";
import webdeveCertImg from "../assets/Web_Development.jpg";
import pelatihanCertImg from "../assets/Pelatihan_Dasar_Microsoft_Excel.jpg";
import pelatihanerCertImg from "../assets/Pelatihan_Excel_Bebas_Error.jpg";

const CERTIFICATES = [
    {
      id: "cisco-network-basics",
      title: "Network Basics",
      issuer: "Cisco Networking Academy",
      year: "2026",
      credentialInfo: "Certificate of Completion · Networking & IP Addressing",
      image: ciscoCertImg,
    },
    {
      id: "toefl-unsur",
      title: "TOEFL Test Score Report (Score: 463)",
      issuer: "Language Laboratory · Suryakancana University",
      year: "2026",
      credentialInfo: "Listening 45 · Structure 37 · Reading 57",
      image: toeflCertImg,
    },
    {
      id: "sololearn-frontend-beginners",
      title: "Front-end for Beginners",
      issuer: "Sololearn · Developed with Angular Team at Google",
      year: "2025",
      credentialInfo: "ID: CC-D3JMNOLB · Front-End Web & Angular Basics",
      image: frontendCertImg,
    },
    {
      id: "sololearn-web-development",
      title: "Web Development",
      issuer: "Sololearn",
      year: "2025",
      credentialInfo: "ID: CC-NCQOIIWX · Theoretical & Practical Web Development",
      image: webdeveCertImg,
    },
    {
      id: "zenleap-excel-basic",
      title: "Pelatihan Dasar Microsoft Excel",
      issuer: "ZenLEAP · Jobstreet by SEEK",
      year: "2025",
      credentialInfo: "Certificate of Completion · Pengolahan Data & Spreadsheet",
      image: pelatihanCertImg,
    },
    {
      id: "jobstreet-excel-bebas-error",
      title: "Pelatihan Excel Bebas Error",
      issuer: "Career Hub · Jobstreet by SEEK",
      year: "2025",
      credentialInfo: "Certificate of Completion · Validasi Data & Formula Excel",
      image: pelatihanerCertImg,
    },
];

const SKILL_GROUPS = [
  {
    title: "Networking & Infrastructure",
    icon: Network,
    accent: "text-emerald-400",
    border: "border-emerald-500/20",
    items: [
      "LAN / Wi-Fi Troubleshooting",
      "Router & Switch Configuration",
      "IPv4 / IPv6 & DNS Management",
      "CCTV & Infrastructure Support",
      "IT Asset Management",
    ],
  },
  {
    title: "Cloud, Server & Virtualization",
    icon: Server,
    accent: "text-cyan-400",
    border: "border-cyan-500/20",
    items: [
      "Windows Server 2019 Administration",
      "Linux Server & Rescue Mode",
      "KVM / VirtIO Disk Imaging",
      "Cloud VPS & RDP Provisioning",
      "Server Uptime Monitoring",
    ],
  },
  {
    title: "Web Dev & Automation",
    icon: Code2,
    accent: "text-teal-400",
    border: "border-teal-500/20",
    items: [
      "React, Vite & Tailwind CSS",
      "Node.js & Express Backend",
      "Discord.js & Lua Scripting",
      "MongoDB Atlas & REST APIs",
      "Cloudflare Workers & Git",
    ],
  },
];

const EXPERIENCES = [
  {
    role: "Robotics Instructor",
    company: "MyRobo Cabang Cianjur",
    period: "Okt 2025 – Jun 2026",
    type: "Part-time / Teaching",
    points: [
      "Mengajarkan dasar logika pemrograman dan perakitan robotika kepada siswa tingkat dasar hingga menengah.",
      "Membimbing praktik penggunaan kit robotika fischertechnik serta evaluasi proyek siswa.",
    ],
  },
  {
    role: "IT Support",
    company: "Rumah Sakit dr. Hafiz Cianjur",
    period: "Mar 2021 – Mei 2021",
    type: "Internship / On-site",
    points: [
      "Menangani instalasi, pemeliharaan, dan troubleshooting perangkat keras/lunak PC, laptop, serta printer operasional rumah sakit.",
      "Melakukan pemeliharaan jaringan LAN/Wi-Fi (router, switch, IP Address, DNS), monitoring server, serta pendataan aset IT.",
    ],
  },
];

export default function About() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [showAllCerts, setShowAllCerts] = useState(false);

  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);
  
  // Tampilkan 3 sertifikat pertama secara default agar tinggi halaman tetap proporsional
  const visibleCertificates = showAllCerts
    ? CERTIFICATES
    : CERTIFICATES.slice(0, 3);

  return (
    <section
      id="about"
      className="py-20 bg-[#0b101b] text-slate-100 border-b border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-14">
        {/* Section Header */}
        <div data-aos="fade-up" className="space-y-2">
          <p className="text-xs font-mono text-emerald-400 tracking-widest uppercase">
            [ 01 / 03 ] · Profile & Capability
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Tentang Saya & Keahlian Teknis
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Kombinasi latar belakang jaringan komputer, administrasi infrastruktur server, dan pengembangan perangkat lunak untuk membangun sistem yang andal.
          </p>
        </div>

        {/* BARIS 1: Kartu Foto Profil Ukuran Standar (Kiri) + Ringkasan & Pengalaman Kerja (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kartu Foto Profil Standar (4 Kolom) */}
          <div data-aos="fade-right" className="lg:col-span-4 rounded-2xl bg-[#0f1624] border border-slate-800 overflow-hidden shadow-xl">
            <div className="relative aspect-[4/5] w-full bg-gradient-to-b from-slate-800/80 via-slate-900 to-[#0f1624] flex items-end justify-center overflow-hidden border-b border-slate-800">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.14),transparent_70%)]" />
              <img
                src={profileImg}
                alt="M. Ari Rahman"
                className="relative z-10 w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white">M. Ari Rahman</h3>
                <p className="text-xs font-mono text-emerald-400 mt-0.5">
                  IT Infrastructure & Junior Developer
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Cianjur, Jawa Barat, Indonesia</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 ml-0.5" />
                  <span className="text-slate-300">
                    Terbuka untuk berbagai peluang kerja
                  </span>
                </div>
              </div>
              <div className="space-y-2.5 pt-1">
                <a
                  href="#contact"
                  className="block w-full text-center py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition"
                >
                  Hubungi Saya
                </a>

                <a
                  href="/CV_M_Ari_Rahman.pdf"
                  download="CV_M_Ari_Rahman.pdf"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/40 font-semibold text-xs transition"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Unduh CV (PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Ringkasan Diri + Pengalaman Kerja (8 Kolom) */}
          <div data-aos="fade-left" className="lg:col-span-8 space-y-6">
            {/* Ringkasan Singkat */}
            <div className="rounded-2xl bg-[#0f1624] border border-slate-800 p-6 sm:p-8 space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              <p>
                Saya adalah lulusan <strong className="text-white">S1 Teknik Informatika</strong> dari Universitas Suryakancana (IPK 3.37) dengan pondasi kejuruan di bidang <strong className="text-white">Teknik Komputer dan Jaringan (TKJ)</strong>.
              </p>
              <p className="text-slate-400">
                Portofolio ini merangkum rekam jejak teknis saya di bidang IT, jaringan, dan pengembangan sistem. Dengan bekal kemampuan analisis, ketelitian administrasi data, dan adaptasi teknologi yang cepat, saya terbuka untuk berkontribusi di berbagai posisi kerja baik di bidang IT maupun operasional, administrasi, dan peran profesional lainnya.
              </p>
            </div>

            {/* Pengalaman Kerja */}
            <div className="rounded-2xl bg-[#0f1624] border border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-white font-semibold text-lg">
                  <Briefcase className="w-5 h-5 text-emerald-400" />
                  <h3>Pengalaman Kerja</h3>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  {EXPERIENCES.length} Roles
                </span>
              </div>

              <div className="space-y-6 border-l-2 border-slate-800 ml-2.5 pl-6">
                {EXPERIENCES.map((exp, index) => (
                  <div key={index} className="relative space-y-2">
                    <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-[#0f1624]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-white">
                        {exp.role}
                      </h4>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-emerald-400">
                      {exp.company}{" "}
                      <span className="text-slate-500 font-normal">
                        · {exp.type}
                      </span>
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-400 pt-1">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-emerald-500 mt-1">▹</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BARIS 2A: Pendidikan (Full Width - 2 Kolom Sejajar) */}
        <div
          data-aos="fade-up"
          className="rounded-2xl bg-[#0f1624] border border-slate-800 p-6 sm:p-8 space-y-4"
        >
          <div className="flex items-center gap-2.5 text-white font-semibold text-lg">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <h3>Riwayat Pendidikan</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-1">
              <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
                <span>2022 – 2026</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  IPK 3.37
                </span>
              </div>
              <h4 className="font-bold text-white text-base pt-1">
                S1 Teknik Informatika
              </h4>
              <p className="text-xs text-slate-400">
                Universitas Suryakancana, Cianjur
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-1">
              <div className="text-xs font-mono text-cyan-400">2019 – 2022</div>
              <h4 className="font-bold text-white text-base pt-1">
                Teknik Komputer dan Jaringan (TKJ)
              </h4>
              <p className="text-xs text-slate-400">SMKS Bunga Persada Cianjur</p>
            </div>
          </div>
        </div>

        {/* BARIS 2B: Sertifikasi & Lisensi (Full Width - Grid 3 Kolom + Expandable) */}
        <div
          data-aos="fade-up"
          className="rounded-2xl bg-[#0f1624] border border-slate-800 p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-white font-semibold text-lg">
              <Award className="w-5 h-5 text-emerald-400" />
              <h3>Sertifikasi & Lisensi</h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {CERTIFICATES.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCertificates.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between shadow-md"
              >
                {/* Thumbnail Gambar Sertifikat */}
                <div className="relative h-40 bg-slate-950 border-b border-slate-800 overflow-hidden flex items-center justify-center">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="text-center p-4 space-y-1.5">
                      <Award className="w-8 h-8 text-emerald-400/70 mx-auto" />
                      <p className="text-[11px] font-mono text-slate-400">
                        {cert.issuer}
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs">
                      <Eye className="w-3.5 h-3.5" />
                      Lihat Sertifikat
                    </span>
                  </div>
                </div>

                {/* Info Sertifikat */}
                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
                    <span className="truncate pr-2">{cert.issuer}</span>
                    <span className="shrink-0">{cert.year}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition line-clamp-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-1">
                    {cert.credentialInfo}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tombol Tampilkan Semua jika sertifikat lebih dari 3 */}
          {CERTIFICATES.length > 3 && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllCerts((prev) => !prev)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-700 hover:border-emerald-500/40 text-xs font-mono transition"
              >
                {showAllCerts
                  ? "Sembunyikan Sebagian ↑"
                  : `Lihat Semua Sertifikat (${CERTIFICATES.length}) ↓`}
              </button>
            </div>
          )}
        </div>

        {/* BARIS 3: 3 Pilar Keahlian Teknis */}
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const IconComponent = group.icon;
            return (
             <div
                key={group.title}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className={`rounded-2xl bg-[#0f1624] border ${group.border} p-6 space-y-4 hover:border-slate-700 transition`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <IconComponent className={`w-5 h-5 ${group.accent}`} />
                  </div>
                  <h3 className="font-bold text-white text-base">
                    {group.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${group.accent} shrink-0`}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Pratinjau Sertifikat */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-2xl bg-[#0f1624] border border-slate-700 overflow-hidden shadow-2xl"
          >
            {/* Header Modal dengan Credential Info Lengkap */}
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-800">
              <div className="space-y-1">
                <h4 className="font-bold text-white text-base sm:text-lg leading-snug">
                  {selectedCert.title}
                </h4>
                <p className="text-xs font-mono text-emerald-400">
                  {selectedCert.issuer} · {selectedCert.year}
                </p>
                {selectedCert.credentialInfo && (
                  <p className="text-xs text-slate-300 pt-0.5 leading-relaxed">
                    {selectedCert.credentialInfo}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup pratinjau"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Isi Gambar Sertifikat */}
            <div className="p-4 sm:p-6 bg-slate-950 flex items-center justify-center">
              {selectedCert.image ? (
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full max-h-[65vh] object-contain rounded-lg"
                />
              ) : (
                <div className="py-12 px-6 text-center space-y-3">
                  <Award className="w-12 h-12 text-emerald-400 mx-auto" />
                  <p className="text-sm text-slate-300">
                    File gambar sertifikat belum dilampirkan.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}