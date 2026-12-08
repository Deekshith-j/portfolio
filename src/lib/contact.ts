import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email.")),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(3000, "Use 3,000 characters or fewer."),
  website: z.string().max(200).optional(),
});

export type Contact = z.infer<typeof contactSchema>;
