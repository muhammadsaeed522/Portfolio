export function normalizeQuery(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ");
}

export function tokenize(text: string): string[] {
  return normalizeQuery(text).split(" ").filter(Boolean);
}

export function hasWord(text: string, word: string): boolean {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

export function hasAnyWord(text: string, words: string[]): boolean {
  return words.some((w) => hasWord(text, w));
}

/** Matches "skill", "skills", and common skill-related phrases */
export function mentionsSkills(text: string): boolean {
  const q = normalizeQuery(text);
  if (/\bskills?\b/.test(q)) return true;
  return (
    includesPhrase(q, "skill set") ||
    includesPhrase(q, "core skills") ||
    includesPhrase(q, "your expertise") ||
    includesPhrase(q, "proficiency")
  );
}

/** Tech stack / technologies (not the skills proficiency list) */
export function mentionsTechStack(text: string): boolean {
  const q = normalizeQuery(text);
  if (mentionsSkills(q) && !includesPhrase(q, "tech stack")) return false;
  return (
    includesPhrase(q, "tech stack") ||
    includesPhrase(q, "technology stack") ||
    includesPhrase(q, "technologies do you use") ||
    includesPhrase(q, "what technologies") ||
    includesPhrase(q, "what tech do you") ||
    (hasAnyWord(q, ["technologies", "frameworks"]) && !/\bskills?\b/.test(q))
  );
}

export function includesPhrase(text: string, phrase: string): boolean {
  return normalizeQuery(text).includes(normalizeQuery(phrase));
}

/** Jaccard similarity between two token sets (0–1) */
export function tokenSimilarity(a: string[], b: string[]): number {
  const setA = new Set(a);
  const setB = new Set(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const t of setA) {
    if (setB.has(t)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}
