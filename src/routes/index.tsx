import { ArrowDownRight, ArrowRight, Boxes, Cable, Code2, Database, Workflow } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { BookingCta, OutlineLink, Reveal, SectionHeading } from "../components/site-shell";
import { BOOKING_URL } from "../lib/booking";
import { SystemsMap } from "../components/systems-map";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "VeAutomate — Salesforce, Software & Automation" },
      { name: "description", content: "VeAutomate designs, builds, and connects Salesforce and custom software, so teams can stop doing by hand what a system should do." },
      { property: "og:title", content: "VeAutomate — Salesforce, Software & Automation" },
      { property: "og:description", content: "Salesforce, custom software, integrations, and automation built around the way your team works." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const platforms = [
  "Salesforce", "HubSpot", "QuickBooks", "Stripe", "Twilio", "Google Workspace",
  "SharePoint", "Slack", "Zapier", "AWS", "Azure",
];

const services = [
  {
    title: "Salesforce development & consulting",
    description: "Implementation, Apex, Lightning Web Components, Flows, data work, and ongoing support.",
    icon: Boxes,
    to: "/salesforce" as const,
  },
  {
    title: "Full-stack web apps & portals",
    description: "Customer portals, internal tools, custom CRMs, and dashboards built around real work.",
    icon: Code2,
    to: "/services" as const,
  },
  {
    title: "Integrations & APIs",
    description: "Connect the platforms your team relies on with dependable data flows and clear ownership.",
    icon: Cable,
    to: "/services" as const,
  },
  {
    title: "Automation & AI",
    description: "Reduce repetitive jobs with practical automation and AI tools that fit the process.",
    icon: Workflow,
    to: "/services" as const,
  },
];

const reasons = [
  ["Salesforce depth", "Build and improve Apex, Lightning Web Components, and Flows with care."],
  ["One team across systems", "Bring the CRM and the web app together without splitting ownership."],
  ["Clean data first", "Give reporting and automation a dependable foundation to work from."],
  ["Direct engineering access", "Talk with the people designing and building your system."],
];

const featuredWork = [
  {
    title: "Field service for a technician team",
    description: "Guided work orders, serial-number checks, and equipment swaps in Salesforce Field Service.",
    stack: "Salesforce Field Service · Apex · Flows · LWC",
  },
  {
    title: "Documents connected to customer records",
    description: "Salesforce records linked automatically to the right Google Drive and SharePoint folders.",
    stack: "Apex · Microsoft Graph · Google Drive API",
  },
  {
    title: "Invoices and payments in sync",
    description: "A CRM connection with QuickBooks and Authorize.Net to reduce manual invoice entry.",
    stack: "Apex · REST APIs · OAuth",
  },
];

const steps = [
  ["01", "Discover", "Understand the workflow and what needs to change."],
  ["02", "Design", "Agree the scope, data model, and a clear plan."],
  ["03", "Build", "Work in focused steps, with weekly demos and feedback."],
  ["04", "Launch & support", "Train your team, hand over the work, and keep improving."],
];

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 size-[34rem] rounded-full bg-brand-blue/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-1/4 size-[26rem] rounded-full bg-brand-cyan/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:min-h-[42rem] lg:grid-cols-[1.03fr_.97fr] lg:gap-4 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">Salesforce · Software · Automation</p>
            <h1 className="font-display text-[2.8rem] font-semibold leading-[1.08] tracking-[-0.06em] sm:text-6xl lg:text-[4.25rem]">
              Salesforce, built right. <span className="text-brand-gradient">Software that runs itself.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-navy-foreground/70 sm:text-lg sm:leading-8">
              VeAutomate designs, builds, and connects Salesforce and custom software, so your team stops doing by hand what a system should do.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-navy shadow-lg shadow-brand-blue/15 transition hover:-translate-y-0.5 hover:shadow-xl">
                Book a free 30-minute call <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <Link to="/work" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-navy-foreground/20 px-5 py-3 text-sm font-semibold text-navy-foreground transition hover:bg-navy-foreground/10">
                See our work <ArrowDownRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <p className="mt-7 text-xs font-medium text-navy-foreground/55">Lahore, Pakistan <span aria-hidden="true">·</span> Working with clients worldwide</p>
          </div>
          <div className="relative mx-auto w-full max-w-[36rem] lg:-mr-4">
            <SystemsMap />
          </div>
        </div>
      </section>

      <section aria-label="Platforms we work with" className="border-b border-border bg-surface px-5 py-7 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-center text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Systems we connect</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-5">
            {platforms.map((platform) => (
              <li key={platform} className="rounded-full border border-border/80 bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm">{platform}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="What we do" title="One team for the systems your work depends on." description="Choose a focused service or bring us the whole workflow. We build practical tools around how your team works today." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ title, description, icon: Icon, to }, index) => (
              <Reveal key={title} delay={index * 50}>
                <Link to={to} className="site-card group block h-full rounded-2xl border border-border bg-card p-6 focus-visible:outline-offset-4">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-blue/8 text-brand-blue"><Icon aria-hidden="true" className="size-5" /></span>
                  <h2 className="mt-5 font-display text-lg font-semibold leading-snug tracking-[-0.04em]">{title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">Explore service <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Why VeAutomate" title="Good systems make the work feel lighter." description="We bring CRM, software, and automation together, with direct communication from the people doing the work." />
            <div className="mt-7"><OutlineLink to="/about">Meet VeAutomate</OutlineLink></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {reasons.map(([title, detail], index) => (
              <Reveal key={title} delay={index * 45}>
                <article className="site-card h-full rounded-2xl border border-border bg-background p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-blue">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.035em]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Selected work" title="Practical systems for real workflows." description="A few examples of the Salesforce, integration, and custom software work we do. Client names stay private." />
            <div className="shrink-0"><OutlineLink to="/work">See all work</OutlineLink></div>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {featuredWork.map(({ title, description, stack }, index) => (
              <Reveal key={title} delay={index * 55}>
                <Link to="/work" className="site-card group block h-full rounded-2xl border border-border bg-card p-6 sm:p-7">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-navy text-brand-cyan"><Database aria-hidden="true" className="size-5" /></span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">Project snapshot</p>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.04em]">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
                  <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">{stack}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">View project details <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-5 py-16 text-navy-foreground sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="A clear process" title="Know what happens next." description="We keep the work understandable, visible, and grounded in your team's priorities." light />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, detail], index) => (
              <Reveal key={number} delay={index * 50}>
                <li className="h-full rounded-2xl border border-navy-foreground/12 bg-navy-foreground/[0.035] p-6">
                  <span className="text-xs font-semibold tracking-[0.14em] text-brand-cyan">{number}</span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.035em]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-navy-foreground/65">{detail}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-8"><Link to="/process" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-navy-foreground/20 px-5 py-3 text-sm font-semibold text-navy-foreground transition hover:bg-navy-foreground/10">See how we work <ArrowRight aria-hidden="true" className="size-4" /></Link></div>
        </div>
      </section>

      <BookingCta home />
    </>
  );
}
