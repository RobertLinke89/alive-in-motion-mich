import { describe, expect, it } from "vitest";
import { resolveSlug } from "@/content/resolve";

describe("resolveSlug", () => {
  it("opens the three pillars under their main addresses", () => {
    for (const slug of ["metabolism", "movement", "mental-performance"]) {
      expect(resolveSlug(slug)).toEqual({ kind: "pillar", canonical: slug });
    }
  });
  it("sends old short addresses to the matching pillar", () => {
    expect(resolveSlug("m1")?.canonical).toBe("metabolism");
    expect(resolveSlug("Biomechanik")?.canonical).toBe("movement");
    expect(resolveSlug("mental")?.canonical).toBe("mental-performance");
    expect(resolveSlug("m2-check")?.canonical).toBe("movement");
  });
  it("opens modules and rejects unknown addresses", () => {
    expect(resolveSlug("body-reset")).toEqual({ kind: "module", canonical: "stoffwechselbegleitung" });
    expect(resolveSlug("darm-stoffwechselbegleitung")?.canonical).toBe("darmbegleitung");
    expect(resolveSlug("gibt-es-nicht")).toBeNull();
  });
  it("redirects all retired M³ packages to the philosophy", () => {
    for (const slug of ["m3-check", "m3-sleep", "m3-routines", "m3-coaching", "m3-hold"]) {
      expect(resolveSlug(slug)).toEqual({ kind: "pillar", canonical: "mental-performance" });
    }
  });
});
