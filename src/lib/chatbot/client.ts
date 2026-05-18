import { getBotReply } from "./engine";

export type ChatTurn = { role: "user" | "assistant"; content: string };

export type ChatApiResponse = {
  reply: string;
  source?: "ai" | "local";
  intent?: string;
  warning?: string;
};

export async function fetchChatReply(
  message: string,
  history: ChatTurn[] = []
): Promise<ChatApiResponse> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        (err as { error?: string }).error ?? `Chat API error (${res.status})`
      );
    }

    return (await res.json()) as ChatApiResponse;
  } catch {
    return {
      reply: getBotReply(message),
      source: "local",
      warning: "Using offline answers — add an API key for smarter replies.",
    };
  }
}

export async function checkChatStatus(): Promise<{ aiEnabled: boolean }> {
  try {
    const res = await fetch("/api/chat", { method: "GET" });
    if (!res.ok) return { aiEnabled: false };
    return (await res.json()) as { aiEnabled: boolean };
  } catch {
    return { aiEnabled: false };
  }
}
