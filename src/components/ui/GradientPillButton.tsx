"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type GradientPillButtonProps = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function GradientPillButton({
  children,
  href,
  className,
  onClick,
  type = "button",
}: GradientPillButtonProps) {
  const classes = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-3.5",
    "text-sm font-semibold uppercase tracking-[0.2em] text-white",
    "shadow-[0_0_40px_rgba(168,85,247,0.45)] transition-shadow duration-300",
    "hover:shadow-[0_0_60px_rgba(236,72,153,0.55)]",
    className
  );

  const inner = (
    <>
      <span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(135deg,#4c1d95_0%,#9333ea_45%,#ec4899_100%)]"
      />
      <motion.span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(135deg,transparent,rgba(255,255,255,0.25),transparent)]"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />
      <span className="relative z-10">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} className={classes} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} onClick={onClick}>
      {inner}
    </motion.button>
  );
}
