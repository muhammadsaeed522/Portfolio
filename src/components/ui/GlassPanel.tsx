"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type GlassPanelProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export function GlassPanel({ children, className, hover = true }: GlassPanelProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10",
        "bg-slate-900/40 backdrop-blur-xl",
        "shadow-[0_0_40px_rgba(59,130,246,0.08)]",
        className
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"
      />
      {children}
    </motion.div>
  );
}
