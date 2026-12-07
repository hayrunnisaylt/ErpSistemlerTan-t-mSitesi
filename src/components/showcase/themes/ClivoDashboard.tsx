"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Layers,
  Mail,
  Package,
  Plus,
  Search,
  Settings,
  Wallet,
} from "lucide-react";
import { CountUpNumber } from "@/components/showcase/CountUpNumber";
import { Toast } from "@/components/showcase/Toast";
import type { ShowcaseProject } from "@/lib/projects-showcase-config";

interface ClivoDashboardProps {
  project: ShowcaseProject;
  screenIndex: number;
  isInView: boolean;
  showToast: boolean;
  reducedMotion: boolean;
}

/**
 * Clivo-inspired UI for Zanaat Atölye (Atölye ERP):
 * Cool light-gray canvas, narrow dark vertical icon rail on far left,
 * floating horizontal top pill navigation, 4 bold colored KPI cards
 * (royal blue, teal-slate, pitch black, vivid yellow), target-line area chart,
 * and right-hand production/order checklist.
 */
export function ClivoDashboard({
  project,
  screenIndex,
  isInView,
  showToast,
  reducedMotion,
}: ClivoDashboardProps) {
  const blueGradId = useId();
  const screen = project.screens[screenIndex] ?? project.screens[0];

  const railIcons = [
    Search,
    ClipboardList,
    Layers,
    Package,
    Wallet,
    Calendar,
    Settings,
  ];

  const kpiCards = [
    {
      bg: "bg-[#2463eb]",
      text: "text-white",
      sub: "text-blue-100/80",
      pill: "bg-white/15 text-white",
      stat: screen.stats[0],
    },
    {
      bg: "bg-[#317c8b]",
      text: "text-white",
      sub: "text-teal-100/80",
      pill: "bg-white/15 text-white",
      stat: screen.stats[1],
    },
    {
      bg: "bg-[#111214]",
      text: "text-white",
      sub: "text-stone-400",
      pill: "bg-white text-[#111214]",
      stat: screen.stats[2],
    },
    {
      bg: "bg-[#ede84c]",
      text: "text-[#141517]",
      sub: "text-[#141517]/70",
      pill: "bg-black/10 text-[#141517]",
      stat: {
        label: screen.gauge.label,
        value: screen.gauge.target,
        suffix: screen.gauge.suffix,
        decimals: screen.gauge.decimals,
        hint: screen.gauge.sublabel,
      },
    },
  ];

  const w = 290;
  const h = 104;
  const pts = screen.chart.points;
  const minV = Math.min(...pts) * 0.78;
  const maxV = Math.max(...pts) * 1.12;
  const span = Math.max(1, maxV - minV);
  const coords = pts.map((v, idx) => ({
    x: 10 + (idx / Math.max(1, pts.length - 1)) * (w - 20),
    y: h - 12 - ((v - minV) / span) * (h - 24),
  }));
  const linePath = coords.reduce((acc, p, i, arr) => {
    if (i === 0) return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    const prev = arr[i - 1];
    const cx = ((prev.x + p.x) / 2).toFixed(1);
    return `${acc} C ${cx} ${prev.y.toFixed(1)}, ${cx} ${p.y.toFixed(1)}, ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }, "");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${h} L ${coords[0].x.toFixed(1)} ${h} Z`;
  const last = coords[coords.length - 1];

  return (
    <div className="relative flex h-full w-full gap-2.5 overflow-hidden rounded-[22px] bg-[#eef0f3] p-3 text-[#141517] select-none">
      {/* Far-Left Dark Vertical Icon Rail */}
      <aside className="flex w-9 shrink-0 flex-col items-center justify-between rounded-full bg-[#171816] py-3 text-stone-400">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[9px] font-extrabold text-[#171816]">
          Z
        </span>

        <div className="flex flex-col items-center gap-2.5">
          {railIcons.map((Icon, i) => {
            const active = i === screenIndex + 1;
            return (
              <span
                key={i}
                className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
                  active ? "bg-white/15 text-white" : "text-stone-400"
                }`}
              >
                <Icon className="h-3 w-3" />
                {active && (
                  <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[#ede84c]" />
                )}
              </span>
            );
          })}
        </div>

        <span className="h-2 w-2 rounded-full bg-emerald-400" />
      </aside>

      {/* Main Workspace */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Top Floating Horizontal Pill Navbar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold tracking-tight text-[#141517]">
              {project.brandTitle}
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white/80 p-0.5 shadow-2xs">
            {project.screens.map((scr, idx) => (
              <span
                key={scr.id}
                className={`rounded-full px-2.5 py-1 text-[8.5px] font-semibold transition-colors ${
                  idx === screenIndex
                    ? "bg-[#171816] text-white"
                    : "text-stone-500"
                }`}
              >
                {scr.tabLabel}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-stone-600 shadow-2xs">
              <Mail className="h-2.5 w-2.5" />
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-stone-600 shadow-2xs">
              <Bell className="h-2.5 w-2.5" />
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#171816] text-[8px] font-bold text-white">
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

        {/* Greeting & Action Row */}
        <div className="mt-2.5 flex items-end justify-between gap-2">
          <div>
            <p className="text-[8.5px] text-stone-500">
              Atölye Üretim &amp; Sipariş Kontrolü
            </p>
            <h4 className="text-[19px] font-bold tracking-[-0.03em] text-[#141517] leading-none">
              {screen.pageTitle}
            </h4>
          </div>
          <div className="flex items-center gap-1.5 text-[8.5px]">
            <span className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-1 font-semibold text-stone-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              {screen.statusBadge}
            </span>
            <span className="rounded-full bg-[#171816] px-2.5 py-1 font-semibold text-white">
              <Plus className="mr-0.5 inline h-2.5 w-2.5" />
              Yeni Sipariş
            </span>
          </div>
        </div>

        {/* Dynamic Screen Stage */}
        <div className="relative mt-2.5 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.32 }}
              className="flex h-full flex-col justify-between gap-2.5"
            >
              {/* 4 Bold Colored KPI Cards */}
              <div className="grid grid-cols-4 gap-2">
                {kpiCards.map((card) => (
                  <div
                    key={card.stat.label}
                    className={`flex flex-col justify-between rounded-[16px] ${card.bg} p-2.5 shadow-sm`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className={`truncate text-[8px] font-medium ${card.sub}`}>
                        {card.stat.label}
                      </span>
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${card.pill}`}
                      >
                        <ArrowUpRight className="h-2.5 w-2.5" />
                      </span>
                    </div>
                    <p className={`mt-1.5 truncate text-[15px] font-bold tracking-tight ${card.text}`}>
                      <CountUpNumber
                        value={card.stat.value}
                        prefix={"prefix" in card.stat ? card.stat.prefix : ""}
                        suffix={card.stat.suffix}
                        decimals={card.stat.decimals}
                        active={isInView}
                        reducedMotion={reducedMotion}
                      />
                    </p>
                    <span className={`mt-0.5 truncate text-[7.5px] ${card.sub}`}>
                      {card.stat.hint}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Split: White Target Area Chart (left) + Task Checklist (right) */}
              <div className="grid flex-1 grid-cols-12 gap-2.5">
                {/* Target Area Chart */}
                <div className="col-span-7 flex flex-col justify-between rounded-[18px] bg-white p-3 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-[#141517]">
                        {screen.chart.title}
                      </p>
                      <p className="text-[8px] text-stone-400">
                        {screen.chart.subtitle}
                      </p>
                    </div>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[8.5px] font-bold text-[#2463eb]">
                      {screen.chart.badgeText}
                    </span>
                  </div>

                  <div className="relative">
                    {/* Floating Callout Tooltip */}
                    <div className="pointer-events-none absolute right-2 top-1 z-10 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[7.5px] shadow-md">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#2463eb] mr-1" />
                      <strong className="text-[#141517]">
                        {screen.chart.badgeText}
                      </strong>
                    </div>

                    <svg
                      viewBox={`0 0 ${w} ${h}`}
                      className="h-[100px] w-full overflow-visible"
                    >
                      <defs>
                        <linearGradient id={blueGradId} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="rgba(36,99,235,0.26)" />
                          <stop offset="100%" stopColor="rgba(36,99,235,0.02)" />
                        </linearGradient>
                      </defs>

                      {/* Dashed Target Line */}
                      <line
                        x1="8"
                        x2={w - 8}
                        y1={h * 0.36}
                        y2={h * 0.36}
                        stroke="#171816"
                        strokeWidth="1.2"
                        strokeDasharray="4 3"
                        opacity="0.55"
                      />

                      <motion.path
                        d={areaPath}
                        fill={`url(#${blueGradId})`}
                        initial={{ opacity: reducedMotion ? 1 : 0 }}
                        animate={{
                          opacity: isInView || reducedMotion ? 1 : 0,
                        }}
                        transition={{ duration: reducedMotion ? 0 : 0.6 }}
                      />
                      <motion.path
                        d={linePath}
                        fill="none"
                        stroke="#2463eb"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        initial={{ pathLength: reducedMotion ? 1 : 0 }}
                        animate={{
                          pathLength: isInView || reducedMotion ? 1 : 0,
                        }}
                        transition={{ duration: reducedMotion ? 0 : 0.95 }}
                      />
                      <circle cx={last.x} cy={last.y} r="3.5" fill="#2463eb" />
                    </svg>
                  </div>

                  <div className="flex justify-between text-[7.5px] text-stone-400">
                    {screen.chart.labels.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </div>
                </div>

                {/* Right Production Checklist */}
                <div className="col-span-5 flex flex-col justify-between rounded-[18px] bg-white p-3 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold text-[#141517]">
                      {screen.rowsTitle}
                    </p>
                    <span className="text-[8px] font-semibold text-stone-400">
                      Bugün
                    </span>
                  </div>

                  <div className="mt-1.5 flex-1 space-y-2">
                    {screen.rows.map((row, idx) => {
                      const dotColors = [
                        "bg-[#f6d3c0] text-[#9c5439]",
                        "bg-[#d1fae5] text-emerald-800",
                        "bg-[#dbeafe] text-blue-800",
                      ];
                      return (
                        <div
                          key={row.title}
                          className="flex items-center gap-2 border-b border-stone-100 pb-1.5 last:border-0 last:pb-0"
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dotColors[idx % dotColors.length]}`}
                          >
                            <CheckCircle2 className="h-3 w-3" />
                          </span>
                          <div className="min-w-0 flex-1 leading-tight">
                            <p className="truncate text-[9px] font-semibold text-[#141517]">
                              {row.title}
                            </p>
                            <p className="truncate text-[7.5px] text-stone-400">
                              {row.meta}
                            </p>
                          </div>
                          <span className="shrink-0 text-[8.5px] font-bold text-[#141517]">
                            {row.value}
                          </span>
                        </div>
                      );
                    })}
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
