"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bell,
  Layers,
  Package,
  PawPrint,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { MiniChart } from "@/components/showcase/MiniChart";
import { RadialGauge } from "@/components/showcase/RadialGauge";
import { StatTile } from "@/components/showcase/StatTile";
import { Toast } from "@/components/showcase/Toast";
import type {
  ProjectAccentIcon,
  ShowcaseProject,
} from "@/lib/projects-showcase-config";

interface DashboardShellProps {
  project: ShowcaseProject;
  screenIndex: number;
  isInView: boolean;
  showToast: boolean;
  reducedMotion: boolean;
}

function renderBrandIcon(icon: ProjectAccentIcon) {
  const cls = "h-3.5 w-3.5 text-[#f4f4f2]";
  if (icon === "package") return <Package className={cls} />;
  if (icon === "activity") return <Activity className={cls} />;
  if (icon === "paw") return <PawPrint className={cls} />;
  return <Layers className={cls} />;
}

/**
 * Reusable Ombria-inspired monochrome graphite glassmorphism ERP dashboard shell.
 * Designed at a crisp fixed desktop canvas (680x450) and scaled cleanly via ScaledFrame.
 */
export function DashboardShell({
  project,
  screenIndex,
  isInView,
  showToast,
  reducedMotion,
}: DashboardShellProps) {
  const activeScreen = project.screens[screenIndex] ?? project.screens[0];
  let flatNavIndex = 0;

  return (
    <div
      className="relative flex h-full w-full overflow-hidden rounded-[24px] border border-white/12 p-3 text-[#e8e8e6] select-none"
      style={{
        background:
          "linear-gradient(145deg, rgba(58,61,64,0.94) 0%, rgba(42,44,46,0.97) 58%, rgba(36,38,40,0.98) 100%)",
        backdropFilter: "blur(20px)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -18px 40px rgba(0,0,0,0.28), 0 24px 48px rgba(0,0,0,0.28)",
      }}
    >
      {/* Subtle top edge specular shine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      {/* Left Vertical Glass Sidebar */}
      <aside className="flex w-[148px] shrink-0 flex-col rounded-[18px] border border-white/10 bg-white/[0.045] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        {/* Brand Header */}
        <div className="flex items-center gap-2 px-1 py-1">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
            {renderBrandIcon(project.icon)}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[11px] font-medium tracking-[-0.01em] text-[#f4f4f2]">
              {project.brandTitle}
            </p>
            <p className="truncate text-[8.5px] text-stone-400">
              {project.brandSub}
            </p>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="mt-3 flex-1 space-y-2.5">
          {project.sidebarSections.map((section) => (
            <div key={section.heading}>
              <p className="px-2 text-[7.5px] font-semibold tracking-[0.14em] text-stone-400/80">
                {section.heading}
              </p>
              <ul className="mt-1 space-y-0.5">
                {section.items.map((item) => {
                  const idx = flatNavIndex++;
                  const isActive = idx === activeScreen.sidebarIndex;

                  return (
                    <li
                      key={item.label}
                      className={`flex items-center justify-between rounded-full px-2.5 py-1.5 text-[9.5px] transition-colors duration-300 ${
                        isActive
                          ? "bg-white font-medium text-[#1e2022] shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
                          : "font-normal text-stone-300/85"
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`ml-1 rounded-full px-1.5 py-0.2 text-[8px] font-semibold ${
                            isActive
                              ? "bg-[#2a2c2e] text-white"
                              : "bg-white/12 text-stone-200"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Status Pill */}
        <div className="mt-2 flex items-center gap-2 rounded-[14px] border border-white/10 bg-black/20 px-2 py-1.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/12 text-[8.5px] font-semibold text-white">
            {project.userInitials}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[9px] font-medium text-[#f4f4f2]">
              Sistem Çevrimiçi
            </p>
            <p className="flex items-center gap-1 text-[7.5px] text-stone-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Bulut Senkron
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="relative ml-3 flex min-w-0 flex-1 flex-col">
        {/* Top Bar: Frosted Search + Status Pill + Circular Icon Buttons */}
        <div className="flex items-center justify-between gap-2 pb-2.5">
          <div className="flex h-8 w-[205px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 text-[10px] text-stone-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <Search className="h-3 w-3 shrink-0 text-stone-400" />
            <span className="truncate">Ara · {project.domainLabel}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-2.5 text-[9px] font-medium text-stone-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {activeScreen.statusBadge}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-stone-300">
              <Bell className="h-3 w-3" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-stone-300">
              <SlidersHorizontal className="h-3 w-3" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/15 text-[9px] font-medium text-white">
              {project.userInitials}
            </span>
          </div>
        </div>

        {/* Slide-in Toast Notification */}
        <Toast
          visible={showToast}
          title={activeScreen.toast.title}
          detail={activeScreen.toast.detail}
          reducedMotion={reducedMotion}
        />

        {/* Dynamic Screen Stage */}
        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen.id}
              initial={
                reducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: -8 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex h-full flex-col justify-between"
            >
              {/* Page Title & Ombria Sub-Tabs */}
              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-stone-400">
                    {project.sectorLabel}
                  </p>
                  <h4 className="truncate text-[20px] font-medium tracking-[-0.03em] text-[#f5f5f3] leading-tight">
                    {activeScreen.pageTitle}
                  </h4>
                  <p className="truncate text-[9.5px] text-stone-400">
                    {activeScreen.pageSubtitle}
                  </p>
                </div>

                {/* Screen Switcher Tabs */}
                <div className="flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-black/20 p-0.5">
                  {project.screens.map((scr, idx) => {
                    const selected = idx === screenIndex;
                    return (
                      <span
                        key={scr.id}
                        className={`rounded-full px-2.5 py-1 text-[8.5px] font-medium transition-colors duration-300 ${
                          selected
                            ? "bg-white text-[#1f2123] shadow-sm"
                            : "text-stone-400"
                        }`}
                      >
                        {scr.tabLabel}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Hero Dial + Right Chart & Activity */}
              <div className="mt-2.5 grid flex-1 grid-cols-12 gap-2.5">
                <div className="col-span-5 flex flex-col">
                  <RadialGauge
                    gauge={activeScreen.gauge}
                    active={isInView}
                    reducedMotion={reducedMotion}
                  />
                </div>

                <div className="col-span-7 flex flex-col justify-between gap-2.5">
                  <MiniChart
                    chart={activeScreen.chart}
                    active={isInView}
                    reducedMotion={reducedMotion}
                  />

                  {/* Frosted Compact Rows */}
                  <div className="flex-1 rounded-[18px] border border-white/10 bg-white/[0.04] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                    <p className="mb-1 text-[9px] font-medium uppercase tracking-wider text-stone-400">
                      {activeScreen.rowsTitle}
                    </p>
                    <div className="divide-y divide-white/8">
                      {activeScreen.rows.map((row) => (
                        <div
                          key={row.title}
                          className="flex items-center justify-between gap-2 py-1 text-[9.5px] first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-[#f1f1ef]">
                              {row.title}
                            </p>
                            <p className="truncate text-[8px] text-stone-400">
                              {row.meta}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[8.5px] font-medium tabular-nums ${
                              row.isPositive
                                ? "border border-emerald-400/20 bg-emerald-500/12 text-emerald-300"
                                : "bg-white/8 text-stone-200"
                            }`}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom 3 Compact Stat Tiles */}
              <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                {activeScreen.stats.map((stat) => (
                  <StatTile
                    key={stat.label}
                    stat={stat}
                    active={isInView}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
