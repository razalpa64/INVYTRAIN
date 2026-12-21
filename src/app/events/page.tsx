import type { Metadata } from "next";
import Image from "next/image";
import {
  CalendarClock,
  Camera,
  Check,
  Link2,
  MapPinned,
  Palette,
  Share2,
} from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { CornerFillet } from "@/components/CornerFillet";
import { EventPreviewStudio } from "@/components/EventPreviewStudio";
import { Reveal } from "@/components/MotionPrimitives";
import { ShapeButton } from "@/components/ShapeButton";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Invytra Events — Digital Invitations & Bespoke Event Websites",
  description:
    "Cinematic digital wedding invitations, custom event websites, interactive guest RSVP tracking, and shareable celebration galleries.",
  alternates: { canonical: `${BRAND.domain}/events` },
  openGraph: {
    url: `${BRAND.domain}/events`,
    title: "Invytra Events — Digital Invitations & Bespoke Event Websites",
    description:
      "Cinematic digital wedding invitations, custom event websites, interactive guest RSVP tracking, and shareable celebration galleries.",
  },
};

const CUSTOMIZATION_OPTIONS = [
  {
    icon: Palette,
    title: "Bespoke Visual Direction",
    detail:
      "Typography, color palettes, and layout pacing tailored to match your celebration's mood rather than rigid templates.",
  },
  {
    icon: CalendarClock,
    title: "Multi-Event Itineraries",
    detail:
      "Dedicated schedules for multiple ceremonies, receptions, or sessions with clear dates, timings, and attire guidance.",
  },
  {
    icon: Check,
    title: "Real-Time Guest RSVP Tracking",
    detail:
      "Guests confirm attendance in seconds from mobile, giving hosts live visibility over headcounts and responses.",
  },
  {
    icon: Camera,
    title: "Curated Photo & Story Galleries",
    detail:
      "Share engagement portraits, family notes, and post-event photo collections in a fast, clutter-free gallery.",
  },
  {
    icon: MapPinned,
    title: "Venue Navigation & Travel Notes",
    detail:
      "Direct map links and arrival instructions so out-of-town guests never have to ask for directions twice.",
  },
  {
    icon: Share2,
    title: "Instant WhatsApp & Custom Link Sharing",
    detail:
      "Delivered with a clean custom link or subdomain and preview metadata ready for WhatsApp, SMS, and email.",
  },
];

export default function EventsPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="border-b border-warm-grey bg-soft-white py-16 sm:py-22 lg:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-warm-grey bg-warm-ivory px-3.5 py-1">
                <span className="font-mono text-[11px] font-medium text-burnt-orange">
                  DIV. 03 &middot; CELEBRATE
                </span>
                <span className="text-xs font-medium text-charcoal">
                  Invytra Events
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                Creating memorable digital experiences for life&apos;s
                milestones.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                We craft bespoke digital invitations and interactive celebration
                websites that bring schedules, directions, stories, and live
                guest RSVPs into one thoughtful link.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ShapeButton
                  label="Design Your Event Site"
                  href="/contact?division=events"
                  variant="dark"
                  size="lg"
                />
                <a
                  href="#event-preview"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-charcoal/20 bg-warm-ivory/70 px-6 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
                >
                  Try Interactive Preview
                </a>
              </div>
            </div>

            <div className="lg:col-span-6" id="event-preview">
              <EventPreviewStudio />
            </div>
          </div>
        </div>
      </section>

      {/* Why Digital Event Websites */}
      <section className="bg-warm-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-warm-grey bg-soft-white">
                <Image
                  src="/images/division-events.jpg"
                  alt="Warm ivory stationery, burnt orange silk ribbon, and mobile invitation craft for Invytra Events"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="relative z-10 inline-flex items-center gap-2 rounded-br-[20px] bg-warm-ivory px-4 py-2.5">
                  <CornerFillet
                    corner="tl"
                    className="absolute left-full top-0 h-5 w-5 text-warm-ivory"
                  />
                  <CornerFillet
                    corner="tl"
                    className="absolute left-0 top-full h-5 w-5 text-warm-ivory"
                  />
                  <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                    Bespoke Celebration Sites
                  </span>
                </div>
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                Beyond Static Cards
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                One clear link guests actually keep open.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-warm-grey bg-soft-white p-6">
                <Link2
                  className="h-5 w-5 text-burnt-orange"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  Always Up to Date
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Unlike printed cards or static PDFs, timing adjustments or
                  venue updates reflect immediately for every guest who opens
                  your link.
                </p>
              </div>
              <div className="rounded-2xl border border-warm-grey bg-soft-white p-6">
                <Share2
                  className="h-5 w-5 text-burnt-orange"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  Effortless on Mobile
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Designed first for phones—where most guests open invitations
                  from WhatsApp—with crisp typography and fast loading.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="border-t border-warm-grey bg-soft-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
              Available Customizations
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              Tailored features for weddings, engagements & milestones.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CUSTOMIZATION_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              return (
                <Reveal key={opt.title}>
                  <article className="h-full rounded-3xl border border-warm-grey bg-warm-ivory/40 p-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-warm-grey bg-soft-white text-burnt-orange">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-charcoal">
                      {opt.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {opt.detail}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Transparent Delivery & Package Scope Expectations */}
          <div className="mt-14 rounded-3xl border border-warm-grey bg-warm-ivory/55 p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                  Scope &amp; Turnaround
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                  Clear formats with upfront timelines before design begins.
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-muted">
                Exact quotes are confirmed in writing after reviewing your ceremony
                schedule, photo volume, and custom link requirements.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  tier: "Single-Ceremony Invitation",
                  timeline: "3–5 business days",
                  detail:
                    "Custom editorial invitation page, event timing card, Google Maps venue pin, and WhatsApp share metadata.",
                },
                {
                  tier: "Multi-Event Celebration & RSVP Hub",
                  timeline: "5–10 business days",
                  detail:
                    "Full multi-day itinerary, curated story & portrait section, live guest RSVP tracking, and host summary access.",
                },
                {
                  tier: "Archive & Post-Event Gallery Extension",
                  timeline: "2–3 business days post-event",
                  detail:
                    "Updates your existing celebration link with curated wedding photographs and thank-you notes for guests.",
                },
              ].map((pkg) => (
                <div
                  key={pkg.tier}
                  className="rounded-2xl border border-warm-grey bg-soft-white p-5"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-burnt-orange">
                    Typical turnaround &middot; {pkg.timeline}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-semibold text-charcoal">
                    {pkg.tier}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {pkg.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA
        eyebrow="Invytra Events"
        heading="Planning a wedding or milestone gathering?"
        description="Share your event date, number of functions, and the atmosphere you want to set. We will walk through customization options with you."
        divisionParam="events"
        primaryLabel="Enquire for an Event Site"
      />
    </>
  );
}
