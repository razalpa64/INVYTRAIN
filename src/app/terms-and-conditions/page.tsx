import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Service terms governing Invytra Projects, Invytra Learning, and Invytra Events engagements.",
  alternates: { canonical: "/terms-and-conditions" },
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
          Effective Date: December 2026 // {BRAND.domain}
        </p>

        <div className="mt-10 space-y-8 border-t border-warm-grey pt-8 text-base leading-relaxed text-charcoal/85">
          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              1. Scope, Enquiries & Confirmation
            </h2>
            <p className="mt-3 text-muted">
              Submitting an enquiry through {BRAND.domain}, email, or WhatsApp
              does not itself create a binding contract. Exact deliverables,
              timelines, schedules, and pricing for any Invytra engagement are
              confirmed in writing prior to commencement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              2. Client Responsibilities by Division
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
              3. Deliverables & Ownership
            </h2>
            <p className="mt-3 text-muted">
              Upon full settlement of agreed fees, clients receive ownership of
              their agreed deliverables—such as source code and documentation for
              Projects, or published digital invitation websites for Events.
              Invytra may reference completed engagements in general descriptive
              terms without disclosing confidential materials or private guest
              data.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              4. Limitation of Liability
            </h2>
            <p className="mt-3 text-muted">
              To the extent permitted by applicable law, Invytra&apos;s
              liability for any engagement is limited to the fees paid for that
              specific engagement. Invytra is not liable for external outcomes
              outside its control, including institutional grading decisions or
              third-party hosting and network outages.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              5. Questions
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
