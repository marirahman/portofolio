import React, { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    message: "",
  });

  const emailAddress = "marirahmanar@gmail.com";
  const whatsappNumber = "6287897924637";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Peluang Karier / Kolaborasi - ${formData.company || formData.name}`
    );
    const body = encodeURIComponent(
      `Halo M. Ari Rahman,\n\nPerkenalkan saya ${formData.name}${
        formData.company ? ` dari ${formData.company}` : ""
      }.\n\n${formData.message}\n\nTerima kasih.`
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-20 bg-[#0b101b] text-slate-100 border-b border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="space-y-2">
          <p className="text-xs font-mono text-emerald-400 tracking-widest uppercase">
            [ 03 / 03 ] · Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Mari Terhubung & Berkolaborasi
          </h2>
         <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Terbuka untuk berbagai peluang karier penuh waktu, kontrak, maupun kolaborasi proyek baik di bidang{" "}
            <strong className="text-slate-200">
              IT & Teknologi Informasi
            </strong>{" "}
            maupun{" "}
            <strong className="text-slate-200">
              Administrasi, Operasional, dan bidang umum lainnya
            </strong>
            . Silakan hubungi saya melalui saluran di bawah ini.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* KOLOM KIRI: Kartu Kontak Langsung (5 Kolom) */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-[#0f1624] border border-slate-800 flex items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <span className="text-xs font-mono text-cyan-400 uppercase">
                  Email Utama
                </span>
                <p className="text-sm sm:text-base font-semibold text-white truncate">
                  {emailAddress}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 border border-slate-700 hover:border-emerald-500/40 text-xs font-mono transition"
              >
                {copied ? "✓ Tersalin" : "Copy"}
              </button>
            </div>

            {/* WhatsApp Card */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Halo Ari, saya melihat portofolio Anda dan tertarik untuk berdiskusi lebih lanjut."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="block p-5 rounded-2xl bg-[#0f1624] border border-slate-800 hover:border-emerald-500/50 transition group"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-emerald-400 uppercase">
                    WhatsApp / Telepon
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-white group-hover:text-emerald-400 transition">
                    +62 878-9792-4637
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400 group-hover:text-emerald-400 transition">
                  Chat →
                </span>
              </div>
            </a>

            {/* Lokasi & Status Card */}
            <div className="p-5 rounded-2xl bg-[#0f1624] border border-slate-800 space-y-2">
              <span className="text-xs font-mono text-slate-400 uppercase">
                Domisili & Kesiapan Kerja
              </span>
              <p className="text-sm font-semibold text-white">
                Karangtengah, Kab. Cianjur, Jawa Barat
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Siap ditempatkan di berbagai wilayah (on-site) maupun bekerja secara hybrid/remote.
              </p>
            </div>
          </div>

          {/* KOLOM KANAN: Formulir Pesan Cepat (7 Kolom) */}
          <form
            data-aos="fade-left"
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-[#0f1624] border border-slate-800 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-slate-400">
                  Nama Anda / Rekruter *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-slate-400">
                  Perusahaan / Instansi
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  placeholder="Contoh: PT Teknologi Nusantara"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-mono text-slate-400">
                Pesan atau Detail Posisi *
              </label>
              <textarea
                rows="4"
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tuliskan pesan, tawaran posisi pekerjaan, atau detail kolaborasi Anda di sini..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="text-xs text-slate-500 font-mono">
                * Otomatis membuka aplikasi email Anda
              </span>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition shadow-lg shadow-emerald-500/20"
              >
                Kirim Pesan Email →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}