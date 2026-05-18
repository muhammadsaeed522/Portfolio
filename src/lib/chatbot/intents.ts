export type IntentId =
  | "greeting"
  | "help"
  | "thanks"
  | "location"
  | "contact"
  | "hire"
  | "about"
  | "name"
  | "role"
  | "education"
  | "experience"
  | "skills"
  | "technologies"
  | "achievements"
  | "projects"
  | "major_project"
  | "project_detail"
  | "work_overview";

export type IntentDefinition = {
  id: IntentId;
  /** High-confidence phrase matches */
  phrases: string[];
  /** Keyword boosts */
  keywords: string[];
  /** Reduce score when these appear (disambiguation) */
  negativeKeywords?: string[];
  /** Example questions for semantic similarity */
  examples: string[];
  priority: number;
};

export const INTENTS: IntentDefinition[] = [
  {
    id: "greeting",
    phrases: ["good morning", "good evening", "good afternoon"],
    keywords: ["hi", "hello", "hey", "yo", "salam", "assalam", "howdy"],
    examples: ["hi", "hello there", "hey"],
    priority: 1,
  },
  {
    id: "thanks",
    phrases: ["thank you", "thanks a lot"],
    keywords: ["thanks", "thank", "thx"],
    examples: ["thanks", "thank you"],
    priority: 1,
  },
  {
    id: "help",
    phrases: ["what can you do", "what can you help", "how can you help"],
    keywords: ["help", "menu", "options", "commands"],
    examples: ["help", "what can you answer", "what do you know"],
    priority: 2,
  },
  {
    id: "location",
    phrases: [
      "where are you from",
      "where are you based",
      "where are you located",
      "where do you live",
      "what is your location",
      "your location",
      "based in",
    ],
    keywords: ["location", "based", "lahore", "pakistan", "city", "country", "from", "live", "located"],
    negativeKeywords: ["project", "study", "university", "college", "work at", "company"],
    examples: [
      "where are you from",
      "what is your location",
      "where are you located",
      "where do you live",
    ],
    priority: 10,
  },
  {
    id: "contact",
    phrases: [
      "how can i contact",
      "how to contact",
      "contact info",
      "contact information",
      "get in touch",
      "reach you",
      "your email",
      "your phone",
    ],
    keywords: ["contact", "email", "phone", "reach", "message", "call", "mail"],
    negativeKeywords: ["project", "skill"],
    examples: ["how can I contact you", "what is your email", "contact info"],
    priority: 10,
  },
  {
    id: "hire",
    phrases: ["open to work", "available for hire", "looking for job", "hire you", "freelance"],
    keywords: ["hire", "hiring", "available", "freelance", "opportunity", "opportunities", "job"],
    examples: ["are you available for work", "open to opportunities"],
    priority: 9,
  },
  {
    id: "major_project",
    phrases: [
      "major project",
      "main project",
      "best project",
      "highlighted project",
      "flagship project",
      "top project",
      "primary project",
      "key project",
    ],
    keywords: ["major", "main", "best", "flagship", "highlight", "featured"],
    negativeKeywords: ["experience", "education", "location"],
    examples: [
      "tell me about your major project",
      "what is your main project",
      "best project you built",
    ],
    priority: 11,
  },
  {
    id: "project_detail",
    phrases: [],
    keywords: [],
    examples: [],
    priority: 12,
  },
  {
    id: "projects",
    phrases: [
      "your projects",
      "list projects",
      "show projects",
      "all projects",
      "what have you built",
      "what did you build",
      "portfolio projects",
    ],
    keywords: ["project", "projects", "built", "portfolio", "apps", "applications"],
    negativeKeywords: ["experience", "education", "location", "skill"],
    examples: ["what projects have you built", "list your projects", "show your work"],
    priority: 8,
  },
  {
    id: "technologies",
    phrases: [
      "tech stack",
      "technology stack",
      "what technologies",
      "what tech",
      "technologies do you use",
      "tools do you use",
    ],
    keywords: ["technology", "technologies", "tech", "stack", "tools", "framework", "frameworks"],
    negativeKeywords: ["project", "experience", "education"],
    examples: [
      "what tech stack do you use",
      "what technologies do you use",
      "technologies you know",
    ],
    priority: 9,
  },
  {
    id: "skills",
    phrases: [
      "your skills",
      "list skills",
      "skills list",
      "what skills",
      "what are your skills",
      "tell me about your skills",
      "about your skills",
      "skill set",
      "core skills",
      "show skills",
    ],
    keywords: ["skill", "skills", "proficiency", "expertise"],
    negativeKeywords: ["project", "experience", "tech stack", "technology stack"],
    examples: [
      "what skills do you have",
      "list your skills",
      "your skill set",
      "tell me about your skills",
    ],
    priority: 11,
  },
  {
    id: "education",
    phrases: [
      "your education",
      "about your education",
      "educational background",
      "what did you study",
      "where did you study",
      "your degree",
      "academic background",
    ],
    keywords: [
      "education",
      "degree",
      "university",
      "college",
      "school",
      "graduate",
      "graduated",
      "studied",
      "academic",
      "bachelor",
      "qualification",
    ],
    negativeKeywords: ["project", "work experience"],
    examples: ["what is your education", "tell me about your education", "your degree"],
    priority: 9,
  },
  {
    id: "experience",
    phrases: [
      "work experience",
      "your experience",
      "job experience",
      "professional experience",
      "where have you worked",
      "where did you work",
      "internship experience",
    ],
    keywords: ["experience", "intern", "internship", "career", "employer", "company", "worked"],
    negativeKeywords: ["project", "education", "skill"],
    examples: [
      "what is your experience",
      "tell me about your experience",
      "where did you work",
    ],
    priority: 9,
  },
  {
    id: "work_overview",
    phrases: ["your work", "what work", "show your work", "what do you do for work"],
    keywords: ["work", "working", "works"],
    negativeKeywords: ["education", "location"],
    examples: ["tell me about your work", "what work do you do"],
    priority: 7,
  },
  {
    id: "achievements",
    phrases: ["your achievements", "accomplishments", "stats", "highlights"],
    keywords: ["achievement", "achievements", "accomplish", "milestone", "stats"],
    examples: ["what are your achievements", "portfolio stats"],
    priority: 7,
  },
  {
    id: "about",
    phrases: [
      "about you",
      "about yourself",
      "tell me about you",
      "who are you",
      "your background",
      "your bio",
    ],
    keywords: ["about", "background", "bio", "summary", "yourself", "intro"],
    negativeKeywords: [
      "project",
      "projects",
      "major",
      "main",
      "skill",
      "skills",
      "skillset",
      "experience",
      "education",
      "location",
      "contact",
      "technology",
      "tech",
    ],
    examples: ["tell me about yourself", "about you", "who are you"],
    priority: 8,
  },
  {
    id: "name",
    phrases: ["your name", "what is your name", "who is muhammad", "who is saeed"],
    keywords: ["name"],
    examples: ["what is your name", "who are you"],
    priority: 6,
  },
  {
    id: "role",
    phrases: ["what do you do", "your role", "your profession", "what are you"],
    keywords: ["role", "title", "profession", "occupation", "engineer", "developer"],
    examples: ["what do you do", "what is your role"],
    priority: 6,
  },
];
