"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { PixelButton } from "@/components/PixelButton";
import { BRAND, PRIMARY_NAV_LINKS } from "@/data/brand";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-200 backdrop-blur-2xl backdrop-saturate-150 ${
          scrolled
            ? "border-warm-grey bg-soft-white/85 shadow-[0_5px_18px_-14px_rgba(37,37,37,0.28),0_2px_6px_-5px_rgba(37,37,37,0.14)]"
            : "border-warm-grey/70 bg-soft-white/75"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <BrandLogo variant="nav" priority />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-charcoal"
                      : "text-muted hover:text-charcoal"
                  }`}
                >
                  {item.divisionCode && (
                    <span className="font-mono text-[10px] text-burnt-orange">
                      {item.divisionCode}
                    </span>
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-burnt-orange"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <PixelButton label="Start a Conversation" href="/contact" />
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-warm-grey bg-warm-ivory/70 text-charcoal transition-colors hover:border-charcoal/30 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-warm-grey bg-soft-white px-5 py-6 sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              <p className="px-1 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Learn &middot; Create &middot; Celebrate
              </p>
              {PRIMARY_NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[52px] items-center justify-between rounded-xl border px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "border-burnt-orange/40 bg-warm-ivory text-charcoal"
                        : "border-warm-grey/70 bg-soft-white text-charcoal hover:bg-warm-ivory/70"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {item.divisionCode && (
                        <span className="font-mono text-xs text-burnt-orange">
                          {item.divisionCode}
                        </span>
                      )}
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}

              <div className="mt-4 border-t border-warm-grey pt-4">
                <Link
                  href="/contact"
                  onClick={() => setOpenForPath(null)}
                  className="invytra-pixel-btn w-full justify-between px-5 py-3.5"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-warm-grey bg-warm-ivory/60 px-3 text-xs font-medium text-charcoal"
                  >
                    <Mail
                      className="h-3.5 w-3.5 text-burnt-orange"
                      aria-hidden="true"
                    />
                    <span>Email Us</span>
                  </a>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-warm-grey bg-warm-ivory/60 px-3 text-xs font-medium text-charcoal"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-burnt-orange"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
