import { NextResponse } from "next/server";
import { generateAiReply, hasAiProvider, isPortfolioRelatedMessage } from "@/lib/chatbot/ai";
import { getBotReply } from "@/lib/chatbot/engine";
import { matchQuery } from "@/lib/chatbot/matcher";
import { knowledge } from "@/lib/chatbot/knowledge";
import {
  formatSkillsReply,
  getOffTopicMessage,
  OFF_TOPIC,
  respond,
} from "@/lib/chatbot/responses";

export const runtime = "nodejs";

const LOCAL_CONFIDENCE = 0.22;

type ChatRequest = {
  message?: string;
  history?: { role: "user" | "assistant"; content: string }[];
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
            typeof m.content === "string",
        )
      : [];

    const { intent, confidence, project } = matchQuery(message);

    // Strong portfolio match → exact data from site (never send to AI)
    if (confidence >= LOCAL_CONFIDENCE) {
      const localAnswer = respond(intent, knowledge, project);
      if (localAnswer) {
        return NextResponse.json({
          reply:
            intent === "skills" ? formatSkillsReply(knowledge) : localAnswer,
          source: "local",
          intent,
        });
      }
    }

    // Engine fallback (same matcher, single path)
    const localReply = getBotReply(message);
    if (localReply !== OFF_TOPIC) {
      return NextResponse.json({
        reply: localReply,
        source: "local",
        intent,
      });
    }

    // Clearly off-topic → never use AI
    if (confidence === 0 && !isPortfolioRelatedMessage(message)) {
      return NextResponse.json({
        reply: getOffTopicMessage(),
        source: "local",
        intent,
      });
    }

    // Ambiguous but portfolio-related — optional AI with strict grounding
    if (hasAiProvider() && isPortfolioRelatedMessage(message)) {
      try {
        const contextHint =
          confidence >= 0.15
            ? respond(intent, knowledge, project) ??
              `Topic: ${intent}. Use only portfolio data.`
            : undefined;

        const reply = await generateAiReply(message, history, contextHint);
        return NextResponse.json({
          reply,
          source: "ai",
          intent,
        });
      } catch (aiError) {
        console.error("[chat] AI failed, using local fallback:", aiError);
      }
    }

    return NextResponse.json({
      reply: getOffTopicMessage(),
      source: "local",
      intent,
    });
  } catch (error) {
    console.error("[chat] route error:", error);
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({
    aiEnabled: hasAiProvider(),
    provider:
      process.env.CHATBOT_PROVIDER ??
      (process.env.OPENAI_API_KEY
        ? "openai"
        : process.env.GEMINI_API_KEY
          ? "gemini"
          : "none"),
  });
}
