import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Service terms, payment milestones, refunds, intellectual property, and governing law for Invytra Projects, Learning, and Events.",
  alternates: { canonical: `${BRAND.domain}/terms-and-conditions` },
  openGraph: {
    url: `${BRAND.domain}/terms-and-conditions`,
    title: "Terms and Conditions",
    description:
      "Service terms, payment milestones, refunds, intellectual property, and governing law for Invytra Projects, Learning, and Events.",
  },
};

export default function TermsPage() {
  return (
    <article className="bg-soft-white py-16 sm:py-22">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
          Legal
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
          Terms and Conditions
        </h1>
        <p className="mt-4 font-mono text-xs text-muted">
          Effective Date: December 2026 &middot; {BRAND.domain} &middot;{" "}
          {BRAND.region}
        </p>

        <div className="mt-10 space-y-8 border-t border-warm-grey pt-8 text-base leading-relaxed text-charcoal/85">
          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              1. Scope, Enquiries &amp; Confirmation
            </h2>
            <p className="mt-3 text-muted">
              Submitting an enquiry through {BRAND.domain}, email, or WhatsApp
              does not by itself create a binding contract. Exact deliverables,
              timelines, schedules, and fees for any Invytra engagement are
              confirmed in writing prior to commencement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              2. Payment Terms &amp; Milestones
            </h2>
            <p className="mt-3 text-muted">
              For software builds and bespoke digital event websites, engagements
              follow an agreed milestone schedule (typically an advance kickoff
              milestone followed by delivery/handover settlement). For Invytra
              Learning, hourly or monthly session blocks are billed in advance of
              each scheduled study cycle as confirmed in writing.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              3. Refunds &amp; Cancellation Policy
            </h2>
            <p className="mt-3 text-muted">
              Because design, engineering, and personalized mentoring involve
              dedicated studio hours:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>
                Completed and delivered milestones for custom software builds or
                event websites are non-refundable once approved or published.
              </li>
              <li>
                If a project is cancelled mid-stage in writing, unused advance
                amounts beyond work already performed will be reconciled fairly
                and refunded proportionally within 7 business days.
              </li>
              <li>
                Scheduled 1:1 Learning sessions may be rescheduled with advance
                notice, and unused prepaid tutoring sessions remain eligible for
                refund if discontinued prior to session delivery.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              4. Client Responsibilities by Division
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-muted">
              <li>
                <strong className="text-charcoal">Invytra Projects:</strong>{" "}
                Clients are responsible for sharing accurate requirements and
                timely feedback. For academic software guidance, understanding,
                submitting, and representing the work in compliance with your
                institution&apos;s guidelines remains the student&apos;s
                responsibility.
              </li>
              <li>
                <strong className="text-charcoal">Invytra Learning:</strong>{" "}
                Learners and guardians are responsible for reliable internet
                access during scheduled online sessions and providing reasonable
                advance notice when rescheduling is required.
              </li>
              <li>
                <strong className="text-charcoal">Invytra Events:</strong>{" "}
                Hosts confirm that they hold permission to publish any names,
                photographs, and event details supplied for their celebration
                website.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              5. Intellectual Property &amp; Deliverables Ownership
            </h2>
            <p className="mt-3 text-muted">
              Upon full settlement of agreed fees, clients receive full ownership
              of their bespoke deliverables—such as source code and
              documentation for Projects, or published event websites for
              Events—subject to any standard third-party open-source package
              licenses included in the build. Invytra may describe completed work
              in general terms only with client permission and without disclosing
              confidential files or private guest data.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              6. Limitation of Liability
            </h2>
            <p className="mt-3 text-muted">
              To the extent permitted by applicable law, Invytra&apos;s
              aggregate liability for any engagement is limited to the fees paid
              for that specific engagement. Invytra is not liable for external
              outcomes outside its direct control, including institutional
              grading decisions or third-party hosting and telecom outages.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              7. Governing Law &amp; Dispute Resolution
            </h2>
            <p className="mt-3 text-muted">
              Both parties agree to attempt good-faith resolution first before
              formal action. These Terms are governed by the laws of India, with
              exclusive jurisdiction vested in the competent courts of Kerala,
              India.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              8. Questions
            </h2>
            <p className="mt-3 text-muted">
              For questions regarding these terms, write to{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-medium text-charcoal underline underline-offset-4 hover:text-burnt-orange"
              >
                {BRAND.email}
              </a>{" "}
              or visit our{" "}
              <Link
                href="/contact"
                className="font-medium text-charcoal underline underline-offset-4 hover:text-burnt-orange"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
