export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Mehmood Group of Companies (MG)",
    role: "Engineering Intern",
    period: "2024 – 2025",
    description:
      "Hands-on industrial engineering experience across automation, electronics, and production workflows.",
    highlights: [
      "Industrial automation systems",
      "Electronics troubleshooting",
      "Machine analysis & diagnostics",
      "Engineering workflow optimization",
    ],
  },
];
