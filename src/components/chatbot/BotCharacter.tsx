"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { cn } from "@/utils/cn";

type BotCharacterProps = {
  size?: "xs" | "sm" | "md" | "launcher";
  className?: string;
  animate?: boolean;
  showGlow?: boolean;
};

const sizeMap = {
  xs: { box: "h-8 w-8", px: 32 },
  sm: { box: "h-10 w-10", px: 40 },
  md: { box: "h-12 w-12", px: 48 },
  launcher: { box: "h-[4.25rem] w-[4.25rem] sm:h-[4.75rem] sm:w-[4.75rem]", px: 76 },
} as const;

/** Face-only crop from full-body portrait (zoom + anchor on face) */
const FACE_SCALE = siteConfig.chatbotAvatar.scale;
const FACE_ORIGIN = siteConfig.chatbotAvatar.transformOrigin;

export function BotCharacter({
  size = "md",
  className,
  animate = true,
  showGlow = true,
}: BotCharacterProps) {
  const s = sizeMap[size];

  return (
    <motion.div
      className={cn(
        "relative aspect-square shrink-0 overflow-hidden rounded-full",
        "border border-[var(--border-hover)] bg-[var(--bg-muted)]",
        s.box,
        showGlow && "shadow-[0_0_24px_rgba(45,212,191,0.35)]",
        className
      )}
      animate={
        animate
          ? {
              y: [0, -5, 0],
              scale: [1, 1.03, 1],
            }
          : undefined
      }
      transition={
        animate
          ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
    >
      <Image
        src={siteConfig.chatbotAvatar.image}
        alt="Portfolio assistant"
        fill
        sizes={`${s.px}px`}
        priority={size === "launcher"}
        className="object-cover object-center"
        style={{
          transform: `scale(${FACE_SCALE})`,
          transformOrigin: FACE_ORIGIN,
        }}
        draggable={false}
      />

      {/* Cinematic rim + glass highlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/10 via-transparent to-[var(--bg)]/20"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
      />

      {showGlow && animate && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-1 rounded-full border border-[var(--accent)]/40"
          animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.div>
  );
}
