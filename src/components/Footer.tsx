import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND, DIVISIONS } from "@/data/brand";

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

export function Footer() {
  return (
    <footer className="bg-black text-warm-ivory border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand identity column featuring the original supplied logo seamlessly on #000000 */}
          <div className="col-span-2 flex flex-col items-start lg:col-span-4">
            <BrandLogo variant="full-dark" className="-ml-2" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-warm-ivory/75">
              {BRAND.mottoTitleCase}. Technology, personalized education, and
              digital event craft under one disciplined studio.
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-warm-ivory/50">
              {BRAND.region}
            </p>
          </div>

          {/* Navigation */}
          <div className="col-span-1 lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-warm-ivory/50">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-warm-ivory/85 transition-colors hover:text-burnt-orange"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-warm-ivory/85 transition-colors hover:text-burnt-orange"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-warm-ivory/85 transition-colors hover:text-burnt-orange"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-warm-ivory/85 transition-colors hover:text-burnt-orange"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Divisions */}
          <div className="col-span-1 lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-warm-ivory/50">
              Divisions
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              {DIVISIONS.map((division) => (
                <li key={division.id}>
                  <Link
                    href={division.href}
                    className="group inline-flex flex-col"
                  >
                    <span className="inline-flex items-center gap-1.5 font-medium text-warm-ivory/90 transition-colors group-hover:text-burnt-orange">
                      <span className="font-mono text-[11px] text-burnt-orange">
                        {division.code}
                      </span>
                      <span>{division.name}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-0.5 text-xs text-warm-ivory/55">
                      {division.tagline}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="col-span-2 lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-warm-ivory/50">
              Connect
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2.5 text-warm-ivory/85 transition-colors hover:text-burnt-orange"
                >
                  <Mail
                    className="h-4 w-4 text-burnt-orange shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-warm-ivory/85 transition-colors hover:text-burnt-orange"
                >
                  <Phone
                    className="h-4 w-4 text-burnt-orange shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BRAND.phoneDisplay} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-warm-ivory/85 transition-colors hover:text-burnt-orange"
                >
                  <InstagramIcon className="h-4 w-4 text-burnt-orange shrink-0" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-warm-ivory/25 px-4 py-2 text-xs font-medium text-warm-ivory transition-colors hover:border-burnt-orange hover:bg-burnt-orange hover:text-soft-white"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-warm-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {BRAND.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-warm-ivory"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-warm-ivory"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
