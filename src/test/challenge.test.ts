import { describe, expect, it } from "vitest";
import { challenge, challengeBlueprint } from "@/content/challenge";

describe("90-day challenge", () => {
  it("keeps the source offer at 99 euros for each of three months", () => {
    expect(challenge.price * challenge.months).toBe(297);
  });
  it.each([[2, 26], [3, 39], [4, 52]] as const)("plans %i weekly sessions as %i total sessions", (frequency, total) => {
    expect(challengeBlueprint("fatloss", frequency, "gym").sessions).toBe(total);
  });
  it("passes the chosen focus, frequency and location to WhatsApp", () => {
    const plan = challengeBlueprint("strength", 4, "home");
    const text = new URL(plan.href).searchParams.get("text");
    expect(text).toContain("Kraft & Muskulatur");
    expect(text).toContain("4×/Woche (52 Einheiten)");
    expect(text).toContain("Ort: Zuhause");
    expect(text).toContain("99 €/Monat");
    expect(plan.training).toContain("Ober-/Unterkörper-Split zuhause");
  });
});