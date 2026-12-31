import { describe, expect, it } from "vitest";
import { challenge, challengeBlueprint, challengeRegistration } from "@/content/challenge";

describe("90-day challenge", () => {
  it("keeps the source offer at 99 euros for each of three months", () => {
    expect(challenge.price * challenge.months).toBe(297);
  });
  it.each([[2, 26], [3, 39], [4, 52]] as const)("plans %i weekly sessions as %i total sessions", (frequency, total) => {
    expect(challengeBlueprint("fatloss", frequency, "gym").sessions).toBe(total);
  });
  it("books the challenge and blueprint through the same 15-minute calendar", () => {
    const plan = challengeBlueprint("strength", 4, "home");
    expect(plan.href).toBe("https://cal.com/michel-meier/15-min-meeting");
    expect(challengeRegistration).toBe("https://cal.com/michel-meier/15-min-meeting");
    expect(plan.training).toContain("Ober-/Unterkörper-Split zuhause");
  });
});
