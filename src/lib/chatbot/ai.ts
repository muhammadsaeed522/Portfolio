import { CHATBOT_SYSTEM_PROMPT, buildPortfolioContext } from "./context";
import { knowledge } from "./knowledge";
import { getBotReply } from "./engine";
import { OFF_TOPIC } from "./responses";
import { tokenize } from "./normalize";

export type ChatTurn = { role: "user" | "assistant"; content: string };

const FALLBACK_EXACT = OFF_TOPIC;

const GENERIC_PATTERNS = [
  /\bas an ai\b/i,
  /\blanguage model\b/i,
  /\bi don't have (access|information)\b/i,
  /\bi cannot browse\b/i,
  /\bin general[, ]/i,
  /\btypically[, ] developers\b/i,
  /\bhere are some (tips|steps|ways)\b/i,
  /\bfeel free to ask me anything\b/i,
  /\bhow can i assist you today\b/i,
];

const PORTFOLIO_MARKERS = [
  "Muhammad",
  "Saeed",
  "portfolio",
  "Lahore",
  "Pakistan",
  "Electrical",
  "POS Billing",
  "EduTrack",
  "saeedjahangir",
  "github.com/muhammadsaeed522",
];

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

export function isPortfolioRelatedMessage(message: string): boolean {
  const tokens = tokenize(message);
  if (tokens.length === 0) return false;
  const related = tokens.filter((t) => knowledge.vocabulary.has(t));
  return related.length >= 1;
}

function isGroundedReply(text: string): boolean {
  if (!text || text === FALLBACK_EXACT) return true;
  if (GENERIC_PATTERNS.some((p) => p.test(text))) return false;
  if (text.length > 900) return false;
  return PORTFOLIO_MARKERS.some((m) => text.includes(m));
}

async function callOpenAI(
  messages: ChatTurn[],
  system: string,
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
      temperature: 0,
      max_tokens: 500,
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
  system: string,
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!;
  const model = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: system }],
      },
      generationConfig: {
        temperature: 0,
        maxOutputTokens: 500,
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
  contextHint?: string,
): Promise<string> {
  const provider = getProvider();
  if (!provider) {
    throw new Error("NO_AI_PROVIDER");
  }

  let system = `${CHATBOT_SYSTEM_PROMPT}${buildPortfolioContext()}

REMINDER: If the answer is not in PORTFOLIO DATA, reply with exactly: "${FALLBACK_EXACT}"
Do not give general career advice, tutorials, or information about technologies unless listed in the data.`;

  if (contextHint) {
    system += `\n\n[Use these facts as your answer — rephrase briefly, do not add new facts]\n${contextHint}`;
  }

  const recent = history.slice(-6);
  const messages: ChatTurn[] = [
    ...recent,
    { role: "user", content: userMessage },
  ];

  const raw =
    provider === "openai"
      ? await callOpenAI(messages, system)
      : await callGemini(messages, system);

  if (!raw) return FALLBACK_EXACT;

  if (isGroundedReply(raw)) return raw;

  const local = getBotReply(userMessage);
  if (local !== OFF_TOPIC) return local;

  return FALLBACK_EXACT;
}
