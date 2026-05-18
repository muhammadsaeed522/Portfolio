"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getTypingDelay } from "@/lib/chatbot/engine";
import { checkChatStatus, fetchChatReply, type ChatTurn } from "@/lib/chatbot/client";
import { BotCharacter } from "./BotCharacter";
import { ChatLauncher } from "./ChatLauncher";
import { ChatMessage } from "./ChatMessage";
import { TypingIndicator } from "./TypingIndicator";

type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
};

const WELCOME: Message = {
  id: "welcome",
  role: "bot",
  text: "Hello! I'm Saeed's portfolio assistant. Ask about projects, skills, experience, education, location, or contact — I'll answer from his portfolio data.",
};

const QUICK_PROMPTS = [
  "Where are you located?",
  "Tell me about your major project",
  "Tell me about your skills",
  "How can I contact you?",
];

function toHistory(messages: Message[]): ChatTurn[] {
  return messages
    .filter((m) => m.id !== "welcome")
    .map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.text,
    }));
}

export function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [aiEnabled, setAiEnabled] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    checkChatStatus().then(({ aiEnabled: enabled }) => setAiEnabled(enabled));
  }, []);

  const scrollToBottom = useCallback((smooth = true) => {
    requestAnimationFrame(() => {
      bottomRef.current?.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "end",
      });
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing, scrollToBottom]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      inputRef.current?.focus();
      scrollToBottom(false);
    }, 320);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open, scrollToBottom]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || busyRef.current) return;

      busyRef.current = true;
      setTyping(true);
      setInput("");
      setError(null);

      const userMsg: Message = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: "user",
        text: trimmed,
      };

      let historyForApi: ReturnType<typeof toHistory> = [];
      setMessages((prev) => {
        const next = [...prev, userMsg];
        historyForApi = toHistory(next);
        return next;
      });

      try {
        const { reply, source } = await fetchChatReply(trimmed, historyForApi);
        await new Promise((r) => setTimeout(r, getTypingDelay(reply)));

        if (source === "ai") setAiEnabled(true);

        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            role: "bot",
            text: reply,
          },
        ]);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Something went wrong.";
        setError(msg);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-err-${Date.now()}`,
            role: "bot",
            text: "Sorry, I couldn't reach the assistant. Check your connection or add an API key in .env.local, then restart the dev server.",
          },
        ]);
      } finally {
        setTyping(false);
        busyRef.current = false;
      }
    },
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const statusLabel =
    aiEnabled === null
      ? "Connecting…"
      : aiEnabled
        ? "AI powered · portfolio data only"
        : "Offline mode · add API key in .env.local";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close chat"
            className="fixed inset-0 z-[65] cursor-default bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Portfolio assistant"
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="chat-panel fixed bottom-[5.5rem] left-4 right-4 z-[70] overflow-hidden rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-elevated)] shadow-[0_0_60px_rgba(45,212,191,0.12),0_24px_80px_rgba(0,0,0,0.5)] sm:bottom-24 sm:left-auto sm:right-6"
          >
            <header className="relative shrink-0 border-b border-[var(--border)] bg-gradient-to-r from-[var(--bg-card)] via-[var(--bg-muted)] to-[var(--bg-card)] px-4 py-3">
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(45,212,191,0.12),transparent_55%)]"
              />
              <div className="relative flex items-center gap-3">
                <BotCharacter size="sm" />
                <motion.div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[var(--text)]">Portfolio Assistant</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-[var(--accent)]">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        aiEnabled ? "animate-pulse bg-emerald-400" : "bg-amber-400"
                      }`}
                    />
                    {statusLabel}
                  </p>
                </motion.div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/80 text-[var(--text-muted)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            </header>

            <motion.div
              ref={listRef}
              className="chat-messages min-h-0 flex-1 px-3 py-3 sm:px-4 sm:py-4"
              onWheel={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-3">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} role={msg.role} text={msg.text} />
                ))}
                {typing && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-2"
                  >
                    <BotCharacter size="xs" animate={false} className="mt-1 shrink-0" />
                    <TypingIndicator />
                  </motion.div>
                )}
                <div ref={bottomRef} className="h-px shrink-0" aria-hidden />
              </div>
            </motion.div>

            {error && (
              <p className="shrink-0 border-t border-red-500/20 bg-red-950/30 px-3 py-2 text-center text-[11px] text-red-300">
                {error}
              </p>
            )}

            {messages.length <= 3 && !typing && (
              <div className="shrink-0 border-t border-[var(--border)]/80 bg-[var(--bg-muted)]/50 px-3 py-2">
                <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-subtle)]">
                  Quick questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-card)]/90 px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition-all hover:border-[var(--accent)]/60 hover:text-[var(--accent)] sm:px-3 sm:py-1.5 sm:text-xs"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-[var(--border)] bg-[var(--bg-card)]/95 p-3 backdrop-blur-md"
            >
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about the portfolio…"
                  disabled={typing}
                  className="input-dark min-h-[44px] min-w-0 flex-1 rounded-xl border-[var(--border)] bg-[var(--bg-muted)] px-3.5 py-2.5 text-sm"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={typing || !input.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-teal-600 text-lg font-bold text-[var(--bg)] shadow-lg shadow-teal-900/30 transition-all hover:brightness-110 disabled:opacity-40"
                  aria-label="Send"
                >
                  ↑
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <ChatLauncher open={open} onClick={() => setOpen((o) => !o)} />
    </>
  );
}
