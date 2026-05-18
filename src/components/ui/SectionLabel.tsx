"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <motion.p
      initial={{ opacity: 0, letterSpacing: "0.4em" }}
      whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        "mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]",
        className
      )}
    >
      {children}
    </motion.p>
  );
}
