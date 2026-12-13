export const BOOKING_URL = "https://calendar.app.google/9EyEg9PYsKiubTQ3A";
export const CONTACT_EMAIL = "support@veautomate.com";

const bookingSubject = "Free 30-minute discovery call with VeAutomate";
const bookingMessage = `Hi VeAutomate team,

I'd like to book a free 30-minute discovery call with you.

A suitable date and time for me:
What I'd like to discuss:

Thank you.`;

export const BOOKING_EMAIL_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(bookingSubject)}&body=${encodeURIComponent(bookingMessage)}`;
