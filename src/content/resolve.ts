import { modules, pillars } from "./content";

const aliases: Record<string, string> = {
  stoffwechsel: "metabolism", m1: "metabolism",
  "m1-orientierung": "metabolism", "m1-mini-reset": "metabolism", "m1-intensive": "metabolism",
  biomechanics: "movement", biomechanik: "movement", m2: "movement",
  "m2-check": "movement", "m2-mobility": "movement", "m2-athlete": "movement",
  mental: "mental-performance", mindset: "mental-performance", m3: "mental-performance",
  "body-reset": "stoffwechselbegleitung",
  "darm-stoffwechselbegleitung": "darmbegleitung",
  "m3-check": "mental-performance", "m3-sleep": "mental-performance",
  "m3-routines": "mental-performance", "m3-coaching": "mental-performance", "m3-hold": "mental-performance",
};

export type Resolved = { kind: "pillar" | "module"; canonical: string };

/** Finds the pillar or module page behind an address, including the old short addresses. */
export function resolveSlug(raw: string): Resolved | null {
  const slug = raw.toLowerCase();
  const canonical = aliases[slug] ?? slug;
  if (pillars.some((p) => p.slug === canonical)) return { kind: "pillar", canonical };
  if (modules.some((m) => m.slug === canonical)) return { kind: "module", canonical };
  return null;
}
