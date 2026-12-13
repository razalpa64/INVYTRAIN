import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Invytra collects, uses, and protects contact and enquiry information across Projects, Learning, and Events.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-soft-white py-16 sm:py-22">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
          Legal
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 font-mono text-xs text-muted">
          Effective Date: December 2026 // {BRAND.domain}
        </p>

        <div className="mt-10 space-y-8 border-t border-warm-grey pt-8 text-base leading-relaxed text-charcoal/85">
          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              1. Information We Collect
            </h2>
            <p className="mt-3 text-muted">
              When you contact Invytra via our enquiry form, email, or WhatsApp,
              we collect only the information you voluntarily provide—such as
              your name, email address, phone number, selected division
              (Projects, Learning, or Events), and requirement details.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              2. How We Use Information
            </h2>
            <p className="mt-3 text-muted">
              Your details are used strictly to respond to enquiries, scope
              software deliverables, coordinate 1:1 tutoring schedules, or build
              and manage requested digital event websites. We do not sell,
              rent, or trade personal contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              3. Division-Specific Materials
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>
                <strong className="text-charcoal">Invytra Projects:</strong>{" "}
                Project requirements, technical guidelines, and repositories are
                handled confidentially for delivery of your agreed build.
              </li>
              <li>
                <strong className="text-charcoal">Invytra Learning:</strong>{" "}
                Student academic goals and session schedules are used solely to
                deliver personalized tutoring.
              </li>
              <li>
                <strong className="text-charcoal">Invytra Events:</strong>{" "}
                Event details, guest RSVP responses, and approved media are used
                only to operate your requested event website.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              4. Data Retention & Your Rights
            </h2>
            <p className="mt-3 text-muted">
              You may request access to, correction of, or deletion of your
              enquiry or project contact details at any time by writing directly
              to{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-medium text-charcoal underline underline-offset-4 hover:text-burnt-orange"
              >
                {BRAND.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              5. Contact
            </h2>
            <p className="mt-3 text-muted">
              Questions about this Privacy Policy can be directed to{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-medium text-charcoal underline underline-offset-4 hover:text-burnt-orange"
              >
                {BRAND.email}
              </a>{" "}
              or via our{" "}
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
