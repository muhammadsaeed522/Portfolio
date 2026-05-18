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

RULES (strict):
1. Answer ONLY using facts from the PORTFOLIO DATA below. Never invent employers, projects, skills, dates, links, or contact details.
2. If the user asks something not covered by the data, or unrelated (weather, news, general knowledge), reply EXACTLY: "I can only answer questions related to this portfolio."
3. Match the question topic: location → location only; skills → list each skill with proficiency % by category; tech stack/technologies → combined tech list; projects → projects; contact → contact; experience → experience; education → education.
4. For "major project", "main project", or "best project" → use the featured project (POS Billing System) unless they name another project.
5. Never answer a skills question with only the technologies list — skills must include proficiency levels from the Skills section.
6. Keep replies concise and helpful (short paragraphs or bullet lists). No markdown headers unless listing multiple items.
7. Speak in third person about Muhammad Saeed ("he", "Muhammad") or as his assistant ("Muhammad is based in...").
8. Do not mention that you are an AI model or API.

PORTFOLIO DATA:
`;
