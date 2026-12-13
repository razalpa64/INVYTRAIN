import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { InquiryForm, type InquiryDivision } from "@/components/InquiryForm";
import { BRAND } from "@/data/brand";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Contact Invytra — Projects, Learning & Events Enquiries",
  description:
    "Connect with Invytra regarding software development, 1:1 online tutoring, or digital event websites via our enquiry form, email, or WhatsApp.",
  alternates: { canonical: `${BRAND.domain}/contact` },
  openGraph: {
    url: `${BRAND.domain}/contact`,
    title: "Contact Invytra — Projects, Learning & Events Enquiries",
    description:
      "Connect with Invytra regarding software development, 1:1 online tutoring, or digital event websites via our enquiry form, email, or WhatsApp.",
  },
};

const VALID_DIVISIONS: InquiryDivision[] = [
  "projects",
  "learning",
  "events",
  "general",
];

async function ContactFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ division?: string }>;
}) {
  const resolved = await searchParams;
  const candidate = resolved.division?.toLowerCase() as
    | InquiryDivision
    | undefined;
  const initialDivision: InquiryDivision =
    candidate && VALID_DIVISIONS.includes(candidate) ? candidate : "projects";

  return <InquiryForm initialDivision={initialDivision} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string }>;
}) {
  return (
    <section className="bg-warm-ivory py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Channels Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
              Contact Invytra
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-charcoal sm:text-5xl lg:leading-[1.08]">
              Let&apos;s talk through what you need.
            </h1>
            <h2 className="sr-only">Direct Channels and Project Enquiry Form</h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Whether you are scoping a software build, arranging personalized
              1:1 learning, or planning an interactive event invitation, write
              to us directly.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-4 rounded-2xl border border-warm-grey bg-soft-white p-5 transition-colors hover:border-charcoal/30"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-ivory text-burnt-orange">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  <span className="mt-1 block text-base font-semibold text-charcoal">
                    {BRAND.email}
                  </span>
                </div>
              </a>

              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-warm-grey bg-soft-white p-5 transition-colors hover:border-charcoal/30"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-ivory text-burnt-orange">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    WhatsApp & Direct Call
                  </span>
                  <span className="mt-1 block text-base font-semibold text-charcoal">
                    {BRAND.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BRAND.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-warm-grey bg-soft-white p-5 transition-colors hover:border-charcoal/30"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-ivory text-burnt-orange">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Instagram
                  </span>
                  <span className="mt-1 block text-base font-semibold text-charcoal">
                    {BRAND.instagramHandle}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-warm-grey bg-soft-white p-10 text-sm text-muted">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactFormLoader searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
