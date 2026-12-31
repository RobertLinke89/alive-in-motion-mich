import { modules } from "./content";

export const offerOrder = ["ernaehrungscoaching", "goldene-grundversorgung", "darmbegleitung", "stoffwechselbegleitung", "schmerzfrei", "performance-training", "coaching-fuer-zwei"];

export function byOfferOrder(a: { slug: string }, b: { slug: string }) {
  return offerOrder.indexOf(a.slug) - offerOrder.indexOf(b.slug);
}

export function configuredOffer(area?: string, slug?: string) {
  const pillar = area === "m2" ? "m2" : "m1";
  const options = modules.filter((m) => m.pillar === pillar).sort(byOfferOrder);
  const selected = options.find((m) => m.slug === slug) ?? options[0]!;
  return { pillar, options, selected };
}
