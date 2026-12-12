import { createFileRoute } from "@tanstack/react-router";
import { BookingCta, PageHero, Reveal, SectionHeading } from "../components/site-shell";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — VeAutomate" },
      { name: "description", content: "Meet VeAutomate, a Lahore-based team of Salesforce and full-stack engineers building systems that remove manual work." },
      { property: "og:title", content: "About — VeAutomate" },
      { property: "og:description", content: "Meet VeAutomate, a Lahore-based team of Salesforce and full-stack engineers building systems that remove manual work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const values = [
  ["Clarity", "Explain the plan in plain language. Make the next step easy to see."],
  ["Ownership", "Stay close to the work and take responsibility for the details."],
  ["Clean data", "Build on data people can trust, so reporting and automation have a solid base."],
  ["Direct communication", "Talk to the engineers doing the work and keep feedback moving."],
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About VeAutomate" title="A Lahore team building systems that give time back." description="We are a team of Salesforce and full-stack engineers who build practical software around the way businesses work. We partner with teams across the US, UK, Europe, and Australia." />
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our story" title="Less manual work. More room for the work that matters." description="VeAutomate brings CRM, web development, integrations, and automation together under one engineering team. We start by understanding the process, then build the system to support it." />
          </div>
          <div>
            <SectionHeading eyebrow="What guides us" title="The way we work matters." />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {values.map(([title, detail], index) => (
                <Reveal key={title} delay={index * 45}>
                  <article className="site-card h-full rounded-2xl border border-border bg-surface p-5">
                    <h3 className="font-display font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="The people behind the work" title="Direct access to the people building your system." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold">Abdul Akhir</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Lead Salesforce & Full-Stack Developer · CRM consultant</p>
              <p className="mt-4 text-xs font-medium text-brand-blue">Salesforce · HubSpot · React · Django</p>
            </article>
            <article className="rounded-2xl border border-dashed border-border bg-card/60 p-6"><p className="text-sm text-muted-foreground">[Team member — add later]</p></article>
            <article className="rounded-2xl border border-dashed border-border bg-card/60 p-6"><p className="text-sm text-muted-foreground">[Team member — add later]</p></article>
          </div>
        </div>
      </section>
      <BookingCta />
    </>
  );
}