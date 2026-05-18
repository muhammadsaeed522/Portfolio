/**
 * Portfolio AI Assistant — answers grounded strictly in portfolio data.
 */

import { knowledge } from "./knowledge";
import { matchQuery } from "./matcher";
import { getFallbackMessage, getOffTopicMessage, respond } from "./responses";

const MIN_CONFIDENCE = 0.22;

export function getBotReply(userMessage: string): string {
  const { intent, confidence, project } = matchQuery(userMessage);

  if (confidence < MIN_CONFIDENCE) {
    const trimmed = userMessage.trim();
    if (trimmed.length > 0 && confidence === 0) return getOffTopicMessage();
    return getFallbackMessage();
  }

  const answer = respond(intent, knowledge, project);
  if (answer) return answer;

  return getFallbackMessage();
}

export function getTypingDelay(reply: string) {
  return Math.min(1500, Math.max(400, Math.floor(reply.length * 9)));
}
