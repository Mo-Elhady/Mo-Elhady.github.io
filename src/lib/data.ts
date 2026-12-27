import type { Technology, TechCategory } from "./types";
import { TECH_CATEGORY_ORDER } from "./defaults";

/** Group technologies into their display categories, in the preferred order. */
export function groupTechnologies(techs: Technology[]): TechCategory[] {
  const groups = new Map<string, Technology[]>();
  for (const t of techs) {
    const list = groups.get(t.category) ?? [];
    list.push(t);
    groups.set(t.category, list);
  }
  const categories = [
    ...TECH_CATEGORY_ORDER.filter((c) => groups.has(c)),
    ...Array.from(groups.keys()).filter((c) => !TECH_CATEGORY_ORDER.includes(c)),
  ];
  return categories.map((category) => ({ category, items: groups.get(category) ?? [] }));
}
