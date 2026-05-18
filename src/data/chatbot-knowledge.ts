import { aboutContent, siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export const chatbotKnowledge = {
  name: siteConfig.name,
  firstName: siteConfig.firstName,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  heroIntro: siteConfig.heroIntro,
  about: aboutContent.intro,
  highlights: aboutContent.highlights,
  stats: aboutContent.stats,
  skills: skills.map((s) => ({
    name: s.name,
    level: s.level,
    category: s.category,
  })),
  projects: projects.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    tech: p.tech,
    features: p.features,
    link: p.link,
  })),
  experience: experience.map((e) => ({
    company: e.company,
    role: e.role,
    period: e.period,
    description: e.description,
    highlights: e.highlights,
  })),
  education: education.map((e) => ({
    degree: e.degree,
    field: e.field,
    institution: e.institution,
    period: e.period,
    location: e.location,
    highlights: e.highlights,
  })),
  contact: {
    email: siteConfig.email,
    phone: siteConfig.phone,
    location: siteConfig.location,
  },
} as const;

export type ChatbotKnowledge = typeof chatbotKnowledge;
