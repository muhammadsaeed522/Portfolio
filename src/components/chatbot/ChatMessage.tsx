"use client";

import { motion } from "framer-motion";
import { BotCharacter } from "./BotCharacter";
import { cn } from "@/utils/cn";

type ChatMessageProps = {
  role: "user" | "bot";
  text: string;
};

export function ChatMessage({ role, text }: ChatMessageProps) {
  if (role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="flex justify-end"
      >
        <motion.div
          className={cn(
            "max-w-[min(100%,18rem)] rounded-2xl rounded-br-md",
            "bg-gradient-to-br from-[var(--accent)] to-teal-600",
            "px-3.5 py-2.5 text-sm leading-relaxed text-[var(--bg)]",
            "shadow-md shadow-teal-900/25",
            "break-words [overflow-wrap:anywhere]"
          )}
        >
          {text}
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-w-0 max-w-full gap-2"
    >
      <BotCharacter size="xs" animate={false} className="mt-0.5 shrink-0" />
      <div
        className={cn(
          "min-w-0 max-w-[min(100%,17.5rem)] rounded-2xl rounded-bl-md",
          "border border-[var(--border)] bg-[var(--bg-card)]",
          "px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-muted)]",
          "shadow-sm break-words [overflow-wrap:anywhere]"
        )}
      >
        {text}
      </div>
    </motion.div>
  );
}
