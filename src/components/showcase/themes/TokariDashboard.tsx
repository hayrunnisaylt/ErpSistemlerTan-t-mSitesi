"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  FileSpreadsheet,
  LayoutGrid,
  Package,
  Plus,
  Receipt,
  Search,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { CountUpNumber } from "@/components/showcase/CountUpNumber";
import { Toast } from "@/components/showcase/Toast";
import type { ShowcaseProject } from "@/lib/projects-showcase-config";

interface TokariDashboardProps {
  project: ShowcaseProject;
  screenIndex: number;
  isInView: boolean;
  showToast: boolean;
  reducedMotion: boolean;
}

/**
 * Tokari-inspired UI for ÖFY Toptan Gıda (Toptancı ERP):
 * Clean white sidebar with lime-green active pill, dark bottom wallet widget,
 * capsule stacked bar chart with dark callout tooltip, vivid yellow-lime gradient
 * cash card, segmented monthly target meter, and bottom telemetry tiles.
 */
export function TokariDashboard({
  project,
  screenIndex,
  isInView,
  showToast,
  reducedMotion,
}: TokariDashboardProps) {
  const screen = project.screens[screenIndex] ?? project.screens[0];
  const barPoints = screen.chart.points;
  const barLabels = screen.chart.labels;

  const navItems = [
    { label: "Genel Bakış", icon: LayoutGrid, active: screenIndex === 0 },
    { label: "Stok Uyarıları", icon: Package, active: screenIndex === 1, badge: "4" },
    { label: "AI Fatura", icon: Sparkles, active: screenIndex === 2 },
    { label: "Müşteri Carisi", icon: TrendingUp, active: false },
    { label: "Tahsilatlar", icon: Receipt, active: false },
  ];

  const mainStat = screen.stats[0];
  const secondStat = screen.stats[1];
  const thirdStat = screen.stats[2];

  return (
    <div className="relative flex h-full w-full overflow-hidden rounded-[22px] bg-[#f4f5f6] text-[#17181a] select-none">
      {/* Left White Sidebar */}
      <aside className="flex w-[144px] shrink-0 flex-col border-r border-stone-200/80 bg-white p-3">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#17181a] text-[#d4f76e]">
            <Package className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[11px] font-bold text-[#17181a]">
              {project.brandTitle}
            </p>
            <p className="truncate text-[8px] text-stone-400">
              {project.brandSub}
            </p>
          </div>
        </div>

        {/* Workspace Pill */}
        <div className="mt-2.5 rounded-xl border border-stone-200/80 bg-[#f8f9fa] px-2.5 py-1.5">
          <p className="truncate text-[9px] font-semibold text-stone-800">
            Merkez Depo · İstanbul
          </p>
          <p className="truncate text-[7.5px] text-stone-400">
            Toptan Dağıtım · Aktif
          </p>
        </div>

        <p className="mt-3 px-1.5 text-[7.5px] font-semibold tracking-wider text-stone-400">
          OPERASYON
        </p>

        <ul className="mt-1 space-y-0.5 text-[9.5px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 transition-colors duration-300 ${
                  item.active
                    ? "bg-[#d4f76e] font-semibold text-[#17181a]"
                    : "font-medium text-stone-500"
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Icon className="h-3 w-3 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full bg-[#e86f42] px-1.5 py-0.2 text-[8px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Dark Mini Cash Card at Bottom */}
        <div className="mt-auto rounded-2xl bg-[#17181a] p-2.5 text-white">
          <div className="flex items-center justify-between text-[8px] text-stone-400">
            <span>Canlı Kasa</span>
            <span className="text-[#d4f76e]">Senkron</span>
          </div>
          <p className="mt-1 text-[13px] font-bold tracking-tight tabular-nums">
            ₺42.850
          </p>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-4/5 rounded-full bg-[#d4f76e]" />
          </div>
        </div>
      </aside>

      {/* Main Tokari Workspace */}
      <div className="relative flex min-w-0 flex-1 flex-col p-3.5">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex h-7 w-[195px] items-center gap-1.5 rounded-full border border-stone-200 bg-white px-2.5 text-[9px] text-stone-400">
            <Search className="h-3 w-3 shrink-0" />
            <span className="truncate">Fatura, cari veya stok ara...</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f5b433] px-2.5 py-1 text-[8.5px] font-semibold text-[#17181a]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
              {screen.statusBadge}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600">
              <Bell className="h-3 w-3" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#17181a] text-[8.5px] font-bold text-white">
              {project.userInitials}
            </span>
          </div>
        </div>

        <Toast
          visible={showToast}
          title={screen.toast.title}
          detail={screen.toast.detail}
          reducedMotion={reducedMotion}
          variant="light"
        />

        {/* Greeting & Action Buttons */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div>
            <h4 className="text-[18px] font-bold tracking-[-0.03em] text-[#17181a] leading-none">
              {screen.pageTitle}
            </h4>
            <p className="mt-1 text-[9px] text-stone-500">
              {screen.pageSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[8.5px]">
            <span className="rounded-full border border-stone-200 bg-white px-2.5 py-1 font-semibold text-stone-700">
              <FileSpreadsheet className="mr-1 inline h-2.5 w-2.5" />
              Fatura Tara
            </span>
            <span className="rounded-full bg-[#17181a] px-2.5 py-1 font-semibold text-white">
              <Plus className="mr-0.5 inline h-2.5 w-2.5" />
              Yeni Satış
            </span>
          </div>
        </div>

        {/* Dynamic Stage */}
        <div className="relative mt-2.5 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.32 }}
              className="grid h-full grid-cols-12 grid-rows-[1.35fr_0.95fr] gap-2.5"
            >
              {/* Left Capsule Bar Chart Card */}
              <div className="col-span-5 flex flex-col justify-between rounded-[18px] border border-stone-200/80 bg-white p-3 shadow-2xs">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[9.5px] font-semibold text-stone-700">
                      {screen.chart.title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span className="text-[16px] font-bold tracking-tight text-[#17181a]">
                        <CountUpNumber
                          value={secondStat.value}
                          prefix={secondStat.prefix}
                          suffix={secondStat.suffix}
                          decimals={secondStat.decimals}
                          active={isInView}
                          reducedMotion={reducedMotion}
                        />
                      </span>
                      <span className="rounded-full bg-[#e3f9a6] px-1.5 py-0.5 text-[8px] font-bold text-emerald-900">
                        {screen.chart.badgeText}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[8px] font-semibold text-stone-600">
                    {screen.tabLabel}
                  </span>
                </div>

                {/* Capsule Bars */}
                <div className="relative mt-2 grid h-[88px] grid-cols-6 items-end gap-2">
                  {/* Dark callout pill */}
                  <div className="pointer-events-none absolute right-1 top-0 z-10 rounded-lg bg-[#17181a] px-2 py-1 text-[7.5px] text-white shadow-md">
                    <span className="text-stone-400">Zirve: </span>
                    <strong className="text-[#d4f76e]">
                      {screen.chart.badgeText}
                    </strong>
                  </div>

                  {barPoints.map((val, i) => {
                    const isLast = i === barPoints.length - 1;
                    return (
                      <div
                        key={barLabels[i]}
                        className="flex h-full flex-col items-center justify-end gap-1"
                      >
                        <div className="flex h-[68px] w-full items-end rounded-full bg-stone-100 p-0.5">
                          <motion.div
                            initial={{
                              height: reducedMotion ? `${val}%` : "18%",
                            }}
                            animate={{
                              height: isInView || reducedMotion ? `${val}%` : "18%",
                            }}
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : { duration: 0.7, delay: i * 0.06 }
                            }
                            className={`w-full rounded-full ${
                              isLast
                                ? "bg-gradient-to-t from-[#17181a] via-[#17181a] to-[#d4f76e]"
                                : "bg-stone-300"
                            }`}
                          />
                        </div>
                        <span className="text-[7.5px] font-medium text-stone-400">
                          {barLabels[i]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Center Vivid Yellow-Lime Gradient Wallet Card */}
              <div
                className="col-span-4 flex flex-col justify-between rounded-[18px] p-3 text-[#17181a] shadow-sm"
                style={{
                  background:
                    "linear-gradient(150deg, #ffca3a 0%, #f5e653 52%, #d4f76e 100%)",
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[9.5px] font-bold">{mainStat.label}</p>
                    <p className="text-[8px] text-stone-800/75">
                      {mainStat.hint}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-[8px] font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    Aktif
                  </span>
                </div>

                <div>
                  <p className="text-[8px] font-semibold uppercase tracking-wider text-stone-800/70">
                    Güncel Bakiye
                  </p>
                  <p className="mt-0.5 text-[21px] font-extrabold tracking-[-0.03em] leading-none">
                    <CountUpNumber
                      value={mainStat.value}
                      prefix={mainStat.prefix}
                      suffix={mainStat.suffix}
                      decimals={mainStat.decimals}
                      active={isInView}
                      reducedMotion={reducedMotion}
                    />
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#17181a] text-white">
                    <Plus className="h-3 w-3" />
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#17181a] text-white">
                    <Wallet className="h-3 w-3" />
                  </span>
                  <span className="ml-auto rounded-full bg-black/10 px-2 py-1 text-[8px] font-semibold">
                    Tahsilat →
                  </span>
                </div>
              </div>

              {/* Right Segmented Target Card */}
              <div className="col-span-3 flex flex-col justify-between rounded-[18px] border border-stone-200/80 bg-white p-3 shadow-2xs">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-semibold text-stone-600">
                      {screen.gauge.label}
                    </p>
                    <span className="rounded-full bg-[#e3f9a6] px-1.5 py-0.5 text-[7.5px] font-bold text-emerald-900">
                      {screen.gauge.statusText}
                    </span>
                  </div>
                  <p className="mt-1 text-[16px] font-bold tracking-tight text-[#17181a]">
                    <CountUpNumber
                      value={screen.gauge.target}
                      suffix={screen.gauge.suffix}
                      decimals={screen.gauge.decimals}
                      active={isInView}
                      reducedMotion={reducedMotion}
                    />
                  </p>
                  <p className="text-[8px] text-stone-400">
                    {screen.gauge.sublabel}
                  </p>
                </div>

                {/* Segmented green tick bars (like Tokari Monthly budget) */}
                <div className="grid grid-cols-10 gap-0.5 pt-2">
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const filled = idx < Math.round(screen.gauge.target / 10);
                    return (
                      <span
                        key={idx}
                        className={`h-5 rounded-[2px] ${
                          filled ? "bg-[#9ad94c]" : "bg-stone-200"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Bottom Left List Card */}
              <div className="col-span-6 flex flex-col justify-between rounded-[18px] border border-stone-200/80 bg-white p-3 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-[9.5px] font-bold text-[#17181a]">
                    {screen.rowsTitle}
                  </p>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[8px] font-medium text-stone-600">
                    Tümü
                  </span>
                </div>
                <div className="mt-1.5 space-y-1 text-[8.5px]">
                  {screen.rows.map((row) => (
                    <div
                      key={row.title}
                      className="flex items-center justify-between rounded-lg bg-stone-50 px-2 py-1"
                    >
                      <span className="truncate font-semibold text-stone-800">
                        {row.title}
                      </span>
                      <span className="shrink-0 font-bold text-[#17181a]">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Right Dark Feature Card (like Tokari Model speed & cache) */}
              <div className="col-span-6 flex flex-col justify-between rounded-[18px] bg-[#17181a] p-3 text-white shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9.5px] font-semibold text-white">
                      {thirdStat.label}
                    </p>
                    <p className="text-[8px] text-stone-400">
                      {thirdStat.hint}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Otomatik
                  </span>
                </div>

                <div className="mt-1 flex items-end justify-between">
                  <p className="text-[20px] font-bold tracking-tight text-[#d4f76e]">
                    <CountUpNumber
                      value={thirdStat.value}
                      prefix={thirdStat.prefix}
                      suffix={thirdStat.suffix}
                      decimals={thirdStat.decimals}
                      active={isInView}
                      reducedMotion={reducedMotion}
                    />
                  </p>
                  <div className="flex gap-1 text-[8px]">
                    <span className="rounded-md bg-white px-2 py-0.5 font-bold text-[#17181a]">
                      Hızlı
                    </span>
                    <span className="rounded-md bg-white/10 px-2 py-0.5 text-stone-300">
                      AI
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
