import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ExternalLink, Mail, Phone } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { CornerFillet } from "@/components/CornerFillet";
import { HeroStage } from "@/components/HeroStage";
import { Reveal } from "@/components/MotionPrimitives";
import { ShapeButton } from "@/components/ShapeButton";
import { WorkflowStage } from "@/components/WorkflowStage";
import { BRAND, DIVISIONS, PHILOSOPHY_PILLARS } from "@/data/brand";
import { SELECTED_WORK } from "@/data/work";

const HOME_DESCRIPTION =
  "Learn · Create · Celebrate. Invytra unites personalized 1:1 tutoring (Invytra Learning), custom software and websites (Invytra Projects), interactive digital event experiences (Invytra Events), and standalone web products.";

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
  "Azhumathi Mayam · Study Hub",
  "Pikachu Arcade · Two-Player Games",
  "Build A Brighter Tomorrow",
];

const DIVISION_CARDS = [
  {
    num: "01",
    tag: "01 · LEARN — INVYTRA LEARNING",
    title: "Making education genuinely personal",
    body: "Live one-to-one online tutoring and STEM mentorship tailored around each learner's school syllabus, pace, and understanding.",
    chips: ["CBSE · ICSE · State · STEM", "1:1 Live Mentors", "Weekly Checkpoints"],
    cta: "Explore Invytra Learning",
    href: "/learning",
    imagePath: DIVISIONS[0].imagePath,
    imageAlt: DIVISIONS[0].imageAlt,
    reverse: false,
  },
  {
    num: "02",
    tag: "02 · CREATE — INVYTRA PROJECTS",
    title: "Turning ideas into digital products",
    body: "Custom studio websites, full-stack web & mobile apps, and structured capstone software systems with walkthrough documentation.",
    chips: ["Next.js & Full-Stack", "Full Code Ownership", "Capstone & Viva Prep"],
    cta: "Explore Invytra Projects",
    href: "/projects",
    imagePath: DIVISIONS[1].imagePath,
    imageAlt: DIVISIONS[1].imageAlt,
    reverse: true,
  },
  {
    num: "03",
    tag: "03 · CELEBRATE — INVYTRA EVENTS",
    title: "Creating memorable digital experiences",
    body: "Cinematic digital wedding invitations and event hubs bringing multi-ceremony schedules, venue maps, and live guest RSVPs together.",
    chips: ["Live Guest RSVP", "Multi-Event Timelines", "WhatsApp Ready"],
    cta: "Explore Invytra Events",
    href: "/events",
    imagePath: DIVISIONS[2].imagePath,
    imageAlt: DIVISIONS[2].imageAlt,
    reverse: false,
  },
];

