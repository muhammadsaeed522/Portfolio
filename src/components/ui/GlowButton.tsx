"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type GlowButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
};

export function GlowButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
}: GlowButtonProps) {
  const base = cn(
    "relative inline-flex items-center justify-center px-8 py-3.5",
    "rounded-full text-sm font-semibold tracking-wide uppercase",
    "transition-all duration-300 overflow-hidden",
    variant === "primary"
      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_30px_rgba(59,130,246,0.4)]"
      : "border border-white/20 bg-white/5 text-white backdrop-blur-md hover:bg-white/10",
    className
  );

  const content = (
    <>
      <motion.span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-white/20 to-purple-400/0"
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
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className={base}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={base}
    >
      {content}
    </motion.button>
  );
}
