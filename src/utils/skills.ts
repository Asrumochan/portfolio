import type { SkillCategory } from "../constants/portfolioData";

export type ParsedSkill = {
  /** Display name, e.g. "JavaScript" */
  name: string;
  /** Optional bracketed note, e.g. "ES6+" */
  note?: string;
};

/** "JavaScript (ES6+)" → { name: "JavaScript", note: "ES6+" } */
export function parseSkill(label: string): ParsedSkill {
  const match = label.match(/^(.*?)\s*\((.+)\)\s*$/);
  return match ? { name: match[1], note: match[2] } : { name: label.trim() };
}

/** Unique skill names across categories (bracket notes removed), in order. */
export function uniqueSkillNames(categories: SkillCategory[]): string[] {
  const seen = new Set<string>();
  for (const category of categories) {
    for (const item of category.items) {
      seen.add(parseSkill(item).name);
    }
  }
  return [...seen];
}
