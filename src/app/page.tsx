import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Mail, Phone } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { HeroStage } from "@/components/HeroStage";
import { Reveal } from "@/components/MotionPrimitives";
import { WorkflowStage } from "@/components/WorkflowStage";
import { BRAND, DIVISIONS, PHILOSOPHY_PILLARS } from "@/data/brand";
import { SELECTED_WORK } from "@/data/work";

const HOME_DESCRIPTION =
  "Learn · Create · Celebrate. Invytra unites personalized 1:1 tutoring (Invytra Learning), custom software and websites (Invytra Projects), and interactive digital event experiences (Invytra Events).";

export const metadata: Metadata = {
  title: "INVYTRA — Build a Brighter Tomorrow",
  description: HOME_DESCRIPTION,
  alternates: { canonical: BRAND.domain },
  openGraph: {
    url: BRAND.domain,
    title: "INVYTRA — Build a Brighter Tomorrow",
    description: HOME_DESCRIPTION,
  },
  twitter: {
    title: "INVYTRA — Build a Brighter Tomorrow",
    description: HOME_DESCRIPTION,
  },
};

const OVERSIZED_SHOWCASE = [
  {
    num: "01",
    eyebrow: "01 · LEARN — INVYTRA LEARNING",
    title: "Making education genuinely personal",
    body: "Live one-to-one online tutoring and STEM mentorship adapted to how each learner thinks—matching school syllabi, exam timelines, and individual pace without batch pressure.",
    href: "/learning",
    cta: "Explore Invytra Learning",
    imagePath: DIVISIONS[0].imagePath,
    imageAlt: DIVISIONS[0].imageAlt,
    reverse: false,
  },
  {
    num: "02",
    eyebrow: "02 · CREATE — INVYTRA PROJECTS",
    title: "Turning ideas into digital products",
    body: "Custom websites, full-stack web and mobile apps, and structured capstone software builds—delivered with clean architecture, documentation, and hands-on walkthroughs.",
    href: "/projects",
    cta: "Explore Invytra Projects",
    imagePath: DIVISIONS[1].imagePath,
    imageAlt: DIVISIONS[1].imageAlt,
    reverse: true,
  },
  {
    num: "03",
    eyebrow: "03 · CELEBRATE — INVYTRA EVENTS",
    title: "Creating memorable digital experiences",
    body: "Bespoke digital invitations and celebration websites combining multi-ceremony timelines, venue maps, curated galleries, and real-time guest RSVP tracking.",
    href: "/events",
    cta: "Explore Invytra Events",
    imagePath: DIVISIONS[2].imagePath,
    imageAlt: DIVISIONS[2].imageAlt,
    reverse: false,
  },
  {
    num: "04",
    eyebrow: "04 · PRODUCT OF INVYTRA",
    title: "Azhumathi Mayam — University Study & GPA Hub",
    body: "An independent web platform built by Invytra giving university students organized notes, syllabus PDFs, previous question papers, and instant SGPA/CGPA calculators.",
    href: "/work#azhumathi-mayam-platform",
    cta: "Inspect Invytra Products",
    imagePath: SELECTED_WORK[0].imagePath,
    imageAlt: SELECTED_WORK[0].imageAlt,
    reverse: true,
  },
];

const OPERATES_CARDS = [
  {
    num: "01",
    title: PHILOSOPHY_PILLARS[0].title,
    body: PHILOSOPHY_PILLARS[0].body,
    imagePath: "/images/hero-editorial.jpg",
    imageAlt: "Warm ivory travertine and charcoal architectural still life",
    badgeClass: "bg-burnt-orange text-soft-white",
  },
  {
    num: "02",
    title: PHILOSOPHY_PILLARS[1].title,
    body: PHILOSOPHY_PILLARS[1].body,
    imagePath: "/images/division-projects.jpg",
    imageAlt: "Software engineering desk and architectural monitor",
    badgeClass: "bg-deep-brown text-warm-ivory",
  },
  {
    num: "03",
    title: PHILOSOPHY_PILLARS[2].title,
    body: PHILOSOPHY_PILLARS[2].body,
    imagePath: "/images/division-learning.jpg",
    imageAlt: "Sunlit one-to-one online learning study table",
    badgeClass: "bg-charcoal text-soft-white",
  },
  {
    num: "04",
    title: "Celebrated without clutter.",
    body: "From interactive invitations to software launches, every touchpoint is tested on real phones so guests and users experience zero friction.",
    imagePath: "/images/division-events.jpg",
    imageAlt: "Warm ivory stationery and digital invitation craft",
    badgeClass: "bg-burnt-orange text-soft-white",
  },
];

