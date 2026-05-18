"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  type = "button",
  onClick,
  disabled = false,
}: ButtonProps) {
  const styles = cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300",
    variant === "primary" &&
      "btn-shimmer bg-[var(--accent)] text-[var(--bg)] shadow-lg shadow-teal-500/25 hover:shadow-teal-400/40 hover:brightness-110",
    variant === "secondary" &&
      "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] hover:border-[var(--border-hover)] hover:text-[var(--accent)] hover:shadow-[var(--shadow-glow)]",
    variant === "ghost" && "text-[var(--text-muted)] hover:text-[var(--accent)]",
    disabled && "pointer-events-none opacity-50",
    className
  );

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -4, scale: 1.03 },
        whileTap: { scale: 0.96 },
      };

  if (href) {
    return (
      <motion.a href={href} className={styles} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={styles}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
