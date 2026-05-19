import type { Project } from "@/data/projects";
import { knowledge, type PortfolioKnowledge } from "./knowledge";
import type { IntentId } from "./intents";

export const OFF_TOPIC = "I can only answer questions related to this portfolio.";

const MENU = `Ask me about:
• About ${knowledge.profile.firstName}
• Education
• Skills & technologies
• Projects (including major project)
• Work experience
• Location
• Contact & availability`;

export function formatSkillsReply(kb: PortfolioKnowledge): string {
  const sorted = [...kb.skills].sort((a, b) => b.level - a.level);
  const top = sorted.slice(0, 6).map((s) => `${s.name} (${s.level}%)`).join(", ");
  const categories = ["frontend", "backend", "iot", "tools"] as const;
  const lines = categories.map((cat) => {
    const items = kb.skills
      .filter((s) => s.category === cat)
      .sort((a, b) => b.level - a.level)
      .map((s) => `${s.name} (${s.level}%)`);
    const label = cat.charAt(0).toUpperCase() + cat.slice(1);
    return items.length ? `• ${label}: ${items.join(", ")}` : "";
  }).filter(Boolean);

  return `Skills (${kb.skills.length} technologies with proficiency levels):\n\nStrongest: ${top}\n\n${lines.join("\n")}\n\nSee the Skills section on this portfolio for the full visual breakdown.`;
}

function formatProject(p: Project, label?: string): string {
  const head = label ? `${label}: ${p.title}` : p.title;
  const link = p.link ? `\n\n🔗 Live: ${p.link}` : "";
  return `${head}\n${p.description}\n\nTechnologies: ${p.tech.join(", ")}\n\nKey features:\n${p.features.map((f) => `• ${f}`).join("\n")}${link}`;
}

export function respond(
  intent: IntentId,
  kb: PortfolioKnowledge = knowledge,
  project?: Project
): string | null {
  switch (intent) {
    case "greeting":
      return `Hello! I'm ${kb.profile.firstName}'s portfolio assistant.\n\n${MENU}`;

    case "help":
      return MENU;

    case "thanks":
      return `You're welcome! Feel free to ask more about ${kb.profile.firstName}'s portfolio.`;

    case "location":
      return `📍 Location: ${kb.contact.location}\n\n${kb.profile.name} is based in Lahore, Pakistan and open to remote or on-site opportunities.`;

    case "contact":
      return `Contact ${kb.profile.name}:\n\n📧 ${kb.contact.email}\n📱 ${kb.contact.phone}\n📍 ${kb.contact.location}\n\nUse the Contact section on this site, the "Let's talk" button in the navbar, or download the resume from the hero / navbar.`;

    case "hire":
      return `${kb.profile.firstName} is open to internships, freelance work, and full-time roles.\n\n📧 ${kb.contact.email}\n📱 ${kb.contact.phone}\n📍 ${kb.contact.location}`;

    case "about":
      return `${kb.about.intro}\n\nStrengths:\n${kb.about.highlights.map((h) => `• ${h}`).join("\n")}`;

    case "name":
      return `${kb.profile.name}\n${kb.profile.tagline}\n\n${kb.profile.heroIntro}`;

    case "role":
      return `${kb.profile.name} — ${kb.profile.tagline}\n\n${kb.profile.description}`;

    case "education": {
      const edu = kb.education[0];
      if (!edu) return `${kb.profile.name} is a graduate Electrical Engineer.`;
      return `Education (${edu.period}):\n\n🎓 ${edu.degree} in ${edu.field}\n📍 ${edu.institution}\n\nFocus areas:\n${edu.highlights.map((h) => `• ${h}`).join("\n")}`;
    }

    case "experience": {
      const exp = kb.experience[0];
      if (!exp) return "Work experience is listed in the Experience section.";
      return `Experience:\n\n${exp.role} at ${exp.company}\n📅 ${exp.period}\n\n${exp.description}\n\nResponsibilities:\n${exp.highlights.map((h) => `• ${h}`).join("\n")}`;
    }

    case "skills":
      return formatSkillsReply(kb);

    case "technologies":
      return `Technologies used across projects & skills:\n\n${kb.technologies.join(", ")}\n\nThese appear in ${kb.profile.firstName}'s skills section and ${kb.projects.length} portfolio projects. Ask "list skills" for proficiency levels.`;

    case "achievements":
      return `Portfolio highlights:\n\n${kb.achievements.map((s) => `• ${s.label}: ${s.value}`).join("\n")}\n\n${kb.about.highlights.map((h) => `• ${h}`).join("\n")}`;

    case "major_project":
      return formatProject(kb.featuredProject, "Major project");

    case "project_detail":
      return project ? formatProject(project) : null;

    case "projects": {
      const list = kb.projects.map((p) => `• ${p.title} — ${p.description}`).join("\n");
      return `Projects (${kb.projects.length}):\n\n${list}\n\nMajor project: ${kb.featuredProject.title}\n\nAsk about any project by name for full details.`;
    }

    case "work_overview": {
      const exp = kb.experience[0];
      return `Work overview for ${kb.profile.firstName}:\n\n💼 Experience: ${exp ? `${exp.role} at ${exp.company} (${exp.period})` : "See Experience section"}\n\n🛠️ Projects: ${kb.projects.length} builds including ${kb.featuredProject.title} (major project).\n\nAsk "work experience", "list projects", or "major project" for details.`;
    }

    default:
      return null;
  }
}

export function getOffTopicMessage() {
  return OFF_TOPIC;
}

export function getFallbackMessage() {
  return OFF_TOPIC;
}
