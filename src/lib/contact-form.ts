import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(254, "Email is too long"),
  company: z.string().trim().max(120, "Company name is too long"),
  need: z.enum(["Salesforce", "Web app", "Integration", "Automation/AI", "Not sure"], {
    error: "Choose what you need",
  }),
  budget: z.enum(["", "Under $5,000", "$5,000–$15,000", "$15,000–$30,000", "$30,000+", "Not sure yet"]),
  message: z.string().trim().min(10, "Add a little more detail").max(2000, "Message is too long"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function validateContactForm(values: unknown) {
  return contactFormSchema.safeParse(values);
}