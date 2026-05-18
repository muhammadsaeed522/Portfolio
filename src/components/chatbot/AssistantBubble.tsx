"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ASSISTANT_BUBBLE_MESSAGES,
  nextBubbleInterval,
} from "./assistantBubbleMessages";
import { cn } from "@/utils/cn";

type AssistantBubbleProps = {
  open: boolean;
  hovered: boolean;
  className?: string;
};

export function AssistantBubble({ open, hovered, className }: AssistantBubbleProps) {
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const enter = setTimeout(() => setMounted(true), 500);
    return () => clearTimeout(enter);
  }, []);

  useEffect(() => {
    if (!mounted || open || hovered) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      setIndex((i) => (i + 1) % ASSISTANT_BUBBLE_MESSAGES.length);
      timerRef.current = setTimeout(tick, nextBubbleInterval());
    };

    timerRef.current = setTimeout(tick, nextBubbleInterval());

    return () => {
      cancelled = true;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [mounted, open, hovered]);

  const visible = mounted && !open;
  const message = ASSISTANT_BUBBLE_MESSAGES[index];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Assistant: ${message}`}
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, scale: hovered ? 1.04 : 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.94 }}
          transition={{
            opacity: { duration: 0.35 },
            scale: { type: "spring", stiffness: 400, damping: 28 },
          }}
          className={cn(
            "chat-assistant-bubble pointer-events-none relative max-w-[min(220px,calc(100vw-5.5rem))] select-none sm:max-w-[240px]",
            hovered && "chat-assistant-bubble--hover",
            className
          )}
        >
          <motion.span
            aria-hidden
            className="chat-assistant-bubble-glow"
            animate={{
              opacity: hovered ? [0.5, 0.85, 0.5] : [0.35, 0.55, 0.35],
            }}
            transition={{ duration: hovered ? 1.5 : 3, repeat: Infinity }}
          />

          <motion.div
            animate={hovered ? { y: -2 } : { y: [0, -5, 0] }}
            transition={
              hovered
                ? { duration: 0.25 }
                : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3"
          >
            <span
              aria-hidden
              className="flex h-5 shrink-0 items-center justify-center rounded-md bg-[var(--accent)]/20 px-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]"
            >
              AI
            </span>

            <div
              className="grid min-h-[1.25rem] min-w-[7.5rem] flex-1 overflow-hidden sm:min-w-[8.5rem]"
              style={{ gridTemplateAreas: '"text"' }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={message}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="truncate text-xs font-semibold leading-snug text-[var(--text)] [grid-area:text] sm:text-[13px]"
                >
                  {message}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          <span aria-hidden className="chat-assistant-bubble-arrow" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