const FAQS = [
  {
    q: "How do I know which Invytra division fits what I need?",
    a: "Invytra follows three distinct focus areas—Learn, Create, and Celebrate. Choose Invytra Learning for 1:1 online tutoring and STEM mentorship, Invytra Projects for websites, apps, and software engineering, or Invytra Events for bespoke digital invitations and guest RSVP hubs.",
  },
  {
    q: "Is Azhumathi Mayam part of Invytra Learning?",
    a: "No. Azhumathi Mayam (azhumathimayam.invytra.in) is an independent educational web product built and maintained by Invytra for university students. Invytra Learning is our dedicated 1:1 live online tutoring and mentorship division.",
  },
  {
    q: "Do clients receive full ownership of code and event websites?",
    a: "Yes. Upon completing agreed payment milestones, clients receive full ownership of their project deliverables—including source code, architecture documentation, and setup guides for Projects, or live custom links for Events.",
  },
  {
    q: "How does Invytra handle academic software and capstone projects?",
    a: "We never hand over an unexplained archive. Every academic build is structured cleanly and paired with architecture diagrams, setup instructions, and a personal walkthrough so you genuinely understand the implementation and can defend it confidently.",
  },
  {
    q: "How quickly can we begin after sending an enquiry?",
    a: "Most enquiries receive a direct reply via email or WhatsApp with clear next steps—confirming scope, schedule, and deliverables in writing before any work starts.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 01: ANIMATED PAPAYA-STYLE HERO STAGE */}
      <HeroStage />

      {/* SECTION 02: ANIMATED HOW IT WORKS STAGE */}
      <WorkflowStage />

      {/* SECTION 03: LEARN · CREATE · CELEBRATE + AZHUMATHI PRODUCT (Shown ONCE in full oversized focus) */}
      <section
        id="divisions-showcase"
        aria-labelledby="oversized-heading"
        className="border-b border-warm-grey bg-soft-white"
      >
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-8 sm:pb-8 sm:pt-16 lg:pb-10 lg:pt-24">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-burnt-orange">
            Ecosystem &mdash; {BRAND.motto}
          </span>
          <h2
            id="oversized-heading"
            className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight leading-[1.15] text-charcoal sm:text-5xl"
          >
            {BRAND.mottoTitleCase}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            Three specialized divisions plus our standalone student web
            product—each built with its own dedicated page and craft.
          </p>
        </div>

        <div className="border-t border-warm-grey">
          {OVERSIZED_SHOWCASE.map((row) => (
            <article
              key={row.num}
              className="relative overflow-hidden border-b border-warm-grey"
            >
              <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-5 py-10 sm:px-8 lg:min-h-[26rem] lg:grid-cols-12 lg:gap-8 lg:py-20">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-5 top-7 select-none font-display text-[3.5rem] font-bold leading-[0.75] tracking-[-0.08em] text-deep-brown/[0.06] opacity-55 sm:top-4 sm:text-[6rem] lg:top-1/2 lg:-translate-y-1/2 lg:text-[14rem] lg:opacity-100 ${
                    row.reverse ? "lg:right-8" : "lg:right-auto lg:left-8"
                  }`}
                >
                  {row.num}
                </div>

                <div
                  className={`relative z-10 pr-14 lg:col-span-5 lg:pr-0 ${
                    row.reverse
                      ? "lg:col-start-8 lg:order-2"
                      : "lg:col-start-2 lg:order-1"
                  }`}
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-orange">
                    {row.eyebrow}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-charcoal sm:text-3xl">
                    {row.title}
                  </h3>
                  <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {row.body}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={row.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal transition-colors hover:text-burnt-orange"
                    >
                      <span>{row.cta}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div
                  className={`oversized-perspective relative z-10 lg:col-span-6 ${
                    row.reverse
                      ? "oversized-perspective--reverse lg:col-start-1 lg:order-1"
                      : "lg:col-start-7 lg:order-2"
                  }`}
                >
                  <div className="oversized-perspective__card overflow-hidden rounded-2xl border border-charcoal/10 bg-soft-white shadow-[0_1px_2px_rgba(37,37,37,0.06),0_12px_28px_-10px_rgba(37,37,37,0.16)]">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={row.imagePath}
                        alt={row.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 04: OUR PHILOSOPHY — 4-CARD CORNER-BADGED GRID */}
      <section
        aria-labelledby="operates-heading"
        className="sawtooth-top bg-warm-ivory/60 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-burnt-orange">
              Why Invytra
            </span>
            <h2
              id="operates-heading"
              className="mt-3 max-w-4xl font-display text-3xl font-semibold tracking-tight leading-[1.08] sm:text-5xl"
            >
              <span className="block text-muted">
                Substance over spectacle.
              </span>
              <span className="block text-charcoal">
                Craft designed to endure beyond launch day.
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
              Instead of chasing temporary trends or inflated promises, Invytra
              builds thoughtful systems and learning experiences shaped around
              real people.
            </p>
          </div>

          <Reveal>
            <div className="mt-10 -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {OPERATES_CARDS.map((card) => (
                <article
                  key={card.num}
                  className="relative flex w-[78vw] max-w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-warm-grey bg-soft-white shadow-[0_14px_30px_-24px_rgba(37,37,37,0.22)] sm:h-full sm:w-auto sm:max-w-none sm:shrink"
                >
                  <span
                    className={`absolute left-0 top-0 z-10 grid h-7 min-w-11 place-items-center rounded-br-lg px-2.5 font-mono text-[11px] font-semibold ${card.badgeClass}`}
                  >
                    {card.num}
                  </span>

                  <div className="relative aspect-[16/10] sm:aspect-[1.32] w-full overflow-hidden border-b border-warm-grey bg-warm-ivory">
                    <Image
                      src={card.imagePath}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[17px] font-semibold leading-snug text-charcoal">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {card.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <div className="mt-7 inline-flex items-center gap-3">
            <span aria-hidden="true" className="grid grid-cols-3 gap-[3px]">
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-[3px] w-[3px] rounded-full ${
                    i % 3 === 0
                      ? "bg-charcoal"
                      : i % 3 === 1
                      ? "bg-burnt-orange"
                      : "bg-deep-brown"
                  }`}
                />
              ))}
            </span>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-charcoal transition-colors hover:text-burnt-orange"
            >
              <span>Read more about Invytra</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 05: STICKY FAQ SPLIT + DIRECT CONTACT CARD */}
      <section
        id="faq"
        aria-labelledby="homepage-faq-heading"
        className="border-t border-warm-grey bg-soft-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-burnt-orange">
              FAQ
            </span>
            <h2
              id="homepage-faq-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight leading-tight text-charcoal sm:text-5xl"
            >
              Questions people ask before starting.
            </h2>
            <p className="mt-4 text-muted">
              Common questions across our three divisions. Don&apos;t see yours?{" "}
              <Link
                href="/contact"
                className="font-medium text-burnt-orange underline underline-offset-4 hover:text-deep-brown"
              >
                Ask us directly
              </Link>
              .
            </p>

            <Link
              href="/contact"
              className="group mt-7 flex w-full items-center gap-3.5 rounded-xl border border-warm-grey bg-warm-ivory/65 py-3 pl-3 pr-4 transition-colors hover:border-burnt-orange/50 sm:mt-8 sm:inline-flex sm:w-auto sm:gap-4 sm:pr-5"
            >
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-black">
                <Image
                  src={BRAND.logoPath}
                  alt="Invytra"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </span>
              <span>
                <span className="block text-sm font-semibold text-charcoal">
                  Direct Founder &amp; Team Support
                </span>
                <span className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Mail
                      className="h-3 w-3 text-burnt-orange"
                      aria-hidden="true"
                    />
                    {BRAND.email}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone
                      className="h-3 w-3 text-burnt-orange"
                      aria-hidden="true"
                    />
                    {BRAND.phoneDisplay}
                  </span>
                </span>
              </span>
            </Link>
          </div>

          <div className="divide-y divide-warm-grey border-y border-warm-grey">
            {FAQS.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-left sm:gap-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-semibold leading-snug text-charcoal transition-colors group-hover:text-burnt-orange sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180 group-open:text-burnt-orange"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-6 pr-2 text-[15px] leading-relaxed text-muted sm:pr-8">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: CLOSING CTA */}
      <ContactCTA />
    </>
  );
}
