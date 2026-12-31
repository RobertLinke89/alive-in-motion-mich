import { contact, modules, pillars } from "@/content/content";

/** Longest goal description a visitor can send to the finder. */
export const GOAL_MAX = 500;
export const GOAL_MIN = 8;

export type FinderOption = {
  slug: string;
  kind: "pillar" | "module";
  mark: string;
  title: string;
  kicker: string;
  priceLabel: string | null;
  image: string;
};

/** Everything the finder may recommend: the three pillars and every module. */
export const finderOptions: FinderOption[] = [
  ...pillars.map((p): FinderOption => ({ slug: p.slug, kind: "pillar", mark: p.mark, title: p.name, kicker: p.lead, priceLabel: null, image: p.image })),
  ...modules.map((m): FinderOption => {
    const pillar = pillars.find((p) => p.id === m.pillar);
    return { slug: m.slug, kind: "module", mark: pillar?.mark ?? "M³", title: m.title, kicker: m.kicker, priceLabel: m.priceLabel, image: m.image };
  }),
];

export const finderSlugs = finderOptions.map((o) => o.slug);

export function findOption(slug: string | null | undefined): FinderOption | null {
  if (!slug) return null;
  return finderOptions.find((o) => o.slug === slug) ?? null;
}

export type FinderAnswer = { slug: string; reason: string; firstStep: string; alternative: string | null };

/**
 * Checks an AI answer before it is shown: the recommendation must be a page that exists,
 * and a second suggestion is only kept when it exists and differs from the first.
 */
export function checkAnswer(raw: unknown): FinderAnswer | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  const slug = r["slug"];
  const reason = r["reason"];
  const firstStep = r["firstStep"];
  const alternative = r["alternative"];
  if (typeof slug !== "string" || !findOption(slug)) return null;
  if (typeof reason !== "string" || reason.trim() === "") return null;
  if (typeof firstStep !== "string" || firstStep.trim() === "") return null;
  const alt = typeof alternative === "string" && alternative !== slug && findOption(alternative) ? alternative : null;
  return { slug, reason: reason.trim(), firstStep: firstStep.trim(), alternative: alt };
}

export type FinderResult = { ok: true; answer: FinderAnswer } | { ok: false; error: string };

/** Use the goal submitted for this result, not later edits in the textarea. */
export function finderWhatsApp(goal: string, title: string) {
  return contact.wa(`Hallo Michél, ich möchte mein Finder-Ergebnis mit dir besprechen.\n\nMein Ziel: ${goal.trim()}\nEmpfehlung: ${title}\n\nWas wäre mein nächster Schritt?`);
}
