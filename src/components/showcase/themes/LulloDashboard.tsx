"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bell,
  Calendar,
  HeartPulse,
  Package,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { CountUpNumber } from "@/components/showcase/CountUpNumber";
import { Toast } from "@/components/showcase/Toast";
import type { ShowcaseProject } from "@/lib/projects-showcase-config";

interface LulloDashboardProps {
  project: ShowcaseProject;
  screenIndex: number;
  isInView: boolean;
  showToast: boolean;
  reducedMotion: boolean;
}

/**
 * Lullo-inspired UI for FizyoVita (Fizyoterapi Kliniği):
 * Warm ivory canvas, soft sage-green rounded sidebar with crisp white floating active pill,
 * 4 pastel KPI cards (sage, peach, butter, sky), smooth peach-filled area chart,
 * multi-color radial bar ring ("Terapist / Seans Yoğunluğu"), and warm bottom live strip.
 */
export function LulloDashboard({
  project,
  screenIndex,
  isInView,
  showToast,
  reducedMotion,
}: LulloDashboardProps) {
  const peachGradId = useId();
  const screen = project.screens[screenIndex] ?? project.screens[0];

  const pastelCards = [
    { bg: "bg-[#dfe7d6]", text: "text-[#2f2a24]", stat: screen.stats[0] },
    { bg: "bg-[#f6d3c0]", text: "text-[#2f2a24]", stat: screen.stats[1] },
    { bg: "bg-[#f7e6b8]", text: "text-[#2f2a24]", stat: screen.stats[2] },
    {
      bg: "bg-[#dbe3f0]",
      text: "text-[#2f2a24]",
      stat: {
        label: screen.gauge.label,
        value: screen.gauge.target,
        suffix: screen.gauge.suffix,
        decimals: screen.gauge.decimals,
        hint: screen.gauge.statusText,
      },
    },
  ];

  const navItems = [
    { label: "Bugünkü Seanslar", icon: Activity, active: screenIndex === 0, badge: "14" },
    { label: "Seans Paketleri", icon: Package, active: screenIndex === 1 },
    { label: "Randevu Akışı", icon: Calendar, active: screenIndex === 2 },
    { label: "Danışan Dosyaları", icon: Users, active: false },
  ];

  // Build smooth SVG path for peach area chart
  const w = 290;
  const h = 100;
  const pts = screen.chart.points;
  const minV = Math.min(...pts) * 0.8;
  const maxV = Math.max(...pts) * 1.1;
  const span = Math.max(1, maxV - minV);
  const coords = pts.map((v, idx) => ({
    x: 8 + (idx / Math.max(1, pts.length - 1)) * (w - 16),
    y: h - 12 - ((v - minV) / span) * (h - 22),
  }));
  const linePath = coords.reduce((acc, p, i, arr) => {
    if (i === 0) return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    const prev = arr[i - 1];
    const cx = ((prev.x + p.x) / 2).toFixed(1);
    return `${acc} C ${cx} ${prev.y.toFixed(1)}, ${cx} ${p.y.toFixed(1)}, ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }, "");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${h} L ${coords[0].x.toFixed(1)} ${h} Z`;

  // Radial sunburst bar colors matching Lullo "When you listen" ring
  const radialBars = [
    { angle: 15, len: 22, color: "#6f8c68" },
    { angle: 40, len: 28, color: "#d9805c" },
    { angle: 65, len: 18, color: "#c4952a" },
    { angle: 90, len: 26, color: "#6683ad" },
    { angle: 120, len: 20, color: "#d9805c" },
    { angle: 155, len: 30, color: "#6f8c68" },
    { angle: 200, len: 24, color: "#c4952a" },
    { angle: 235, len: 32, color: "#d9805c" },
    { angle: 270, len: 26, color: "#6683ad" },
    { angle: 305, len: 22, color: "#6f8c68" },
    { angle: 335, len: 28, color: "#c4952a" },
  ];

  return (
    <div className="relative flex h-full w-full gap-2.5 overflow-hidden rounded-[22px] bg-[#eef1ec] p-2.5 text-[#2f2a24] select-none">
      {/* Left Sage-Green Sidebar */}
      <aside
        className="flex w-[144px] shrink-0 flex-col rounded-[18px] p-3"
        style={{
          background: "linear-gradient(180deg, #d6e2d2 0%, #c3d3bf 100%)",
        }}
      >
        <div className="flex items-center gap-2 px-1">
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#6f8c68] text-white">
            <HeartPulse className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[11px] font-bold text-[#2f2a24]">
              {project.brandTitle}
            </p>
            <p className="truncate text-[8px] text-[#56684f]">
              {project.brandSub}
            </p>
          </div>
        </div>

        <p className="mt-3 px-2 text-[7.5px] font-semibold tracking-wider text-[#62755c]">
          KLİNİK PANELİ
        </p>

        <ul className="mt-1 space-y-1 text-[9.5px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 transition-all duration-300 ${
                  item.active
                    ? "bg-white font-semibold text-[#2f2a24] shadow-[0_6px_16px_rgba(50,70,40,0.12)]"
                    : "font-medium text-[#3a4637]"
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Icon className="h-3 w-3 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full bg-[#d9805c] px-1.5 py-0.2 text-[8px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Soft Peach Promo / Reminder Card */}
        <div className="mt-auto rounded-2xl bg-[#f5dccb] p-2.5 text-center">
          <Sparkles className="mx-auto h-3.5 w-3.5 text-[#d9805c]" />
          <p className="mt-1 text-[9.5px] font-bold text-[#2f2a24]">
            Paket Hatırlatıcı
          </p>
          <p className="text-[7.5px] text-[#7a6556]">
            5 danışan son 2 seansta
          </p>
          <span className="mt-1.5 inline-block rounded-full bg-[#d9805c] px-2.5 py-0.5 text-[8px] font-semibold text-white">
            Listeyi Gör
          </span>
        </div>
      </aside>

      {/* Right Main White Card */}
      <div className="relative flex min-w-0 flex-1 flex-col rounded-[18px] bg-white p-3.5 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
        {/* Top Breadcrumb + Search */}
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[9px] text-[#8d8377]">
            {project.brandTitle} &rsaquo;{" "}
            <strong className="text-[#2f2a24]">{screen.tabLabel}</strong>
          </p>
          <div className="flex items-center gap-1.5">
            <div className="flex h-7 w-[150px] items-center gap-1.5 rounded-xl border border-[#efe9df] bg-[#faf8f4] px-2.5 text-[8.5px] text-[#8d8377]">
              <Search className="h-3 w-3 shrink-0" />
              <span className="truncate">Danışan veya seans ara...</span>
            </div>
            <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-[#efe9df] bg-[#faf8f4] text-[#5c5348]">
              <Bell className="h-3 w-3" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f7e6b8] text-[8.5px] font-bold text-[#7a5d17]">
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

        {/* Header */}
        <div className="mt-2 flex items-end justify-between">
          <div>
            <h4 className="text-[19px] font-semibold tracking-[-0.03em] text-[#2f2a24] leading-none">
              {screen.pageTitle}
            </h4>
            <p className="mt-1 text-[9px] text-[#8d8377]">
              {screen.pageSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[8.5px]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#dfe7d6] px-2.5 py-1 font-semibold text-[#3d5637]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              {screen.statusBadge}
            </span>
          </div>
        </div>

        {/* Dynamic Screen Content */}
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
              {/* 4 Pastel KPI Tiles */}
              <div className="grid grid-cols-4 gap-2">
                {pastelCards.map((c) => (
                  <div
                    key={c.stat.label}
                    className={`flex flex-col justify-between rounded-[14px] ${c.bg} px-2.5 py-2`}
                  >
                    <span className="truncate text-[8.5px] font-medium text-[#5f564b]">
                      {c.stat.label}
                    </span>
                    <p className={`mt-1 truncate text-[14px] font-bold tracking-tight ${c.text}`}>
                      <CountUpNumber
                        value={c.stat.value}
                        prefix={"prefix" in c.stat ? c.stat.prefix : ""}
                        suffix={c.stat.suffix}
                        decimals={c.stat.decimals}
                        active={isInView}
                        reducedMotion={reducedMotion}
                      />
                    </p>
                    <span className="truncate text-[7.5px] text-[#5f564b]/80">
                      {c.stat.hint}
                    </span>
                  </div>
                ))}
              </div>

              {/* Middle Split: Peach Area Chart (left) + Sunburst Radial Ring (right) */}
              <div className="grid flex-1 grid-cols-12 gap-2.5">
                <div className="col-span-7 flex flex-col justify-between rounded-[16px] border border-[#efe9df] bg-white p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-[#2f2a24]">
                        {screen.chart.title}
                      </p>
                      <p className="text-[8px] text-[#8d8377]">
                        {screen.chart.subtitle}
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#faf8f4] px-2 py-0.5 text-[8.5px] font-bold text-[#d9805c]">
                      {screen.chart.badgeText}
                    </span>
                  </div>

                  <svg
                    viewBox={`0 0 ${w} ${h}`}
                    className="mt-1 h-[96px] w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id={peachGradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(217,128,92,0.34)" />
                        <stop offset="100%" stopColor="rgba(217,128,92,0.03)" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d={areaPath}
                      fill={`url(#${peachGradId})`}
                      initial={{ opacity: reducedMotion ? 1 : 0 }}
                      animate={{ opacity: isInView || reducedMotion ? 1 : 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.6 }}
                    />
                    <motion.path
                      d={linePath}
                      fill="none"
                      stroke="#9c5439"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: reducedMotion ? 1 : 0 }}
                      animate={{
                        pathLength: isInView || reducedMotion ? 1 : 0,
                      }}
                      transition={{ duration: reducedMotion ? 0 : 0.95 }}
                    />
                  </svg>

                  <div className="flex justify-between text-[7.5px] text-[#8d8377]">
                    {screen.chart.labels.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </div>
                </div>

                {/* Right Sunburst Radial Ring */}
                <div className="col-span-5 flex flex-col items-center justify-between rounded-[16px] border border-[#efe9df] bg-white p-3">
                  <div className="flex w-full items-center justify-between">
                    <p className="text-[10px] font-bold text-[#2f2a24]">
                      Seans Dağılımı
                    </p>
                    <span className="text-[8px] font-semibold text-[#6f8c68]">
                      Aktif
                    </span>
                  </div>

                  <div className="relative flex h-[106px] w-[106px] items-center justify-center">
                    <svg viewBox="0 0 120 120" className="h-full w-full">
                      {radialBars.map((bar, i) => {
                        const rad = (bar.angle * Math.PI) / 180;
                        const r0 = 26;
                        const r1 = r0 + bar.len * 0.72;
                        const x1 = 60 + r0 * Math.cos(rad);
                        const y1 = 60 + r0 * Math.sin(rad);
                        const x2 = 60 + r1 * Math.cos(rad);
                        const y2 = 60 + r1 * Math.sin(rad);
                        return (
                          <motion.line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke={bar.color}
                            strokeWidth="4.2"
                            strokeLinecap="round"
                            initial={{ opacity: reducedMotion ? 1 : 0 }}
                            animate={{
                              opacity: isInView || reducedMotion ? 1 : 0,
                            }}
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : { duration: 0.4, delay: i * 0.04 }
                            }
                          />
                        );
                      })}
                      <circle
                        cx="60"
                        cy="60"
                        r="21"
                        fill="#faf8f4"
                        stroke="#efe9df"
                      />
                    </svg>
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-[12px] font-bold text-[#2f2a24]">
                        14:00
                      </span>
                      <span className="text-[7px] text-[#8d8377]">
                        Yoğun Saat
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Live Ticker Strip */}
              <div className="flex items-center justify-between gap-2 rounded-[14px] border border-[#efe9df] bg-[#faf8f4] px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#f6d3c0] text-[#9c5439]">
                    <Calendar className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[9.5px] font-bold text-[#2f2a24]">
                      {screen.rows[0].title}
                    </p>
                    <p className="truncate text-[8px] text-[#8d8377]">
                      {screen.rows[0].meta}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2f2a24] px-2.5 py-1 text-[8.5px] font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {screen.rows[0].value}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
