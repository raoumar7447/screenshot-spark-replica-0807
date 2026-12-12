import { createFileRoute } from "@tanstack/react-router";
import { BookingCta, PageHero, Reveal, SectionHeading } from "../components/site-shell";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () => ({
    meta: [
      { title: "Our Process — VeAutomate" },
      { name: "description", content: "A clear four-step process for planning, building, launching, and supporting your software." },
      { property: "og:title", content: "Our Process — VeAutomate" },
      { property: "og:description", content: "A clear four-step process for planning, building, launching, and supporting your software." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/process" }],
  }),
});

const steps = [
  ["Discover", "Start with a free call. We learn how your team works, where time goes, and what needs to change."],
  ["Design", "Shape the scope, data model, and delivery plan before build work begins."],
  ["Build", "Work in focused steps, with weekly demos so you can see progress and give feedback."],
  ["Launch & support", "Prepare your team, hand over the work, and stay available for ongoing support."],
];

function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="A clear path forward" title="Good software starts with understanding the work." description="We keep the process direct and visible. You know what is being built, why it matters, and what comes next." />
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Four steps" title="From the first conversation to ongoing support." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, detail], index) => (
              <Reveal key={title} delay={index * 65}>
                <article className="site-card h-full rounded-2xl border border-border bg-card p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-blue/10 font-display text-sm font-semibold text-brand-blue">0{index + 1}</span>
                  <h2 className="mt-5 font-display text-xl font-semibold">{title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{detail}</p>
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