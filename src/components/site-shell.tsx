import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Menu, X } from "lucide-react";
import { BOOKING_EMAIL_URL, BOOKING_URL, CONTACT_EMAIL } from "../lib/booking";

const navigation = [
  { label: "Services", to: "/services" },
  { label: "Salesforce", to: "/salesforce" },
  { label: "Work", to: "/work" },
  { label: "Process", to: "/process" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="VeAutomate">
      <svg aria-hidden="true" viewBox="0 0 36 36" className="size-9 shrink-0">
        <defs>
          <linearGradient id="ve-mark-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--brand-blue)" />
            <stop offset="100%" stopColor="var(--brand-cyan)" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="34" height="34" rx="11" fill="var(--navy-foreground)" fillOpacity="0.08" stroke="var(--navy-foreground)" strokeOpacity="0.16" />
        <path d="M8 11.5 15.5 25l5-8.2 7.5 7.7" fill="none" stroke="url(#ve-mark-gradient)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.8" />
        <circle cx="8" cy="11.5" r="2.3" fill="var(--brand-blue)" />
        <circle cx="28" cy="24.5" r="2.3" fill="var(--brand-cyan)" />
      </svg>
      <span className="font-display text-[1.05rem] font-semibold tracking-[-0.06em]">
        <span className="text-navy-foreground">Ve</span>
        <span className="text-brand-gradient">Automate</span>
      </span>
    </span>
  );
}

function BookingLink({ children = "Book a free call", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-navy shadow-lg shadow-brand-blue/15 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-offset-4 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </a>
  );
}

export function EmailBookingLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={BOOKING_EMAIL_URL}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-navy-foreground/20 px-5 py-3 text-sm font-semibold text-navy-foreground transition hover:bg-navy-foreground/10 focus-visible:outline-offset-4 ${className}`}
    >
      <Mail aria-hidden="true" className="size-4" />
      Email a call request
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50 text-navy-foreground">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link to="/" aria-label="VeAutomate home" onClick={() => setMenuOpen(false)}>
          <Wordmark />
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[0.82rem] font-medium text-navy-foreground/72 transition hover:text-navy-foreground focus-visible:rounded-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <BookingLink className="min-h-10 rounded-lg px-4 py-2 text-xs" />
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-navy-foreground/20 text-navy-foreground transition hover:bg-navy-foreground/10 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-primary-navigation" aria-label="Mobile navigation" className="border-t border-navy-foreground/10 px-5 pb-5 pt-3 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-navy-foreground/80 transition hover:bg-navy-foreground/10 hover:text-navy-foreground"
              >
                {item.label}
              </Link>
            ))}
            <BookingLink className="mt-3 w-full" />
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_.8fr_.8fr_1fr] lg:gap-10 lg:py-16">
        <div className="max-w-sm">
          <Link to="/" aria-label="VeAutomate home"><Wordmark /></Link>
          <p className="mt-5 text-sm leading-7 text-navy-foreground/65">
            Salesforce and software that take the manual work out of your day.
          </p>
          <p className="mt-5 text-xs font-medium text-navy-foreground/55">
            Lahore, Pakistan · Working with clients worldwide
          </p>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-normal">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm text-navy-foreground/65">
            {navigation.map((item) => (
              <li key={item.to}><Link className="transition hover:text-navy-foreground" to={item.to}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-normal">Services</h2>
          <ul className="mt-4 space-y-3 text-sm text-navy-foreground/65">
            <li><Link className="transition hover:text-navy-foreground" to="/salesforce">Salesforce</Link></li>
            <li><Link className="transition hover:text-navy-foreground" to="/services">Full-stack development</Link></li>
            <li><Link className="transition hover:text-navy-foreground" to="/services">Integrations & APIs</Link></li>
            <li><Link className="transition hover:text-navy-foreground" to="/services">Automation & AI</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-normal">Talk to us</h2>
          <a className="mt-4 inline-block text-sm text-navy-foreground/75 transition hover:text-navy-foreground" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-navy-foreground/60">
            <span className="rounded-full border border-navy-foreground/15 px-3 py-1.5">LinkedIn · profile link pending</span>
            <span className="rounded-full border border-navy-foreground/15 px-3 py-1.5">Upwork · profile link pending</span>
          </div>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-navy-foreground/45 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
          <span>© VeAutomate. All rights reserved.</span>
          <span>Built with clarity, care, and clean systems.</span>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-44 size-[30rem] rounded-full bg-brand-blue/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 left-1/4 size-[24rem] rounded-full bg-brand-cyan/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-[-0.055em] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-navy-foreground/70 sm:text-lg sm:leading-8">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.19em] ${light ? "text-brand-cyan" : "text-brand-blue"}`}>{eyebrow}</p>
      <h2 className={`text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl ${light ? "text-navy-foreground" : "text-foreground"}`}>{title}</h2>
      {description && <p className={`mt-4 max-w-2xl text-base leading-7 ${light ? "text-navy-foreground/65" : "text-muted-foreground"}`}>{description}</p>}
    </div>
  );
}

export function BookingCta({ home = false }: { home?: boolean }) {
  return (
    <section className="bg-navy px-5 py-16 text-navy-foreground sm:px-8 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl border border-navy-foreground/10 bg-navy-foreground/[0.035] p-7 sm:p-10 lg:flex-row lg:items-center lg:p-12">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.19em] text-brand-cyan">Start a conversation</p>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
            {home ? "Tell us what you do by hand today." : "Ready for software that works harder?"}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-navy-foreground/65">
            {home ? "We'll show you what it looks like automated." : "Bring us the workflow that slows your team down. We’ll talk through a practical next step."}
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
          <BookingLink>Book on Google Calendar</BookingLink>
          <EmailBookingLink />
        </div>
      </div>
    </section>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    setArmed(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -5% 0px", threshold: 0.08 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`${armed ? "reveal-pending" : ""} ${visible ? "reveal-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function OutlineLink({ to, children }: { to: "/work" | "/services" | "/salesforce" | "/process" | "/about" | "/contact"; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-brand-blue/40 hover:bg-surface">
      {children}<ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}