import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";
import { finderWhatsApp } from "@/lib/finder";

const valid = { name: "Test Person", email: "test@example.com", phone: "", message: "Ich möchte mehr bewegen.", interest: "orientation", source: "booking", privacy: true, trap: "" };
describe("Kontaktanfragen", () => {
  it("requires the privacy acknowledgement before saving", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, privacy: false }).success).toBe(false);
  });
  it("requires a valid reply email and meaningful message", () => {
    expect(contactSchema.safeParse({ ...valid, email: "broken" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
  it("permits individual enquiries without a phone number", () => {
    expect(contactSchema.parse(valid).phone).toBe("");
    expect(contactSchema.parse({ ...valid, interest: "coaching" }).interest).toBe("coaching");
  });
  it("includes the submitted goal and recommended offer in WhatsApp", () => {
    const url = new URL(finderWhatsApp("  Ich will stärker werden.  ", "M² Training & Coaching"));
    expect(url.hostname).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain("Mein Ziel: Ich will stärker werden.");
    expect(url.searchParams.get("text")).toContain("Empfehlung: M² Training & Coaching");
  });
});
