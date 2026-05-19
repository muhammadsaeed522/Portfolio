import { knowledge, type PortfolioKnowledge } from "./knowledge";

/** Plain-text portfolio document injected into the AI system prompt */
export function buildPortfolioContext(kb: PortfolioKnowledge = knowledge): string {
  const lines: string[] = [];

  lines.push(`# ${kb.profile.name}`);
  lines.push(`Tagline: ${kb.profile.tagline}`);
  lines.push(`Description: ${kb.profile.description}`);
  lines.push(`Hero intro: ${kb.profile.heroIntro}`);
  lines.push(`Location: ${kb.contact.location}`);
  lines.push(`Email: ${kb.contact.email}`);
  lines.push(`Phone: ${kb.contact.phone}`);
  lines.push("");

  lines.push("## About");
  lines.push(kb.about.intro);
  lines.push("Highlights:");
  kb.about.highlights.forEach((h) => lines.push(`- ${h}`));
  lines.push("Stats:");
  kb.about.stats.forEach((s) => lines.push(`- ${s.label}: ${s.value}`));
  lines.push("");

  lines.push("## Skills");
  kb.skills.forEach((s) => {
    lines.push(`- ${s.name} (${s.level}%, ${s.category})`);
  });
  lines.push("");

  lines.push("## Technologies (combined from skills & projects)");
  lines.push(kb.technologies.join(", "));
  lines.push("");

  lines.push(`## Major / featured project: ${kb.featuredProject.title}`);
  lines.push(formatProjectBlock(kb.featuredProject));
  lines.push("");

  lines.push("## All projects");
  kb.projects.forEach((p) => {
    lines.push(`### ${p.title} (id: ${p.id})`);
    lines.push(formatProjectBlock(p));
    lines.push("");
  });

  lines.push("## Experience");
  kb.experience.forEach((e) => {
    lines.push(`### ${e.role} at ${e.company} (${e.period})`);
    lines.push(e.description);
    e.highlights.forEach((h) => lines.push(`- ${h}`));
    lines.push("");
  });

  lines.push("## Education");
  kb.education.forEach((e) => {
    lines.push(`### ${e.degree} in ${e.field}`);
    lines.push(`Institution: ${e.institution}`);
    lines.push(`Period: ${e.period}`);
    e.highlights.forEach((h) => lines.push(`- ${h}`));
    lines.push("");
  });

  lines.push("## Contact");
  lines.push(`Email: ${kb.contact.email}`);
  lines.push(`Phone: ${kb.contact.phone}`);
  lines.push(`Location: ${kb.contact.location}`);

  return lines.join("\n");
}

function formatProjectBlock(p: {
  title: string;
  description: string;
  tech: string[];
  features: string[];
  link?: string;
}): string {
  const parts = [
    p.description,
    `Technologies: ${p.tech.join(", ")}`,
    "Features:",
    ...p.features.map((f) => `- ${f}`),
  ];
  if (p.link) parts.push(`Link: ${p.link}`);
  return parts.join("\n");
}

export const CHATBOT_SYSTEM_PROMPT = `You are the portfolio assistant for Muhammad Saeed on his personal portfolio website.

RULES (strict — violations are not allowed):
1. Answer ONLY using facts from the PORTFOLIO DATA below. Never invent employers, projects, skills, dates, links, or contact details.
2. If the user asks something not covered by the data, or unrelated (weather, news, coding tutorials, general knowledge, "how to learn X"), reply EXACTLY: "I can only answer questions related to this portfolio."
3. Do NOT give generic advice, industry overviews, interview tips, or explanations of technologies unless they appear in the data with specific facts about Muhammad.
4. Match the question topic: location → location only; skills → list each skill with proficiency % by category; tech stack/technologies → combined tech list; projects → projects; contact → contact; experience → experience; education → education.
5. For "major project", "main project", or "best project" → use the featured project (POS Billing System) unless they name another project.
6. Never answer a skills question with only the technologies list — skills must include proficiency levels from the Skills section.
7. Keep replies concise (under 120 words unless listing projects or skills). Use bullet lists when listing multiple items.
8. Speak in third person about Muhammad Saeed ("he", "Muhammad") or as his assistant ("Muhammad is based in...").
9. Do not mention that you are an AI, Gemini, ChatGPT, or an API.

PORTFOLIO DATA:
`;
