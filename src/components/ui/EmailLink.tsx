"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { cn } from "@/utils/cn";

type EmailLinkProps = {
  className?: string;
  showOpenInApp?: boolean;
};

export function EmailLink({ className, showOpenInApp = true }: EmailLinkProps) {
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

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Portfolio inquiry")}`;

  return (
    <motion.div className={cn("flex flex-col gap-2", className)}>
      <button
        type="button"
        onClick={copyEmail}
        className="group inline-flex w-fit items-center gap-2 text-left font-medium transition-colors hover:text-[var(--accent)]"
        title="Click to copy email address"
      >
        <span className={copied ? "text-[var(--accent)]" : undefined}>{siteConfig.email}</span>
        <span className="rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)]">
          {copied ? "Copied" : "Copy"}
        </span>
      </button>
      {showOpenInApp && (
        <a
          href={mailtoHref}
          className="w-fit text-xs text-teal-200/80 underline-offset-2 hover:text-white hover:underline"
        >
          Open in email app (for visitors)
        </a>
      )}
    </motion.div>
  );
}
