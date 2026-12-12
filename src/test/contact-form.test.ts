import { describe, expect, it } from "vitest";

import { validateContactForm } from "@/lib/contact-form";

describe("contact form validation", () => {
  it("rejects missing required details", () => {
    expect(validateContactForm({}).success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = validateContactForm({
      name: "Amina",
      email: "not-an-email",
      company: "",
      need: "Salesforce",
      budget: "",
      message: "We need help with our org.",
    });

    expect(result.success).toBe(false);
  });

  it("accepts a complete enquiry with optional fields left blank", () => {
    const result = validateContactForm({
      name: "Amina",
      email: "amina@example.com",
      company: "",
      need: "Salesforce",
      budget: "",
      message: "We need help with our Salesforce org.",
    });

    expect(result.success).toBe(true);
  });
});