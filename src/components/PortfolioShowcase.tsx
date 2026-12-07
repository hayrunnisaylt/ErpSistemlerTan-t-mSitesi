"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import { ScaledFrame } from "@/components/ScaledFrame";
import {
  ProjectDashboardView,
  ProjectMockupCard,
} from "@/components/showcase/ProjectMockupCard";
import {
  showcaseProjects,
  type ShowcaseProject,
} from "@/lib/projects-showcase-config";

export function PortfolioShowcase() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [manualPaused, setManualPaused] = useState(false);
  const [modalProject, setModalProject] = useState<ShowcaseProject | null>(
    null
  );
  const [modalScreenIdx, setModalScreenIdx] = useState(0);

  // Close preview modal with Escape
  useEffect(() => {
    if (!modalProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalProject]);

  const openPreview = (project: ShowcaseProject) => {
    setModalScreenIdx(0);
    setModalProject(project);
  };

  return (
    <section
      id="vitrin"
      aria-labelledby="showcase-heading"
      className="relative scroll-mt-20 border-b border-[#1b1b1b]/10 bg-[#eeede9] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1520px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading (keeps site's existing typography & #eeede9 aesthetic) */}
        <div className="scroll-reveal mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-800">
            <span
              className="h-px w-8 bg-gradient-to-r from-transparent to-emerald-700/60"
              aria-hidden="true"
            />
            <span>Canlı Sistem Vitrini</span>
            <span
              className="h-px w-8 bg-gradient-to-l from-transparent to-emerald-700/60"
              aria-hidden="true"
            />
          </div>

          <h2
            id="showcase-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-[#1b1b1b] sm:text-4xl lg:text-5xl"
          >
            Gerçek İşletmeler İçin Geliştirdiğimiz Sistemleri{" "}
            <span className="text-emerald-700">Canlı İnceleyin</span>
          </h2>

          <p className="mt-4 text-base text-[#1b1b1b]/70 sm:text-lg">
            Her sektör için sıfırdan tasarlanan ERP panellerimiz kendi içinde
            canlı kasa, stok ve randevu verilerini günceller. Kartların üzerine
            gelin veya tıklayarak detaylı ekranları inceleyin.
          </p>

          {/* Accessible Pause / Play Control for auto-rotating previews (WCAG 2.2.2) */}
          {!prefersReducedMotion && (
            <div className="mt-6 inline-flex items-center gap-3 text-xs font-medium text-[#1b1b1b]/70">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    manualPaused ? "bg-amber-500" : "bg-emerald-600"
                  }`}
                />
                {manualPaused
                  ? "Ekran geçişleri duraklatıldı"
                  : "Canlı ekranlar otomatik güncelleniyor"}
              </span>
              <span className="text-[#1b1b1b]/25">•</span>
              <button
                type="button"
                onClick={() => setManualPaused((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#1b1b1b]/8 px-2.5 py-1 text-xs font-semibold text-[#1b1b1b] transition-colors hover:bg-[#1b1b1b]/15"
              >
                {manualPaused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    Devam Et
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    Duraklat
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Responsive Grid: Desktop 2-col, Tablet 1-col, Mobile horizontal scroll-snap carousel */}
        <div className="mt-12 -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-1 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-2">
          {showcaseProjects.map((project, index) => (
            <ProjectMockupCard
              key={project.id}
              project={project}
              index={index}
              globallyPaused={manualPaused || Boolean(modalProject)}
              reducedMotion={prefersReducedMotion}
              onOpenPreview={openPreview}
            />
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-2 text-center text-xs text-[#1b1b1b]/55 md:hidden">
          Diğer projeleri görmek için yana kaydırın →
        </p>
      </div>

      {/* Enlarged Interactive Preview Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setModalProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92dvh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-[#232527] p-4 text-[#f4f4f2] shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {modalProject.sectorLabel}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-xl font-bold text-white sm:text-2xl"
                >
                  {modalProject.name}
                </h3>
                <p className="mt-1 text-sm text-stone-300">
                  {modalProject.oneLiner}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Önizlemeyi Kapat"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Screen Switcher Buttons inside Modal */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {modalProject.screens.map((scr, idx) => (
                  <button
                    key={scr.id}
                    type="button"
                    onClick={() => setModalScreenIdx(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      modalScreenIdx === idx
                        ? "bg-white text-[#1e2022] shadow-sm"
                        : "border border-white/12 bg-white/5 text-stone-300 hover:bg-white/10"
                    }`}
                  >
                    {scr.tabLabel}
                  </button>
                ))}
              </div>

              <a
                href="#iletisim"
                onClick={() => setModalProject(null)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-stone-950 transition-colors hover:bg-emerald-400"
              >
                Benzer Sistem İçin Demo İste →
              </a>
            </div>

            {/* Large Live Theme-Specific Dashboard */}
            <div className="mt-4" aria-hidden="true">
              <ScaledFrame designWidth={740} designHeight={470}>
                <ProjectDashboardView
                  project={modalProject}
                  screenIndex={modalScreenIdx}
                  isInView={true}
                  showToast={true}
                  reducedMotion={prefersReducedMotion}
                />
              </ScaledFrame>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
