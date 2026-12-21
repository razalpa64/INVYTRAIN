import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Mail, Phone } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { CornerFillet } from "@/components/CornerFillet";
import { HeroStage } from "@/components/HeroStage";
import { Reveal } from "@/components/MotionPrimitives";
import { ShapeButton } from "@/components/ShapeButton";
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

const MARQUEE_ITEMS = [
  "01 · 1:1 Live Online Tutoring",
  "02 · Websites & Full-Stack Apps",
  "03 · Bespoke Digital Event Hubs",
  "04 · Azhumathi Mayam Platform",
  "Clean Architecture & Full Ownership",
  "Build A Brighter Tomorrow",
];

const STAGGERED_SHOWCASE = [
  {
    num: "01",
    tag: "01 · LEARN — INVYTRA LEARNING",
    title: "Making education genuinely personal",
    body: "Live one-to-one online tutoring and STEM mentorship tailored around each learner's school syllabus, pace, and understanding.",
    chips: ["CBSE · ICSE · State", "1:1 Live Mentors", "Diagnostic Start"],
    href: "/learning",
    imagePath: DIVISIONS[0].imagePath,
    imageAlt: DIVISIONS[0].imageAlt,
    staggered: false,
  },
  {
    num: "02",
    tag: "02 · CREATE — INVYTRA PROJECTS",
    title: "Turning ideas into digital products",
    body: "Custom studio websites, full-stack web & mobile apps, and structured capstone software systems with walkthrough documentation.",
    chips: ["Next.js & Full-Stack", "Full Code Ownership", "Capstone Ready"],
    href: "/projects",
    imagePath: DIVISIONS[1].imagePath,
    imageAlt: DIVISIONS[1].imageAlt,
    staggered: true,
  },
  {
    num: "03",
    tag: "03 · CELEBRATE — INVYTRA EVENTS",
    title: "Creating memorable digital experiences",
    body: "Cinematic digital wedding invitations and event hubs bringing multi-ceremony schedules, venue maps, and live guest RSVPs together.",
    chips: ["Live Guest RSVP", "Multi-Event Timelines", "WhatsApp Ready"],
    href: "/events",
    imagePath: DIVISIONS[2].imagePath,
    imageAlt: DIVISIONS[2].imageAlt,
    staggered: false,
  },
  {
    num: "04",
    tag: "04 · PRODUCT OF INVYTRA",
    title: "Azhumathi Mayam — University Study & GPA Platform",
    body: "An independent educational web product built by Invytra giving university students organized notes, syllabus PDFs, question papers, and SGPA/CGPA tools.",
    chips: ["azhumathimayam.invytra.in", "6 Kerala Universities", "Live Web Product"],
    href: "/work#azhumathi-mayam-platform",
    imagePath: SELECTED_WORK[0].imagePath,
    imageAlt: SELECTED_WORK[0].imageAlt,
    staggered: true,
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
      {/* SECTION 01: SCULPTED ARCHITECTURAL HERO */}
      <HeroStage />

      {/* SECTION 02: ASYMMETRIC STUDIO STATEMENT + CRAFT MARQUEE */}
      <section className="bg-soft-white py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-t border-warm-grey pt-10 lg:grid-cols-12 lg:items-start lg:pt-14">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                The Studio
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.1] text-charcoal sm:text-4xl lg:text-[44px]">
                Thoughtful design &amp; engineering with zero agency waffle.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-[1.7] text-muted sm:text-[17px]">
                Invytra brings education, software engineering, and digital
                celebration design together under one focused parent studio. Every
                project—whether a student&apos;s weekly study roadmap, a custom
                web platform, or a milestone wedding hub—is shaped personally from
                first scope to handover.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <ShapeButton
                  label="Read about our studio"
                  href="/about"
                  variant="ivory"
                />
                <span className="font-mono text-xs text-muted">
                  {BRAND.region}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Seamless Craft Ribbon */}
        <div
          aria-hidden="true"
          className="mt-12 overflow-hidden border-y border-warm-grey bg-warm-ivory/65 py-3.5 sm:mt-16"
        >
          <div className="studio-marquee-track items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em] text-charcoal/80"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: STAGGERED 2-COLUMN ECOSYSTEM & PRODUCT SHOWCASE */}
      <section
        id="divisions-showcase"
        aria-labelledby="showcase-heading"
        className="bg-soft-white py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                Ecosystem &mdash; {BRAND.motto}
              </span>
              <h2
                id="showcase-heading"
                className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight leading-[1.1] text-charcoal sm:text-5xl"
              >
                Three dedicated divisions and our flagship student product.
              </h2>
            </div>
            <ShapeButton label="Explore our work" href="/work" variant="dark" />
          </div>

          {/* MadeByShape Staggered Visual Showcase Grid */}
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-16 lg:gap-x-12 lg:gap-y-16">
            {STAGGERED_SHOWCASE.map((item) => (
              <Reveal key={item.num}>
                <article
                  className={`group flex flex-col ${
                    item.staggered ? "md:mt-16 lg:mt-24" : ""
                  }`}
                >
                  {/* Sculpted Rounded Image Frame with Concave Corner Notch */}
                  <Link
                    href={item.href}
                    className="relative block aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-warm-grey bg-warm-ivory sm:rounded-[30px]"
                  >
                    <Image
                      src={item.imagePath}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Top-Left Concave Soft-White Cutout Tag */}
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-br-[20px] bg-soft-white px-4 py-2.5 sm:rounded-br-[24px] sm:px-5 sm:py-3">
                      <CornerFillet
                        corner="tl"
                        className="absolute left-full top-0 h-5 w-5 text-soft-white sm:h-6 sm:w-6"
                      />
                      <CornerFillet
                        corner="tl"
                        className="absolute left-0 top-full h-5 w-5 text-soft-white sm:h-6 sm:w-6"
                      />
                      <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal sm:text-[11px]">
                        {item.tag}
                      </span>
                    </div>

                    {/* Floating Hover Arrow Pill */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-soft-white text-charcoal shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-burnt-orange group-hover:text-soft-white"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </Link>

                  {/* Meta Tags + Editorial Title & Description */}
                  <div className="mt-5 px-1">
                    <div className="flex flex-wrap gap-2">
                      {item.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-warm-grey bg-warm-ivory/75 px-3 py-0.5 font-mono text-[10.5px] text-deep-brown"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-3.5 font-display text-2xl font-semibold tracking-[-0.02em] text-charcoal transition-colors group-hover:text-burnt-orange sm:text-[28px]">
                      <Link href={item.href}>{item.title}</Link>
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: OBSIDIAN DARK PROCESS BAND */}
      <WorkflowStage />

      {/* SECTION 05: STUDIO PRINCIPLES (CLEAN 3-COLUMN RULED BAND) */}
      <section className="bg-soft-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] border border-warm-grey bg-warm-ivory/70 p-6 sm:rounded-[32px] sm:p-10 lg:p-14">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                Studio Philosophy
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.12] text-charcoal sm:text-4xl">
                Built around people, ownership, and clarity.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-2xl border border-warm-grey bg-soft-white p-6"
                >
                  <span className="inline-flex h-7 items-center rounded-full bg-warm-ivory px-3 font-mono text-[11px] font-semibold text-burnt-orange">
                    {pillar.index}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: STICKY FAQ SPLIT + DIRECT STUDIO SUPPORT */}
      <section
        id="faq"
        aria-labelledby="homepage-faq-heading"
        className="border-t border-warm-grey bg-soft-white py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
              FAQ
            </span>
            <h2
              id="homepage-faq-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight leading-tight text-charcoal sm:text-5xl"
            >
              Questions people ask before starting.
            </h2>
            <p className="mt-4 text-muted">
              Clear answers across our three divisions. Don&apos;t see yours?{" "}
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
              className="group mt-7 flex w-full items-center gap-3.5 rounded-2xl border border-warm-grey bg-warm-ivory/65 py-3.5 pl-3.5 pr-5 transition-colors hover:border-burnt-orange/50 sm:inline-flex sm:w-auto"
            >
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-black">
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

      {/* SECTION 07: CLOSING EDITORIAL CTA */}
      <ContactCTA />
    </>
  );
}
