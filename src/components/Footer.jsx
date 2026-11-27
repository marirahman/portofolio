import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070a11] text-slate-400 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-slate-300">M. Ari Rahman</span>
          <span>·</span>
          <span>Cianjur, ID</span>
        </div>

        <p className="text-slate-500 text-center">
          Built with React, Vite & Tailwind CSS · © {currentYear}
        </p>

        <a
          href="#home"
          className="text-slate-400 hover:text-emerald-400 transition"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}