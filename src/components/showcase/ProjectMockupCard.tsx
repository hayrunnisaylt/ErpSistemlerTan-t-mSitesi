"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ScaledFrame } from "@/components/ScaledFrame";
import { DashboardShell } from "@/components/showcase/DashboardShell";
import { ClivoDashboard } from "@/components/showcase/themes/ClivoDashboard";
import { LulloDashboard } from "@/components/showcase/themes/LulloDashboard";
import { TokariDashboard } from "@/components/showcase/themes/TokariDashboard";
import type { ShowcaseProject } from "@/lib/projects-showcase-config";

interface ProjectDashboardViewProps {
  project: ShowcaseProject;
  screenIndex: number;
  isInView: boolean;
  showToast: boolean;
  reducedMotion: boolean;
}

/** Dispatches each project to its own distinct reference design language. */
export function ProjectDashboardView({
  project,
  screenIndex,
  isInView,
  showToast,
  reducedMotion,
}: ProjectDashboardViewProps) {
  if (project.id === "ofy") {
    return (
      <TokariDashboard
        project={project}
        screenIndex={screenIndex}
        isInView={isInView}
        showToast={showToast}
        reducedMotion={reducedMotion}
      />
    );
  }
  if (project.id === "fizyovita") {
    return (
      <LulloDashboard
        project={project}
        screenIndex={screenIndex}
        isInView={isInView}
        showToast={showToast}
        reducedMotion={reducedMotion}
      />
    );
  }
  if (project.id === "zanaat") {
    return (
      <ClivoDashboard
        project={project}
        screenIndex={screenIndex}
        isInView={isInView}
        showToast={showToast}
        reducedMotion={reducedMotion}
      />
    );
  }
  // PatiVet uses the Ombria dark monochrome glassmorphism design
  return (
    <DashboardShell
      project={project}
      screenIndex={screenIndex}
      isInView={isInView}
      showToast={showToast}
      reducedMotion={reducedMotion}
    />
  );
}

const outerFrameStyles: Record<ShowcaseProject["id"], string> = {
  ofy: "border-[#1b1b1b]/12 bg-[#f4f5f6] shadow-[0_22px_55px_rgba(27,27,27,0.12)] hover:shadow-[0_30px_68px_rgba(27,27,27,0.18)]",
  fizyovita:
    "border-[#1b1b1b]/12 bg-[#eef1ec] shadow-[0_22px_55px_rgba(47,42,36,0.11)] hover:shadow-[0_30px_68px_rgba(47,42,36,0.17)]",
  pativet:
    "border-[#1b1b1b]/15 bg-[#2a2c2e] shadow-[0_24px_60px_rgba(27,27,27,0.22)] hover:shadow-[0_32px_72px_rgba(27,27,27,0.3)]",
  zanaat:
    "border-[#1b1b1b]/12 bg-[#eef0f3] shadow-[0_22px_55px_rgba(20,21,23,0.12)] hover:shadow-[0_30px_68px_rgba(20,21,23,0.18)]",
};

interface ProjectMockupCardProps {
  project: ShowcaseProject;
  index: number;
  globallyPaused: boolean;
  reducedMotion: boolean;
  onOpenPreview: (project: ShowcaseProject) => void;
}

export function ProjectMockupCard({
  project,
  index,
  globallyPaused,
  reducedMotion,
  onOpenPreview,
}: ProjectMockupCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [screenIndex, setScreenIndex] = useState(0);
  const [showToast, setShowToast] = useState(false);

  // Track viewport visibility via IntersectionObserver
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Auto-rotate between the 3 project screens only while visible & unpaused
  useEffect(() => {
    if (reducedMotion || !isInView || globallyPaused || isHovered) {
      return;
    }

    const startOffset = index * 900;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const offsetTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setScreenIndex((prev) => (prev + 1) % project.screens.length);
      }, 4400);
    }, startOffset);

    return () => {
      clearTimeout(offsetTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [
    reducedMotion,
    isInView,
    globallyPaused,
    isHovered,
    index,
    project.screens.length,
  ]);

  // Trigger a clean slide-in Toast periodically while active & visible
  useEffect(() => {
    if (reducedMotion || !isInView || globallyPaused) {
      return;
    }

    const hideInitial = setTimeout(() => setShowToast(false), 0);
    const showTimer = setTimeout(() => setShowToast(true), 850);
    const hideTimer = setTimeout(() => setShowToast(false), 3500);

    return () => {
      clearTimeout(hideInitial);
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [screenIndex, isInView, globallyPaused, reducedMotion]);

  const toastVisible = reducedMotion
    ? true
    : isInView && !globallyPaused && showToast;

  return (
    <motion.article
      ref={cardRef}
      initial={
        reducedMotion
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 34, filter: "blur(8px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: 0.65,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className="w-[86vw] max-w-[540px] shrink-0 snap-center md:w-full md:max-w-none"
    >
      {/* Decorative Live Dashboard Mockup (no hover tilt) */}
      <div
        aria-hidden="true"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onOpenPreview(project)}
        className={`group relative cursor-pointer overflow-hidden rounded-[26px] border p-2 transition-shadow duration-300 ${outerFrameStyles[project.id]}`}
      >
        <ScaledFrame designWidth={680} designHeight={448}>
          <ProjectDashboardView
            project={project}
            screenIndex={screenIndex}
            isInView={isInView}
            showToast={toastVisible}
            reducedMotion={reducedMotion}
          />
        </ScaledFrame>
      </div>

      {/* Accessible Project Caption below Mockup */}
      <div className="mt-4 flex flex-col gap-2 px-1 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold tracking-tight text-[#1b1b1b] sm:text-xl">
              {project.name}
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1b1b1b]/12 bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#1b1b1b]/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              {project.sectorLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#1b1b1b]/70">{project.oneLiner}</p>
        </div>

        <a
          href={project.demoHref}
          onClick={(e) => {
            e.preventDefault();
            onOpenPreview(project);
          }}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#1b1b1b] transition-colors hover:text-emerald-700"
        >
          <span>Canlı demoyu gör</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}
