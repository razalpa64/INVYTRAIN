import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { BRAND, DIVISIONS, PHILOSOPHY_PILLARS } from "@/data/brand";

export const metadata: Metadata = {
  title: "About Invytra — Brand Identity, Philosophy & Ecosystem",
  description:
    "Learn how Invytra brings software development, personalized 1:1 learning, and digital event craft together under one design language.",
  alternates: { canonical: `${BRAND.domain}/about` },
  openGraph: {
    url: `${BRAND.domain}/about`,
    title: "About Invytra — Brand Identity, Philosophy & Ecosystem",
    description:
      "Learn how Invytra brings software development, personalized 1:1 learning, and digital event craft together under one design language.",
  },
};

const PALETTE_SWATCHES = [
  { name: "Warm Ivory", hex: "#F3EEE6", bgClass: "bg-warm-ivory" },
  { name: "Burnt Orange", hex: "#E96A1D", bgClass: "bg-burnt-orange" },
  { name: "Charcoal", hex: "#252525", bgClass: "bg-charcoal" },
  { name: "Soft White", hex: "#FAF9F6", bgClass: "bg-soft-white" },
  { name: "Warm Grey", hex: "#E7E1D8", bgClass: "bg-warm-grey" },
  { name: "Deep Brown", hex: "#59351F", bgClass: "bg-deep-brown" },
];

export default function AboutPage() {
  return (
    <>
      {/* Editorial Intro */}
      <section className="border-b border-warm-grey bg-soft-white py-16 sm:py-22 lg:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                About Invytra
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-charcoal sm:text-5xl lg:leading-[1.08]">
                A parent digital brand built around practical craft and human
                clarity.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Invytra exists to bring technology, education, and creative
                digital experiences under one disciplined roof—alongside
                standalone live web products like{" "}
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
                . Rather than operating as a disconnected agency, every branch
                reinforces a shared commitment: build things people can trust,
                understand, and genuinely enjoy using.
              </p>
            </div>

            {/* Supplied Brand Identity Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-warm-grey bg-warm-ivory p-5">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-charcoal/20 bg-black px-6 py-6 shadow-[0_14px_34px_-18px_rgba(10,10,10,0.45)]">
                  <Image
                    src={BRAND.logoPath}
                    alt="INVYTRA — Build A Brighter Tomorrow"
                    width={320}
                    height={320}
                    priority
                    unoptimized
                    className="aspect-square h-auto w-full max-w-[240px] object-contain"
                  />
                  <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-warm-ivory/60">
                    Official Brand Lockup &middot; {BRAND.motto}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-2">
                  {PALETTE_SWATCHES.map((swatch) => (
                    <div key={swatch.hex} className="text-center">
                      <div
                        className={`h-7 w-full rounded-md border border-charcoal/15 ${swatch.bgClass}`}
                        title={`${swatch.name} (${swatch.hex})`}
                      />
                      <span className="mt-1 block font-mono text-[9px] text-muted">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Divisions Overview */}
      <section className="bg-warm-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
            Structure
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
            Three divisions, one shared design standard.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIVISIONS.map((div) => (
              <article
                key={div.id}
                className="flex flex-col justify-between rounded-3xl border border-warm-grey bg-soft-white p-7"
              >
                <div>
                  <span className="font-mono text-xs text-burnt-orange">
                    DIV. {div.code} &middot; {div.pillar.toUpperCase()}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-charcoal">
                    {div.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-deep-brown">
                    {div.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {div.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-warm-grey pt-4">
                  <Link
                    href={div.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-burnt-orange"
                  >
                    <span>Visit {div.shortTitle}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles & Studio Delivery Model */}
      <section className="border-t border-warm-grey bg-soft-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                How We Operate
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Honest expectations and direct communication.
              </h2>

              <div className="mt-8 rounded-2xl border border-warm-grey bg-warm-ivory/65 p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-deep-brown">
                  Studio Base &amp; Delivery Model
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Based in {BRAND.region}, Invytra works directly with founders,
                  students, parents, and families through clear written scopes,
                  direct engineer and mentor communication, and full client
                  ownership at handover.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-warm-grey border-y border-warm-grey">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-6">
                  <span className="font-mono text-xs text-burnt-orange">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
