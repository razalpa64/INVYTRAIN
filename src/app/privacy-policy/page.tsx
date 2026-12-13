import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Invytra collects, processes, retains, and protects personal and enquiry data across Projects, Learning, and Events.",
  alternates: { canonical: `${BRAND.domain}/privacy-policy` },
  openGraph: {
    url: `${BRAND.domain}/privacy-policy`,
    title: "Privacy Policy",
    description:
      "How Invytra collects, processes, retains, and protects personal and enquiry data across Projects, Learning, and Events.",
  },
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
          Effective Date: December 2026 &middot; {BRAND.domain} &middot;{" "}
          {BRAND.region}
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
              2. Cookies, Server Logs &amp; Technical Telemetry
            </h2>
            <p className="mt-3 text-muted">
              We do not run third-party advertising cookies or cross-site ad
              trackers. Our hosting and edge infrastructure automatically record
              standard server request metadata (such as IP address, browser user
              agent, timestamp, and requested path) strictly to maintain site
              security, prevent automated abuse, and monitor availability.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              3. How We Use Information &amp; Division Materials
            </h2>
            <p className="mt-3 text-muted">
              Your details are used solely to respond to enquiries, scope
              software deliverables, coordinate 1:1 tutoring schedules, or build
              and operate requested digital event websites. We never sell, rent,
              or trade personal data to marketers or data brokers.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>
                <strong className="text-charcoal">Invytra Projects:</strong>{" "}
                Project briefs, technical specs, and source repositories remain
                confidential for delivery of your agreed build.
              </li>
              <li>
                <strong className="text-charcoal">Invytra Learning:</strong>{" "}
                Student academic goals, grade details, and weekly schedules are
                used strictly to deliver personalized tutoring and parent
                communication.
              </li>
              <li>
                <strong className="text-charcoal">Invytra Events:</strong>{" "}
                Event details, guest RSVP responses, and host-supplied media are
                used exclusively to operate your digital celebration site.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              4. Third-Party Processors
            </h2>
            <p className="mt-3 text-muted">
              To operate this website and communicate reliably, Invytra relies on
              reputable infrastructure providers including Vercel (website hosting
              and serverless API routing), optional cloud database storage when
              configured, email transport providers, and WhatsApp (when you choose
              to initiate a WhatsApp enquiry).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              5. Data Retention Periods
            </h2>
            <p className="mt-3 text-muted">
              Enquiry correspondence is retained for as long as needed to handle
              your request and up to 24 months for project continuity or record
              reference, unless you request earlier erasure. Event RSVP lists and
              uploaded media are archived or deleted upon completion or at the
              host&apos;s written request.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              6. Your Rights &amp; Governing Law
            </h2>
            <p className="mt-3 text-muted">
              You may request access to, correction of, export of, or deletion
              of your personal details at any time. This Privacy Policy is
              governed by the laws of India, including applicable provisions of
              the Information Technology Act and Indian data-protection rules,
              with jurisdiction in Kerala, India.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-charcoal">
              7. Contact
            </h2>
            <p className="mt-3 text-muted">
              Privacy requests or questions can be sent directly to{" "}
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
