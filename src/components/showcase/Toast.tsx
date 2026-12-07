"use client";

import { AnimatePresence, motion } from "framer-motion";

interface ToastProps {
  visible: boolean;
  title: string;
  detail: string;
  reducedMotion: boolean;
  variant?: "dark" | "light";
}

export function Toast({
  visible,
  title,
  detail,
  reducedMotion,
  variant = "dark",
}: ToastProps) {
  const isLight = variant === "light";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={
            reducedMotion
              ? { opacity: 1, x: 0 }
              : { opacity: 0, x: 24, y: -6 }
          }
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, x: 20 }
          }
          transition={{
            duration: reducedMotion ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`pointer-events-none absolute right-3.5 top-13 z-30 flex items-center gap-2.5 rounded-2xl px-3 py-2 backdrop-blur-md ${
            isLight
              ? "border border-stone-200/90 bg-white/95 text-stone-900 shadow-[0_14px_34px_rgba(24,25,27,0.14)]"
              : "border border-white/18 bg-[#252729]/92 text-[#f4f4f2] shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]"
          }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              isLight
                ? "bg-emerald-50 border border-emerald-200"
                : "border border-emerald-400/30 bg-emerald-500/15"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isLight ? "bg-emerald-600" : "bg-emerald-400"
              }`}
            />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[10.5px] font-semibold">{title}</p>
            <p
              className={`truncate text-[9px] ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {detail}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
