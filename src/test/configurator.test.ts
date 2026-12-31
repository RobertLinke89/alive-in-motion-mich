import { describe, expect, it } from "vitest";
import { configuredOffer, configuratorWhatsApp } from "@/content/configurator";
import { modules } from "@/content/content";
import { checkAnswer } from "@/lib/finder";

describe("Angebotskonfigurator", () => {
  it("shows Michéls four M¹ building blocks in the fixed order", () => {
    expect(configuredOffer("m1").options.map((m) => m.title)).toEqual(["M¹ Ernährungscoaching", "M¹ Goldene Grundversorgung", "M¹ Darmbegleitung", "M¹ Stoffwechselbegleitung"]);
  });
  it("keeps choices within the selected area, including malformed URLs", () => {
    expect(configuredOffer("m2", "performance-training").selected.slug).toBe("performance-training");
    expect(configuredOffer("m2", "darmbegleitung").selected.slug).toBe("schmerzfrei");
    expect(configuredOffer("unknown", "unknown").selected.slug).toBe("ernaehrungscoaching");
  });
  it("has no M³ packages and rejects their AI recommendations", () => {
    expect(modules.some((m) => String(m.pillar) === "m3")).toBe(false);
    for (const slug of ["m3-check", "m3-sleep", "m3-routines", "m3-coaching", "m3-hold", "body-reset"]) {
      expect(checkAnswer({ slug, reason: "Passt.", firstStep: "Los.", alternative: "none" })).toBeNull();
    }
    expect(checkAnswer({ slug: "mental-performance", reason: "Einordnung.", firstStep: "Erstgespräch.", alternative: "none" })?.slug).toBe("mental-performance");
  });
  it("passes the chosen building block to WhatsApp without an invented price", () => {
    const text = new URL(configuratorWhatsApp("M¹ Darmbegleitung")).searchParams.get("text");
    expect(text).toContain("M¹ Darmbegleitung");
    expect(text).toContain("individuellen Umfang und Preis");
    expect(text).toContain("kostenlosen Erstgespräch");
  });
});