import { createFileRoute } from "@tanstack/react-router";
import { BookingCta, PageHero, Reveal, SectionHeading } from "../components/site-shell";

export const Route = createFileRoute("/salesforce")({
  component: SalesforcePage,
  head: () => ({
    meta: [
      { title: "Salesforce Services — VeAutomate" },
      { name: "description", content: "Salesforce implementation, customisation, integrations, data quality, migration, and managed support." },
      { property: "og:title", content: "Salesforce Services — VeAutomate" },
      { property: "og:description", content: "Salesforce implementation, customisation, integrations, data quality, migration, and managed support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/salesforce" }],
  }),
});

const offerings = [
  ["Implementation", "Plan the org, shape the data model, configure Sales Cloud or Field Service, and migrate the information your team relies on."],
  ["Customisation", "Build business logic with Apex, Batch Apex, SOQL, Lightning Web Components, Screen Flows, validation rules, and the tools that fit the job."],
  ["Field Service", "Guide technicians through work orders, serial-number checks, equipment swaps, and the steps that need to happen in the field."],
  ["Integrations", "Connect Salesforce to accounting, payments, messaging, documents, calendars, e-commerce, and the rest of your stack."],
  ["Data quality & migration", "Set up duplicate detection, clean records, and move data from spreadsheets, WordPress, WooCommerce, or another CRM."],
  ["Managed support", "Get ongoing administration, improvements, reports, dashboards, and a technical partner who understands your org."],
];

function SalesforcePage() {
  return (
    <>
      <PageHero eyebrow="Salesforce, end to end" title="Your Salesforce, built around your business." description="We take ownership from strategy and data through custom development, integrations, launch, and ongoing support. Bring us a new build or an org that feels stuck." />
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="One platform, handled properly" title="The pieces work better when they work together." description="A clear data model, thoughtful automation, and the right integrations make Salesforce useful beyond the CRM screen." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map(([title, detail], index) => (
              <Reveal key={title} delay={index * 45}>
                <article className="site-card h-full rounded-2xl border border-border bg-card p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">0{index + 1}</span>
                  <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl rounded-3xl border border-border bg-card p-7 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blue">Already on Salesforce?</p>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">If your org feels stuck, start with a health check.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">We’ll look at your setup, data, automation, and integrations, then help you see what is getting in the way and what to tackle first.</p>
        </div>
      </section>
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Common questions" title="A few things teams ask first." />
          <div className="mt-8 divide-y divide-border border-y border-border">
            <details className="faq-row py-5"><summary className="flex items-center justify-between gap-5 font-semibold">How long does a Salesforce project take?<span aria-hidden="true" className="faq-chevron text-brand-blue">⌄</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">It depends on the scope, data, integrations, and decisions involved. We map the workflow first, then agree on a clear plan before build work begins.</p></details>
            <details className="faq-row py-5"><summary className="flex items-center justify-between gap-5 font-semibold">Do you work in our time zone?<span aria-hidden="true" className="faq-chevron text-brand-blue">⌄</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">We are based in Lahore and work with clients in the US, UK, Europe, and Australia. We coordinate meeting times around the project team.</p></details>
            <details className="faq-row py-5"><summary className="flex items-center justify-between gap-5 font-semibold">Can you take over an existing org?<span aria-hidden="true" className="faq-chevron text-brand-blue">⌄</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">Yes. We can review the current setup, understand the data and automation, and agree on a safe path for improvements or ongoing support.</p></details>
            <details className="faq-row py-5"><summary className="flex items-center justify-between gap-5 font-semibold">How do you price the work?<span aria-hidden="true" className="faq-chevron text-brand-blue">⌄</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">We first understand the workflow and scope. The next step is a clear plan and pricing proposal for the work discussed.</p></details>
          </div>
        </div>
      </section>
      <BookingCta />
    </>
  );
}