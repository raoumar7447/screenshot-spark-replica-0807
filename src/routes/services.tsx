import { createFileRoute } from "@tanstack/react-router";
import { BookingCta, PageHero, Reveal, SectionHeading } from "../components/site-shell";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Services — VeAutomate" },
      { name: "description", content: "Salesforce, full-stack software, integrations, and automation services from VeAutomate." },
      { property: "og:title", content: "Services — VeAutomate" },
      { property: "og:description", content: "Salesforce, full-stack software, integrations, and automation services from VeAutomate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

const services = [
  ["Salesforce development & consulting", "Org setup, Sales Cloud, Field Service, Apex, Lightning Web Components, Flows, data migration, reports, and ongoing support."],
  ["Full-stack web apps & portals", "Customer portals, internal tools, custom CRMs, and dashboards using React, TypeScript, Node.js, Django, PHP, and relational data stores."],
  ["Integrations & APIs", "REST APIs, OAuth, and webhooks that connect Salesforce or HubSpot with finance, payments, messaging, files, calendars, and e-commerce."],
  ["Automation & AI", "Practical jobs, reminders, invoice flows, and AI-assisted tools, with cloud and delivery automation where it fits."],
  ["CRM planning & data cleanup", "Process mapping, data-model design, deduplication, and careful migration from spreadsheets or another CRM."],
];

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="What we do" title="Software that fits the way your team works." description="From a Salesforce org that needs care to a custom portal or a set of systems that need to talk, we build practical tools around your real workflow." />
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Our services" title="One engineering team, from plan to support." description="Choose a focused engagement or bring us the whole workflow. We’ll shape the work around what your team needs." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {services.map(([title, detail], index) => (
              <Reveal key={title} delay={index * 55} className={index === services.length - 1 ? "md:col-span-2" : ""}>
                <article className="site-card h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">0{index + 1}</span>
                  <h2 className="mt-4 font-display text-xl font-semibold tracking-[-0.04em]">{title}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BookingCta />
    </>
  );
}