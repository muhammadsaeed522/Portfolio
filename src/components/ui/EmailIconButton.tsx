"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { cn } from "@/utils/cn";

type EmailIconButtonProps = {
  className?: string;
  index?: number;
};

export function EmailIconButton({ className, index = 0 }: EmailIconButtonProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this email address:", siteConfig.email);
    }
  }, []);

  return (
    <motion.button
      type="button"
      onClick={copyEmail}
      aria-label={copied ? "Email copied" : `Copy email ${siteConfig.email}`}
      title={copied ? "Copied!" : `Copy ${siteConfig.email}`}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4, scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)]",
        "bg-[var(--bg-card)]/80 text-[var(--text-muted)] backdrop-blur-md",
        "transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]",
        "shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_24px_rgba(45,212,191,0.2)]",
        copied && "border-[var(--accent)]/50 text-[var(--accent)]",
        className
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    </motion.button>
  );
}
