import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookingCta, EmailBookingLink, PageHero } from "../components/site-shell";
import { BOOKING_URL, CONTACT_EMAIL } from "../lib/booking";
import { validateContactForm } from "../lib/contact-form";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — VeAutomate" },
      { name: "description", content: "Talk with VeAutomate about Salesforce, a web app, integrations, or automation." },
      { property: "og:title", content: "Contact — VeAutomate" },
      { property: "og:description", content: "Talk with VeAutomate about Salesforce, a web app, integrations, or automation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = validateContactForm(Object.fromEntries(formData.entries()));
    setStatus(result.success ? "success" : "error");
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you want to make easier." description="Share the workflow, system, or idea you have in mind. We’ll use it to start a useful conversation." />
      <section className="bg-background px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-9">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.04em]">Send us a note</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">A few details will help us understand what you need.</p>
            <p className="mt-4 rounded-xl border border-brand-blue/20 bg-brand-blue/5 px-4 py-3 text-xs leading-5 text-muted-foreground">This is a front-end demo form. It validates your details but does not send or save them yet.</p>
            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">Name <span className="text-destructive">*</span></label>
                  <input id="contact-name" name="name" autoComplete="name" required maxLength={100} className="min-h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-hidden transition placeholder:text-muted-foreground focus:border-brand-blue focus:ring-3 focus:ring-brand-blue/15" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">Email <span className="text-destructive">*</span></label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} className="min-h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-hidden transition placeholder:text-muted-foreground focus:border-brand-blue focus:ring-3 focus:ring-brand-blue/15" placeholder="you@company.com" />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-company" className="mb-2 block text-sm font-medium">Company <span className="text-muted-foreground">(optional)</span></label>
                  <input id="contact-company" name="company" autoComplete="organization" maxLength={120} className="min-h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-hidden transition placeholder:text-muted-foreground focus:border-brand-blue focus:ring-3 focus:ring-brand-blue/15" placeholder="Company name" />
                </div>
                <div>
                  <label htmlFor="contact-need" className="mb-2 block text-sm font-medium">What do you need? <span className="text-destructive">*</span></label>
                  <select id="contact-need" name="need" required defaultValue="" className="min-h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-hidden transition focus:border-brand-blue focus:ring-3 focus:ring-brand-blue/15">
                    <option value="" disabled>Choose an area</option>
                    <option>Salesforce</option><option>Web app</option><option>Integration</option><option>Automation/AI</option><option>Not sure</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="contact-budget" className="mb-2 block text-sm font-medium">Budget range <span className="text-muted-foreground">(optional)</span></label>
                <select id="contact-budget" name="budget" defaultValue="" className="min-h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-hidden transition focus:border-brand-blue focus:ring-3 focus:ring-brand-blue/15">
                  <option value="">Choose a range</option><option>Under $5,000</option><option>$5,000–$15,000</option><option>$15,000–$30,000</option><option>$30,000+</option><option>Not sure yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">What are you looking to solve? <span className="text-destructive">*</span></label>
                <textarea id="contact-message" name="message" required minLength={10} maxLength={2000} rows={5} className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm outline-hidden transition placeholder:text-muted-foreground focus:border-brand-blue focus:ring-3 focus:ring-brand-blue/15" placeholder="A little context about your workflow or project…" />
              </div>
              <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-navy transition hover:brightness-105 sm:w-auto">Validate enquiry <span aria-hidden="true">→</span></button>
              <p aria-live="polite" role={status === "error" ? "alert" : "status"} className="min-h-6 text-sm text-muted-foreground">
                {status === "success" ? "Your details look good. This demo form is not connected, so nothing has been sent." : status === "error" ? "Please check the required fields and try again." : ""}
              </p>
            </form>
          </div>
          <aside className="flex flex-col gap-5">
            <div className="rounded-3xl bg-navy p-7 text-navy-foreground sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan">Prefer to talk?</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em]">Book a free 30-minute call.</h2>
              <p className="mt-3 text-sm leading-7 text-navy-foreground/65">Tell us what your team does by hand today. We’ll talk through what a better system could look like.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-navy">Open Google Calendar <span aria-hidden="true">↗</span></a>
                <EmailBookingLink />
              </div>
              <p className="mt-4 text-xs leading-5 text-navy-foreground/55">Choose a time in Google Calendar, or open your email app with a call request already addressed to {CONTACT_EMAIL}.</p>
            </div>
            <div className="rounded-3xl border border-border bg-surface p-7 sm:p-8">
              <h2 className="font-display text-lg font-semibold">Contact details</h2>
              <a className="mt-4 inline-block text-sm text-brand-blue underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Lahore, Pakistan · Working with clients worldwide</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs text-muted-foreground"><span className="rounded-full border border-border px-3 py-1.5">LinkedIn · profile link pending</span><span className="rounded-full border border-border px-3 py-1.5">Upwork · profile link pending</span></div>
            </div>
          </aside>
        </div>
      </section>
      <BookingCta />
    </>
  );
}