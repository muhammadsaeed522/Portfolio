import { CHATBOT_SYSTEM_PROMPT, buildPortfolioContext } from "./context";

export type ChatTurn = { role: "user" | "assistant"; content: string };

const FALLBACK_EXACT =
  "I can only answer questions related to this portfolio.";

function getProvider(): "openai" | "gemini" | null {
  const forced = process.env.CHATBOT_PROVIDER?.toLowerCase();
  if (forced === "openai" && process.env.OPENAI_API_KEY) return "openai";
  if (forced === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.GEMINI_API_KEY) return "gemini";
  return null;
}

export function hasAiProvider(): boolean {
  return getProvider() !== null;
}

async function callOpenAI(
  messages: ChatTurn[],
  system: string
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY!;
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 600,
      messages: [
        { role: "system", content: system },
        ...messages.map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
        })),
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("OpenAI returned empty response");
  return text;
}

async function callGemini(
  messages: ChatTurn[],
  system: string
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!;
  const model = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";

  const contents = [
    {
      role: "user",
      parts: [{ text: `${system}\n\n---\n\nConversation follows.` }],
    },
    {
      role: "model",
      parts: [
        {
          text: "Understood. I will only answer using the portfolio data provided.",
        },
      ],
    },
    ...messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
  ];

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 600,
      },
      contents,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini error ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error("Gemini returned empty response");
  return text;
}

export async function generateAiReply(
  userMessage: string,
  history: ChatTurn[] = [],
  contextHint?: string
): Promise<string> {
  const provider = getProvider();
  if (!provider) {
    throw new Error("NO_AI_PROVIDER");
  }

  let system = CHATBOT_SYSTEM_PROMPT + buildPortfolioContext();
  if (contextHint) {
    system += `\n\n[Factual hint from portfolio matcher — use these facts, you may rephrase naturally]\n${contextHint}`;
  }

  const recent = history.slice(-8);
  const messages: ChatTurn[] = [
    ...recent,
    { role: "user", content: userMessage },
  ];

  const reply =
    provider === "openai"
      ? await callOpenAI(messages, system)
      : await callGemini(messages, system);

  if (!reply) return FALLBACK_EXACT;
  return reply;
}
