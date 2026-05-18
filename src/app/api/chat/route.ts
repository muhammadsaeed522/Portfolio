import { NextResponse } from "next/server";
import { generateAiReply, hasAiProvider, type ChatTurn } from "@/lib/chatbot/ai";
import { getBotReply } from "@/lib/chatbot/engine";
import { matchQuery } from "@/lib/chatbot/matcher";
import { knowledge } from "@/lib/chatbot/knowledge";
import { formatSkillsReply, respond } from "@/lib/chatbot/responses";
import type { IntentId } from "@/lib/chatbot/intents";

export const runtime = "nodejs";

/** Structured topics — return exact portfolio data, skip AI rewording */
const EXACT_REPLY_INTENTS: IntentId[] = [
  "skills",
  "location",
  "contact",
  "experience",
  "education",
  "major_project",
];

type ChatRequest = {
  message?: string;
  history?: ChatTurn[];
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ChatRequest;
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const history = Array.isArray(body.history)
      ? body.history.filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string"
        )
      : [];

    const { intent, confidence, project } = matchQuery(message);
    const localAnswer =
      confidence >= 0.22 ? respond(intent, knowledge, project) : null;

    if (
      EXACT_REPLY_INTENTS.includes(intent) &&
      confidence >= 0.35 &&
      localAnswer
    ) {
      return NextResponse.json({
        reply: intent === "skills" ? formatSkillsReply(knowledge) : localAnswer,
        source: "local",
        intent,
      });
    }

    const contextHint =
      localAnswer ??
      (confidence >= 0.15 ? `Detected topic: ${intent}` : undefined);

    if (hasAiProvider()) {
      try {
        const reply = await generateAiReply(message, history, contextHint ?? undefined);
        return NextResponse.json({
          reply,
          source: "ai",
          intent,
        });
      } catch (aiError) {
        console.error("[chat] AI failed, using local fallback:", aiError);
        const fallback = getBotReply(message);
        return NextResponse.json({
          reply: fallback,
          source: "local",
          intent,
          warning: "AI unavailable, answered from portfolio data.",
        });
      }
    }

    return NextResponse.json({
      reply: getBotReply(message),
      source: "local",
      intent,
    });
  } catch (error) {
    console.error("[chat] route error:", error);
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    aiEnabled: hasAiProvider(),
    provider: process.env.CHATBOT_PROVIDER ?? (process.env.OPENAI_API_KEY ? "openai" : process.env.GEMINI_API_KEY ? "gemini" : "none"),
  });
}
