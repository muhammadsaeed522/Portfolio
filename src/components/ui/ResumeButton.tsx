"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { cn } from "@/utils/cn";

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

type ResumeButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  label?: string;
  showIcon?: boolean;
};

export function ResumeButton({
  variant = "secondary",
  className,
  label,
  showIcon = true,
}: ResumeButtonProps) {
  const { path, downloadFileName, label: defaultLabel } = siteConfig.resume;

  const styles = cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300",
    variant === "primary" &&
      "btn-shimmer bg-[var(--accent)] text-[var(--bg)] shadow-lg shadow-teal-500/25 hover:shadow-teal-400/40 hover:brightness-110",
    variant === "secondary" &&
      "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] hover:border-[var(--border-hover)] hover:text-[var(--accent)] hover:shadow-[var(--shadow-glow)]",
    variant === "ghost" &&
      "border border-transparent text-[var(--text-muted)] hover:border-[var(--border)] hover:bg-[var(--bg-card)] hover:text-[var(--accent)]",
    className,
  );

  return (
    <motion.a
      href={path}
      download={downloadFileName}
      className={styles}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      aria-label={`${label ?? defaultLabel} (PDF)`}
    >
      {showIcon && <DownloadIcon />}
      {label ?? defaultLabel}
    </motion.a>
  );
}
