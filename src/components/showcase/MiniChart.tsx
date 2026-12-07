"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import type { ChartConfig } from "@/lib/projects-showcase-config";

interface MiniChartProps {
  chart: ChartConfig;
  active: boolean;
  reducedMotion: boolean;
}

/**
 * Monochrome frosted area/line chart whose line draws from left to right
 * on entrance or screen change (using compositor-friendly pathLength).
 */
export function MiniChart({ chart, active, reducedMotion }: MiniChartProps) {
  const areaGradId = useId();
  const width = 250;
  const height = 82;
  const padX = 6;
  const padY = 10;

  const minVal = Math.min(...chart.points) * 0.85;
  const maxVal = Math.max(...chart.points) * 1.08;
  const span = Math.max(1, maxVal - minVal);

  const coords = chart.points.map((pt, idx) => {
    const x =
      padX + (idx / Math.max(1, chart.points.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((pt - minVal) / span) * (height - padY * 2);
    return { x, y };
  });

  // Smooth cubic bezier path through points
  const linePath = coords.reduce((acc, p, i, arr) => {
    if (i === 0) return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    const prev = arr[i - 1];
    const cx = ((prev.x + p.x) / 2).toFixed(1);
    return `${acc} C ${cx} ${prev.y.toFixed(1)}, ${cx} ${p.y.toFixed(1)}, ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }, "");

  const last = coords[coords.length - 1];
  const first = coords[0];
  const areaPath = `${linePath} L ${last.x.toFixed(1)} ${height} L ${first.x.toFixed(1)} ${height} Z`;

  return (
    <div className="flex flex-col justify-between rounded-[20px] border border-white/12 bg-white/[0.045] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-[#f4f4f2]">
            {chart.title}
          </p>
          <p className="truncate text-[9px] text-stone-400">{chart.subtitle}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/12 px-2 py-0.5 text-[9px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {chart.badgeText}
        </span>
      </div>

      <div className="mt-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-[78px] w-full overflow-visible"
        >
          <defs>
            <linearGradient id={areaGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.24)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal guide lines */}
          {[0.25, 0.55, 0.85].map((pct) => (
            <line
              key={pct}
              x1={padX}
              x2={width - padX}
              y1={height * pct}
              y2={height * pct}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 3"
            />
          ))}

          {/* Area Fill */}
          <motion.path
            d={areaPath}
            fill={`url(#${areaGradId})`}
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: active || reducedMotion ? 1 : 0 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.7, delay: 0.2 }
            }
          />

          {/* Line Stroke drawn left-to-right */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: active || reducedMotion ? 1 : 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
            }
          />

          {/* End point dot */}
          <motion.circle
            cx={last.x}
            cy={last.y}
            r="3.5"
            fill="#ffffff"
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.5 }}
            animate={{
              opacity: active || reducedMotion ? 1 : 0,
              scale: active || reducedMotion ? 1 : 0.5,
            }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.3, delay: 0.85 }
            }
          />
        </svg>

        <div className="mt-1 flex justify-between px-0.5 text-[8.5px] text-stone-400">
          {chart.labels.map((lbl) => (
            <span key={lbl}>{lbl}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
