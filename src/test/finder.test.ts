import { describe, expect, it } from "vitest";
import { modules, pillars } from "@/content/content";
import { checkAnswer, finderOptions } from "@/lib/finder";

describe("Bewegungsfinder", () => {
  it("can recommend every pillar and every module", () => {
    expect(finderOptions.map((o) => o.slug).sort()).toEqual([...pillars.map((p) => p.slug), ...modules.map((m) => m.slug)].sort());
  });

  it("rejects a recommendation for a page that does not exist", () => {
    expect(checkAnswer({ slug: "yoga-retreat", reason: "Passt.", firstStep: "Los.", alternative: "none" })).toBeNull();
  });

  it("keeps a second suggestion only when it exists and differs", () => {
    const base = { slug: "schmerzfrei", reason: "Passt.", firstStep: "Los." };
    expect(checkAnswer({ ...base, alternative: "movement" })?.alternative).toBe("movement");
    expect(checkAnswer({ ...base, alternative: "none" })?.alternative).toBeNull();
    expect(checkAnswer({ ...base, alternative: "schmerzfrei" })?.alternative).toBeNull();
  });
});
