import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id, name: data.name, email: data.email, phone: data.phone,
      message: data.message, interest: data.interest, source: data.source, is_spam: Boolean(data.trap),
    });
    if (error) {
      console.error("Contact submission failed", error.code);
      return { ok: false as const };
    }
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner({
        subject: "Neue M³ Kontaktanfrage",
        text: `Name: ${data.name}\nE-Mail: ${data.email}\nTelefon: ${data.phone || "Nicht angegeben"}\nInteresse: ${data.interest === "orientation" ? "Kostenloses Erstgespräch" : "1:1 Begleitung"}\n\n${data.message}`,
        replyTo: data.email,
      }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` });
    }
    return { ok: true as const };
  });
