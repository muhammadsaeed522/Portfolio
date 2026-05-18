import { knowledge, type PortfolioKnowledge } from "./knowledge";
import type { Project } from "@/data/projects";
import { INTENTS, type IntentDefinition, type IntentId } from "./intents";
import {
  hasAnyWord,
  includesPhrase,
  mentionsSkills,
  mentionsTechStack,
  normalizeQuery,
  tokenize,
  tokenSimilarity,
} from "./normalize";

export type MatchResult = {
  intent: IntentId;
  confidence: number;
  project?: Project;
};

const OFF_TOPIC_SIGNALS = [
  "weather",
  "football",
  "cricket",
  "bitcoin",
  "crypto",
  "stock market",
  "recipe",
  "movie",
  "horoscope",
  "joke",
  "riddle",
  "capital of france",
  "who is the president",
  "2+2",
  "solve this equation",
];

function scoreIntent(query: string, queryTokens: string[], intent: IntentDefinition): number {
  let score = intent.priority * 0.1;

  for (const phrase of intent.phrases) {
    if (includesPhrase(query, phrase)) {
      score += 8 + phrase.split(" ").length;
    }
  }

  for (const kw of intent.keywords) {
    if (hasAnyWord(query, [kw])) score += 2;
  }

  for (const neg of intent.negativeKeywords ?? []) {
    if (hasAnyWord(query, [neg])) score -= 3;
  }

  for (const example of intent.examples) {
    const sim = tokenSimilarity(queryTokens, tokenize(example));
    score += sim * 6;
  }

  return score;
}

function findProjectInQuery(query: string): Project | undefined {
  return knowledge.projects.find((p) => {
    const title = p.title.toLowerCase();
    const id = p.id.replace(/-/g, " ");
    if (includesPhrase(query, title) || includesPhrase(query, id)) return true;
    return title
      .split(/\s+/)
      .filter((w) => w.length > 4)
      .some((w) => hasAnyWord(query, [w]));
  });
}

/** High-priority phrase → intent (checked before generic scoring) */
const PHRASE_OVERRIDES: { phrases: string[]; intent: IntentId }[] = [
  {
    intent: "location",
    phrases: [
      "where are you from",
      "where are you based",
      "where are you located",
      "where do you live",
      "what is your location",
      "your location",
    ],
  },
  {
    intent: "major_project",
    phrases: [
      "major project",
      "main project",
      "best project",
      "flagship project",
      "highlighted project",
      "top project",
      "primary project",
      "tell me about your major project",
      "tell me about your main project",
    ],
  },
  {
    intent: "contact",
    phrases: [
      "how can i contact",
      "how to contact",
      "contact info",
      "contact information",
      "get in touch",
    ],
  },
  {
    intent: "experience",
    phrases: [
      "work experience",
      "your experience",
      "what is your experience",
      "professional experience",
      "internship experience",
    ],
  },
  {
    intent: "skills",
    phrases: [
      "your skills",
      "what skills",
      "what are your skills",
      "tell me about your skills",
      "about your skills",
      "list skills",
      "skills list",
      "skill set",
      "core skills",
      "what skill",
      "show skills",
      "skills section",
    ],
  },
  {
    intent: "technologies",
    phrases: [
      "tech stack",
      "technology stack",
      "what technologies",
      "technologies do you use",
      "what tech do you use",
    ],
  },
];

function resolvePhraseOverride(query: string): IntentId | null {
  for (const rule of PHRASE_OVERRIDES) {
    if (rule.phrases.some((p) => includesPhrase(query, p))) return rule.intent;
  }
  return null;
}

function isClearlyOffTopic(query: string, queryTokens: string[]): boolean {
  const related = queryTokens.filter((t) => knowledge.vocabulary.has(t));
  if (related.length >= 1) return false;

  if (queryTokens.length <= 2 && hasAnyWord(query, ["hi", "hello", "hey", "help", "thanks"])) {
    return false;
  }

  return queryTokens.length > 0;
}

export function matchQuery(userMessage: string, kb: PortfolioKnowledge = knowledge): MatchResult {
  const query = normalizeQuery(userMessage);
  const queryTokens = tokenize(query);

  if (!query) {
    return { intent: "help", confidence: 1 };
  }

  if (OFF_TOPIC_SIGNALS.some((s) => includesPhrase(query, s))) {
    return { intent: "help", confidence: 0 };
  }

  if (mentionsSkills(query) && !mentionsTechStack(query)) {
    return { intent: "skills", confidence: 0.95 };
  }

  if (mentionsTechStack(query)) {
    return { intent: "technologies", confidence: 0.95 };
  }

  const project = findProjectInQuery(query);
  if (project) {
    return { intent: "project_detail", confidence: 1, project };
  }

  const override = resolvePhraseOverride(query);
  if (override) {
    return { intent: override, confidence: 0.95 };
  }

  const scores = INTENTS.filter((i) => i.id !== "project_detail").map((intent) => ({
    intent: intent.id,
    score: scoreIntent(query, queryTokens, intent),
  }));

  scores.sort((a, b) => b.score - a.score);

  const best = scores[0];
  const second = scores[1];

  if (best && best.score > 0) {
    const confidence =
      second && second.score > 0
        ? best.score / (best.score + second.score)
        : Math.min(1, best.score / 10);

    return { intent: best.intent, confidence, project };
  }

  if (isClearlyOffTopic(query, queryTokens)) {
    return { intent: "help", confidence: 0 };
  }

  const hasPortfolioHint = queryTokens.some((t) => kb.vocabulary.has(t));
  return { intent: "help", confidence: hasPortfolioHint ? 0.3 : 0 };
}
