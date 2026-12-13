import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[68vh] items-center bg-soft-white py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
          404 // Page Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The link may have moved or been mistyped. Explore Invytra&apos;s main
          divisions or return home below.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-charcoal px-6 text-sm font-medium text-soft-white transition-colors hover:bg-burnt-orange"
          >
            <span>Return Home</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-full border border-charcoal/20 px-6 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
          >
            Contact Invytra
          </Link>
        </div>
      </div>
    </section>
  );
}
