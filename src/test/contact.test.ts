import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";
import { contact, modules } from "@/content/content";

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
  it("uses the owner's exact 15-minute calendar for contact and module bookings", () => {
    expect(contact.cal).toBe("https://cal.com/michel-meier/15-min-meeting");
    for (const module of modules) expect(module.bookingHref).toBe("https://cal.com/michel-meier/15-min-meeting");
    expect(new URL(contact.cal).search).toBe("");
  });
});
