import { createFileRoute } from "@tanstack/react-router";
import { BookingCta, PageHero, Reveal, SectionHeading } from "../components/site-shell";

export const Route = createFileRoute("/work")({
  component: WorkPage,
  head: () => ({
    meta: [
      { title: "Selected Work — VeAutomate" },
      { name: "description", content: "A selection of Salesforce, integration, and custom software projects delivered by VeAutomate." },
      { property: "og:title", content: "Selected Work — VeAutomate" },
      { property: "og:description", content: "A selection of Salesforce, integration, and custom software projects delivered by VeAutomate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
});

const projects = [
  ["Field service for a technician team", "Step-by-step work orders, serial-number checks, and equipment swaps in Salesforce Field Service.", "Salesforce Field Service · Apex · Flows · LWC"],
  ["Document management", "Salesforce records linked automatically to the right Google Drive and SharePoint folders.", "Apex · Microsoft Graph · Google Drive API"],
  ["Accounting & payments", "A CRM connection with QuickBooks and Authorize.Net to sync invoices and payments without manual entry.", "Apex · REST APIs · OAuth"],
  ["Duplicate detection", "Rules and tooling that stop duplicate leads and accounts at the point of entry.", "Salesforce · Apex · Validation rules"],
  ["E-commerce to CRM", "WordPress and WooCommerce customers and orders transferred into Salesforce.", "WooCommerce API · Apex · Webhooks"],
  ["Guided work orders & proposal revisions", "Versioned proposals and guided work orders for teams that need a consistent process.", "Salesforce · Screen Flows"],
  ["HubSpot integrations and CRM interfaces", "CRM interfaces and connected workflows built around HubSpot data.", "HubSpot API · Node.js"],
  ["Custom CRM & data workflows", "A CRM and data workflow built from scratch around the team's process.", "React · Django · PostgreSQL"],
];

function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Selected work" title="Practical systems for real workflows." description="A look at the kinds of Salesforce, integration, and custom software work we do. Client names are kept private." />
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Case studies" title="Built to remove the work between systems." description="Open a project to see the challenge, what we built, and the tools involved." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {projects.map(([title, detail, stack], index) => (
              <Reveal key={title} delay={(index % 4) * 45}>
                <details className="site-card group h-full rounded-2xl border border-border bg-card p-6 sm:p-7">
                  <summary className="cursor-pointer list-none">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Project {String(index + 1).padStart(2, "0")}</span>
                    <span className="mt-3 flex items-start justify-between gap-4 font-display text-lg font-semibold tracking-[-0.03em]">
                      {title}<span aria-hidden="true" className="text-brand-blue transition group-open:rotate-45">+</span>
                    </span>
                    <span className="mt-3 block text-sm leading-7 text-muted-foreground">{detail}</span>
                  </summary>
                  <div className="mt-5 border-t border-border pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">What we built</h3>
                    <p className="mt-2 text-sm leading-7 text-foreground">{detail}</p>
                    <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Stack</h3>
                    <p className="mt-2 text-sm leading-6 text-foreground">{stack}</p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BookingCta />
    </>
  );
}