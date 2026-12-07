"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { CountUpNumber } from "@/components/showcase/CountUpNumber";
import type { GaugeConfig } from "@/lib/projects-showcase-config";

interface RadialGaugeProps {
  gauge: GaugeConfig;
  active: boolean;
  reducedMotion: boolean;
}

/**
 * Ombria-inspired circular dial gauge:
 * 270-degree open bottom arc, silver-white progress fill from 0 to target,
 * luminous tip indicator dot, large centered value, and subtle green status pill.
 */
export function RadialGauge({
  gauge,
  active,
  reducedMotion,
}: RadialGaugeProps) {
  const gradId = useId();
  const ratio = Math.max(0, Math.min(1, gauge.target / gauge.max));

  // Circle geometry: radius 58 in 150x150 viewBox
  const size = 152;
  const cx = size / 2;
  const cy = size / 2;
  const r = 56;
  const circumference = 2 * Math.PI * r;
  // 260-degree sweep (leaves clean opening at bottom like Ombria thermostat)
  const sweepRatio = 260 / 360;
  const arcLength = circumference * sweepRatio;
  const targetFilled = arcLength * ratio;

  // Knob coordinates at the end of the progress arc
  // Start angle: 140deg (bottom-left), sweep: 260deg clockwise
  const startAngleDeg = 140;
  const currentAngleDeg = startAngleDeg + 260 * (active || reducedMotion ? ratio : 0);
  const currentAngleRad = (currentAngleDeg * Math.PI) / 180;
  const knobX = cx + r * Math.cos(currentAngleRad);
  const knobY = cy + r * Math.sin(currentAngleRad);

  return (
    <div className="relative flex flex-col items-center justify-between rounded-[20px] border border-white/12 bg-white/[0.045] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-12px_24px_rgba(0,0,0,0.2)]">
      {/* Header Row */}
      <div className="flex w-full items-center justify-between gap-2">
        <span className="truncate text-[10px] font-medium text-stone-300">
          {gauge.label}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/12 px-2 py-0.5 text-[9px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {gauge.statusText}
        </span>
      </div>

      {/* Circular Dial */}
      <div className="relative my-1 flex items-center justify-center">
        <svg
          width={size}
          height={size - 16}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
              <stop offset="100%" stopColor="rgba(255,255,255,1)" />
            </linearGradient>
          </defs>

          {/* Background Track Arc */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${circumference}`}
            transform={`rotate(140 ${cx} ${cy})`}
          />

          {/* Animated Progress Arc */}
          <motion.circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="8"
            strokeLinecap="round"
            initial={
              reducedMotion
                ? { strokeDasharray: `${targetFilled} ${circumference}` }
                : { strokeDasharray: `0 ${circumference}` }
            }
            animate={{
              strokeDasharray:
                active || reducedMotion
                  ? `${targetFilled} ${circumference}`
                  : `0 ${circumference}`,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
            }
            transform={`rotate(140 ${cx} ${cy})`}
            style={{
              filter: "drop-shadow(0 0 8px rgba(255,255,255,0.28))",
            }}
          />

          {/* Ombria Dial Indicator Knob */}
          <motion.circle
            cx={knobX}
            cy={knobY}
            r="5.5"
            fill="#ffffff"
            stroke="#2a2c2e"
            strokeWidth="2.5"
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.6 }}
            animate={{
              opacity: active || reducedMotion ? 1 : 0,
              scale: active || reducedMotion ? 1 : 0.6,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.4 }
            }
          />
        </svg>

        {/* Centered Large Value */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-1 text-center">
          <span className="text-[9px] font-medium uppercase tracking-wider text-stone-400">
            Durum
          </span>
          <span className="mt-0.5 text-[28px] font-medium tracking-[-0.04em] text-[#f4f4f2] leading-none">
            <CountUpNumber
              value={gauge.target}
              prefix={gauge.prefix}
              suffix={gauge.suffix}
              decimals={gauge.decimals}
              active={active}
              reducedMotion={reducedMotion}
            />
          </span>
          <span className="mt-1.5 text-[9.5px] font-normal text-stone-400">
            {gauge.sublabel}
          </span>
        </div>
      </div>

      {/* Bottom Ombria-style mini mode pill */}
      <div className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/20 px-2.5 py-1.5 text-[9.5px] text-stone-300">
        <span className="text-stone-400">Otomasyon</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Aktif
        </span>
      </div>
    </div>
  );
}
