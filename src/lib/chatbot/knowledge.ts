/**
 * Portfolio knowledge base — built dynamically from site data.
 * Update portfolio content in src/data/*; chatbot reads it automatically.
 */

import { aboutContent, siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects, type Project } from "@/data/projects";
import { skills } from "@/data/skills";

/** Highlighted / major project shown for "main project" questions */
export const FEATURED_PROJECT_ID = "pos-billing";

export type PortfolioKnowledge = {
  profile: {
    name: string;
    firstName: string;
    tagline: string;
    description: string;
    heroIntro: string;
    roles: string[];
  };
  about: {
    intro: string;
    highlights: string[];
    stats: { label: string; value: string }[];
  };
  skills: typeof skills;
  projects: Project[];
  featuredProject: Project;
  experience: typeof experience;
  education: typeof education;
  contact: {
    email: string;
    phone: string;
    location: string;
    emailLink: string;
    phoneLink: string;
  };
  technologies: string[];
  achievements: { label: string; value: string }[];
  /** Vocabulary for portfolio-related detection */
  vocabulary: Set<string>;
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

export function buildKnowledgeBase(): PortfolioKnowledge {
  const featuredProject =
    projects.find((p) => p.id === FEATURED_PROJECT_ID) ?? projects[0];

  const technologies = [
    ...new Set([
      ...skills.map((s) => s.name),
      ...projects.flatMap((p) => p.tech),
    ]),
  ].sort();

  const vocabulary = new Set<string>([
    ...tokenize(siteConfig.name),
    ...tokenize(siteConfig.tagline),
    ...tokenize(siteConfig.description),
    ...tokenize(aboutContent.intro),
    "portfolio",
    "project",
    "projects",
    "skill",
    "skills",
    "experience",
    "education",
    "contact",
    "location",
    "work",
    "engineer",
    "developer",
    "technology",
    "technologies",
    "tech",
    "stack",
    "lahore",
    "pakistan",
    "hire",
    "email",
    "phone",
    ...projects.flatMap((p) => [
      ...tokenize(p.title),
      ...p.id.split("-"),
      ...p.tech.map((t) => t.toLowerCase()),
    ]),
    ...skills.map((s) => s.name.toLowerCase()),
    ...experience.flatMap((e) => [
      ...tokenize(e.company),
      ...tokenize(e.role),
    ]),
  ]);

  return {
    profile: {
      name: siteConfig.name,
      firstName: siteConfig.firstName,
      tagline: siteConfig.tagline,
      description: siteConfig.description,
      heroIntro: siteConfig.heroIntro,
      roles: siteConfig.tagline.split("·").map((r) => r.trim()),
    },
    about: {
      intro: aboutContent.intro,
      highlights: [...aboutContent.highlights],
      stats: [...aboutContent.stats],
    },
    skills: [...skills],
    projects: [...projects],
    featuredProject,
    experience: [...experience],
    education: [...education],
    contact: {
      email: siteConfig.email,
      phone: siteConfig.phone,
      location: siteConfig.location,
      emailLink: siteConfig.social.email,
      phoneLink: siteConfig.social.phone,
    },
    technologies,
    achievements: [...aboutContent.stats],
    vocabulary,
  };
}

export const knowledge = buildKnowledgeBase();