const FAQS = [
  {
    q: "How do I know which Invytra division fits what I need?",
    a: "Invytra follows three distinct focus areas—Learn, Create, and Celebrate. Choose Invytra Learning for 1:1 online tutoring and STEM mentorship, Invytra Projects for websites, apps, and software engineering, or Invytra Events for bespoke digital invitations and guest RSVP hubs.",
  },
  {
    q: "Are Azhumathi Mayam and Pikachu Arcade separate from Invytra Learning & Projects?",
    a: "Yes. Both Azhumathi Mayam (azhumathimayam.invytra.in) and Pikachu Arcade (pikachu.invytra.in) are independent web products built and operated by Invytra—distinct from our 1:1 tutoring and client engineering divisions.",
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
  const productsOfInvytra = SELECTED_WORK.filter(
    (item) => item.division === "Product"
  );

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
                celebration design together under one focused parent studio—and
                builds independent live web products including{" "}
                <a
                  href="https://azhumathimayam.invytra.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-charcoal underline decoration-burnt-orange/50 underline-offset-4 hover:text-burnt-orange"
                >
                  Azhumathi Mayam
                </a>{" "}
                and{" "}
                <a
                  href="https://pikachu.invytra.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-charcoal underline decoration-burnt-orange/50 underline-offset-4 hover:text-burnt-orange"
                >
                  Pikachu Arcade
                </a>
                .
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

      {/* SECTION 03: THE THREE DIVISIONS — LEARN · CREATE · CELEBRATE (Dedicated Vertical Editorial Spreads) */}
      <section
        id="divisions-showcase"
        aria-labelledby="divisions-heading"
        className="scroll-mt-24 bg-soft-white py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                Our Ecosystem &mdash; {BRAND.motto}
              </span>
              <h2
                id="divisions-heading"
                className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight leading-[1.1] text-charcoal sm:text-5xl"
              >
                Three specialized divisions under one brand.
              </h2>
            </div>
            <ShapeButton label="Explore our work" href="/work" variant="dark" />
          </div>

          <div className="mt-12 space-y-8 lg:mt-14 lg:space-y-10">
            {DIVISION_CARDS.map((item) => (
              <Reveal key={item.num}>
                <article className="group grid grid-cols-1 items-center gap-7 rounded-[28px] border border-warm-grey bg-warm-ivory p-5 sm:rounded-[34px] sm:p-7 lg:grid-cols-12 lg:gap-12 lg:p-9">
                  {/* Sculpted Full-Attention Division Visual */}
                  <Link
                    href={item.href}
                    className={`relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-soft-white sm:rounded-[26px] lg:col-span-7 ${
                      item.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Image
                      src={item.imagePath}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Seamless Top-Left Concave Warm-Ivory Cutout Tag */}
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-br-[20px] bg-warm-ivory px-4 py-2.5 sm:rounded-br-[24px] sm:px-5 sm:py-3">
                      <CornerFillet
                        corner="tl"
                        className="absolute left-full top-0 h-5 w-5 text-warm-ivory sm:h-6 sm:w-6"
                      />
                      <CornerFillet
                        corner="tl"
                        className="absolute left-0 top-full h-5 w-5 text-warm-ivory sm:h-6 sm:w-6"
                      />
                      <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal sm:text-[11px]">
                        {item.tag}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-warm-ivory text-charcoal shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-burnt-orange group-hover:text-soft-white"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </Link>

                  {/* Editorial Division Copy */}
                  <div
                    className={`flex flex-col items-start px-1 lg:col-span-5 ${
                      item.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-deep-brown/20 sm:text-6xl">
                      {item.num}
                    </span>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] leading-[1.12] text-charcoal sm:text-3xl lg:text-[34px]">
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-burnt-orange"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-relaxed text-muted sm:text-base">
                      {item.body}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-charcoal/10 bg-soft-white px-3.5 py-1 font-mono text-[11px] text-deep-brown"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7">
                      <ShapeButton
                        label={item.cta}
                        href={item.href}
                        variant="dark"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: PRODUCTS OF INVYTRA (Dedicated Standalone Product Showcase) */}
      <section
        id="products"
        aria-labelledby="products-heading"
        className="scroll-mt-24 border-y border-warm-grey bg-warm-ivory py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                Products of Invytra
              </span>
              <h2
                id="products-heading"
                className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight leading-[1.1] text-charcoal sm:text-5xl"
              >
                Independent live web platforms built &amp; operated by Invytra.
              </h2>
            </div>
            <ShapeButton
              label="Explore all work"
              href="/work"
              variant="dark"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-14 lg:gap-x-12">
            {productsOfInvytra.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.08}>
                <article className="group flex flex-col">
                  {/* Seamless Sculpted Warm-Ivory Image Cutout (Blends 100% into bg-warm-ivory) */}
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-soft-white sm:rounded-[30px]"
                  >
                    <Image
                      src={product.imagePath}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Top-Left Concave Warm-Ivory Cutout Tag */}
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-br-[20px] bg-warm-ivory px-4 py-2.5 sm:rounded-br-[24px] sm:px-5 sm:py-3">
                      <CornerFillet
                        corner="tl"
                        className="absolute left-full top-0 h-5 w-5 text-warm-ivory sm:h-6 sm:w-6"
                      />
                      <CornerFillet
                        corner="tl"
                        className="absolute left-0 top-full h-5 w-5 text-warm-ivory sm:h-6 sm:w-6"
                      />
                      <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal sm:text-[11px]">
                        {product.liveUrl?.replace("https://", "")}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-warm-ivory text-charcoal shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-burnt-orange group-hover:text-soft-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </span>
                  </a>

                  <div className="mt-5 px-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {product.stackOrFormat.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-charcoal/10 bg-soft-white px-3 py-0.5 font-mono text-[10.5px] text-deep-brown"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-3.5 font-display text-2xl font-semibold tracking-[-0.02em] text-charcoal sm:text-[28px]">
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-burnt-orange"
                      >
                        {product.title}
                      </a>
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                      {product.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-5">
                      {product.liveUrl && (
                        <a
                          href={product.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-burnt-orange hover:underline"
                        >
                          <span>
                            Launch {product.liveUrl.replace("https://", "")}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <Link
                        href={`/work#${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-burnt-orange"
                      >
                        <span>View product details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: OBSIDIAN DARK PROCESS BAND */}
      <WorkflowStage />

      {/* SECTION 06: STUDIO PHILOSOPHY */}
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

      {/* SECTION 07: STICKY FAQ SPLIT + DIRECT STUDIO SUPPORT */}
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
              Clear answers across our divisions and live products. Don&apos;t
              see yours?{" "}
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

      {/* SECTION 08: CLOSING EDITORIAL CTA */}
      <ContactCTA />
    </>
  );
}
