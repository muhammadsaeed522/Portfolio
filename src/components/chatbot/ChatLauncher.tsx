"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BotCharacter } from "./BotCharacter";
import { AssistantBubble } from "./AssistantBubble";
import { cn } from "@/utils/cn";

type ChatLauncherProps = {
  open: boolean;
  onClick: () => void;
};

export function ChatLauncher({ open, onClick }: ChatLauncherProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={cn(
        "fixed bottom-5 right-4 z-[70] flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6",
        open && "pointer-events-none"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <AssistantBubble open={open} hovered={hovered} />

      <motion.button
        type="button"
        onClick={onClick}
        aria-label={open ? "Close assistant" : "Open AI portfolio assistant"}
        aria-expanded={open}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        className={cn(
          "group relative shrink-0 transition-opacity duration-300",
          open && "opacity-0"
        )}
      >
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[var(--accent)]/25 blur-xl"
          animate={{
            opacity: hovered ? [0.5, 0.8, 0.5] : [0.35, 0.65, 0.35],
            scale: hovered ? [1, 1.12, 1] : [0.95, 1.08, 0.95],
          }}
          transition={{ duration: hovered ? 1.8 : 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <span
          aria-hidden
          className="absolute -inset-1.5 rounded-full border border-white/10 bg-[var(--bg-card)]/40 backdrop-blur-md transition-shadow duration-300 group-hover:border-[var(--accent)]/30 group-hover:shadow-[0_0_28px_rgba(45,212,191,0.25)]"
        />

        <span className="relative flex items-center justify-center rounded-full p-1">
          <BotCharacter size="launcher" showGlow={false} className="!border-0 !shadow-none" />
        </span>

        <motion.span
          aria-hidden
          className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] bg-emerald-400 shadow-[0_0_8px_#34d399]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.button>
    </div>
  );
}
