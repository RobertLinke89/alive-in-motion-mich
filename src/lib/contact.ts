import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(50),
  message: z.string().trim().min(8).max(1500),
  interest: z.enum(["orientation", "coaching"]),
  source: z.enum(["booking", "contact"]),
  privacy: z.literal(true),
  trap: z.string().max(200),
});
export type ContactInput = z.infer<typeof contactSchema>;
