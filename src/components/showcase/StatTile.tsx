"use client";

import { CountUpNumber } from "@/components/showcase/CountUpNumber";
import type { StatTileConfig } from "@/lib/projects-showcase-config";

interface StatTileProps {
  stat: StatTileConfig;
  active: boolean;
  reducedMotion: boolean;
}

export function StatTile({ stat, active, reducedMotion }: StatTileProps) {
  return (
    <div className="flex flex-col justify-between rounded-[16px] border border-white/10 bg-white/[0.04] px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
      <span className="truncate text-[9.5px] font-medium text-stone-400">
        {stat.label}
      </span>
      <p className="mt-1.5 truncate text-[14px] font-medium tracking-[-0.02em] text-[#f4f4f2]">
        <CountUpNumber
          value={stat.value}
          prefix={stat.prefix}
          suffix={stat.suffix}
          decimals={stat.decimals}
          active={active}
          reducedMotion={reducedMotion}
        />
      </p>
      <span className="mt-0.5 truncate text-[8.5px] text-stone-500">
        {stat.hint}
      </span>
    </div>
  );
}
