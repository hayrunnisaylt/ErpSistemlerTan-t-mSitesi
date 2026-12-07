"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  active: boolean;
  reducedMotion: boolean;
  durationMs?: number;
}

function formatNumber(val: number, decimals: number): string {
  return new Intl.NumberFormat("tr-TR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(val);
}

export function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  active,
  reducedMotion,
  durationMs = 850,
}: CountUpNumberProps) {
  const [display, setDisplay] = useState<number>(value);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion || !active) {
      return;
    }

    const from = 0;
    const to = value;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out for crisp 60fps deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (to - from) * eased);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(to);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [value, active, reducedMotion, durationMs]);

  const renderedValue = reducedMotion ? value : active ? display : 0;

  return (
    <span className="tabular-nums">
      {prefix}
      {formatNumber(renderedValue, decimals)}
      {suffix}
    </span>
  );
}
