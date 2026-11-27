import React, { useState } from "react";
import { PROJECTS_DATA } from "../data/projects";

const CATEGORIES = ["All", "Web App", "Cloud & Server", "Automation"];

function CategoryBadgeIcon({ category }) {
  if (category === "Web App") {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    );
  }
  if (category === "Cloud & Server") {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    );
  }
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((item) => item.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-20 bg-[#090d16] text-slate-100 border-b border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        {/* Header & Filter Bar */}
       <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div data-aos="fade-right" className="space-y-2">
            <p className="text-xs font-mono text-emerald-400 tracking-widest uppercase">
              [ 02 / 03 ] · Selected Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Proyek & Studi Kasus Teknis
            </h2>
            <p className="text-slate-400 max-w-xl text-sm sm:text-base">
              Klik pada kartu proyek untuk melihat rincian masalah teknis, arsitektur solusi, dan teknologi yang digunakan.
            </p>
          </div>

        {/* Filter Tabs */}
        <div data-aos="fade-left" className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 border ${
                  isActive
                    ? "bg-emerald-500 text-slate-950 font-semibold border-emerald-400 shadow-md shadow-emerald-500/20"
                    : "bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

        {/* Grid Kartu Proyek */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-2xl bg-[#0e1523] border border-slate-800 hover:border-emerald-500/50 hover:shadow-emerald-500/10 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-lg"
            >
              <div className="space-y-4">
                {/* Top Meta */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
                    <CategoryBadgeIcon category={project.category} />
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title & Summary */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition flex items-start justify-between gap-2">
                    <span>{project.title}</span>
                    <svg
                      className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-emerald-400 transition mt-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div className="pt-5 mt-5 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detail Case Study */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="animate-modal-pop bg-[#0e1523] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <span>{selectedProject.category}</span>
                  <span>·</span>
                  <span className="text-cyan-400">{selectedProject.status}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
                aria-label="Tutup"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <span className="text-xs font-mono text-amber-400 uppercase">
                  Tantangan / Masalah
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedProject.problem}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <span className="text-xs font-mono text-emerald-400 uppercase">
                  Implementasi Solusi
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono text-slate-400 uppercase">
                Poin Teknis Utama
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack & Action */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition"
                >
                  Kunjungi Live Demo
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}