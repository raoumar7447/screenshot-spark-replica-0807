import { describe, expect, it } from "vitest";

import { BOOKING_EMAIL_URL, BOOKING_URL, CONTACT_EMAIL } from "@/lib/booking";

describe("discovery call booking", () => {
  it("uses the approved Google Calendar booking link", () => {
    expect(BOOKING_URL).toBe("https://calendar.app.google/o71wLBCxwyEm7zct8");
  });

  it("addresses the email booking request to support@veautomate.com", () => {
    expect(CONTACT_EMAIL).toBe("support@veautomate.com");
    expect(BOOKING_EMAIL_URL.startsWith("mailto:support@veautomate.com?")).toBe(true);
  });

  it("pre-fills a free 30-minute call request", () => {
    const emailUrl = new URL(BOOKING_EMAIL_URL);

    expect(emailUrl.searchParams.get("subject")).toBe("Free 30-minute discovery call with VeAutomate");
    expect(emailUrl.searchParams.get("body")).toContain("I'd like to book a free 30-minute discovery call with you.");
  });
});
