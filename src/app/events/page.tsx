import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  Camera,
  Check,
  Link2,
  MapPinned,
  Palette,
  Share2,
} from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { EventPreviewStudio } from "@/components/EventPreviewStudio";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Invytra Events — Digital Invitations & Bespoke Event Websites",
  description:
    "Cinematic digital wedding invitations, custom event websites, interactive guest RSVP tracking, and shareable celebration galleries.",
  alternates: { canonical: "/events" },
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

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
                <Link
                  href="/contact?division=events"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 text-sm font-medium text-soft-white transition-colors hover:bg-burnt-orange sm:w-auto sm:px-7"
                >
                  <span>Design Your Event Site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#event-preview"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-charcoal/20 bg-warm-ivory/70 px-6 text-sm font-medium text-charcoal transition-colors hover:border-charcoal sm:w-auto sm:px-7"
                >
                  <span>Try Interactive Preview</span>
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
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-warm-grey bg-soft-white">
                <Image
                  src="/images/division-events.jpg"
                  alt="Warm ivory stationery, burnt orange silk ribbon, and mobile invitation craft for Invytra Events"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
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
