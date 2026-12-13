"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PixelButton } from "@/components/PixelButton";
import { BRAND } from "@/data/brand";

const HERO_SLIDES = [
  {
    id: "studio",
    code: "00",
    tab: "Brand",
    title: "Built with restraint, clarity & craft",
    detail: "Three focused divisions united under one timeless studio standard.",
    href: "/about",
    imagePath: "/images/hero-editorial.jpg",
    imageAlt:
      "Warm ivory travertine, matte charcoal, and sculpted burnt-orange ribbon still life",
  },
  {
    id: "learning",
    code: "01",
    tab: "Learn",
    title: "Making education genuinely personal",
    detail: "Live 1:1 online tutoring paced around each individual learner.",
    href: "/learning",
    imagePath: "/images/division-learning.jpg",
    imageAlt: "Calm warm study desk representing Invytra Learning 1:1 tutoring",
  },
  {
    id: "projects",
    code: "02",
    tab: "Create",
    title: "Turning ideas into digital products",
    detail: "Websites, full-stack apps & software builds with complete handover.",
    href: "/projects",
    imagePath: "/images/division-projects.jpg",
    imageAlt: "Minimalist studio monitor and laptop representing Invytra Projects",
  },
  {
    id: "events",
    code: "03",
    tab: "Celebrate",
    title: "Creating memorable digital experiences",
    detail: "Bespoke celebration websites with itineraries, maps & live RSVPs.",
    href: "/events",
    imagePath: "/images/division-events.jpg",
    imageAlt: "Warm ivory stationery, burnt orange silk ribbon, and mobile invitation",
  },
] as const;

export function HeroStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIdx] ?? HERO_SLIDES[0];

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-warm-grey bg-soft-white"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_75%_35%,#000_20%,transparent_85%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-warm-grey bg-warm-ivory px-3.5 py-1.5 shadow-[0_1px_2px_rgba(37,37,37,0.04)]">
              <span className="h-2 w-2 rounded-full bg-burnt-orange" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-charcoal sm:text-[11px] sm:tracking-[0.18em]">
                BUILD A <span className="text-burnt-orange">BRIGHTER</span>{" "}
                TOMORROW
              </span>
            </div>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[38px] font-bold leading-[1.04] tracking-[-0.035em] text-charcoal sm:text-[54px] lg:text-[64px] lg:leading-[1.02]"
            >
              Ideas deserve more than imagination
              <span className="text-burnt-orange">.</span>
            </h1>

            <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.68] text-muted sm:mt-6 sm:text-[17px]">
              We bring technology, creativity and learning together to create
              meaningful digital experiences.
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <PixelButton
                label="Explore Invytra"
                href="#divisions-showcase"
                className="w-full justify-between sm:w-auto sm:justify-center"
              />
              <Link
                href="/work"
                className="inline-flex h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-warm-grey bg-soft-white px-5 text-sm font-medium text-charcoal transition-colors hover:border-charcoal/35 hover:bg-warm-ivory sm:w-auto"
              >
                <span>Discover What We Do</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Supplied Brand Crest Anchor */}
            <div className="mt-9 flex items-center gap-4 border-t border-warm-grey pt-6">
              <Link
                href="/about"
                className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-charcoal/15 transition-transform hover:scale-105"
                aria-label="About Invytra"
              >
                <Image
                  src={BRAND.markPath}
                  alt="Invytra Ribbon Emblem"
                  width={48}
                  height={48}
                  priority
                  className="h-full w-full object-contain p-1.5"
                />
              </Link>
              <div>
                <p className="font-display text-xs font-bold tracking-[0.14em] text-charcoal uppercase">
                  {BRAND.motto}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  Learning &middot; Projects &middot; Events
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Studio Showcase Stage (Crisp on both Mobile & Desktop) */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[24px] border border-warm-grey bg-warm-ivory p-3 shadow-[0_28px_60px_-38px_rgba(37,37,37,0.32)] sm:p-4">
              {/* Interactive Pillar Switcher Bar */}
              <div
                role="tablist"
                aria-label="Preview Invytra showcase"
                className="mb-3 grid grid-cols-4 gap-1.5 rounded-xl border border-warm-grey bg-soft-white p-1"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setPaused(true);
                        setActiveIdx(idx);
                      }}
                      className={`rounded-lg px-2 py-2 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors sm:text-[11px] ${
                        isActive
                          ? "bg-charcoal text-soft-white"
                          : "text-muted hover:text-charcoal"
                      }`}
                    >
                      {slide.tab}
                    </button>
                  );
                })}
              </div>

              {/* Animated Visual Viewport */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-charcoal sm:aspect-[16/11]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={current.imagePath}
                      alt={current.imageAlt}
                      fill
                      priority={activeIdx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                />

                {/* Bottom Caption Bar inside Frame */}
                <Link
                  href={current.href}
                  className="group absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/85 px-4 py-3 text-warm-ivory backdrop-blur-md transition-colors hover:border-burnt-orange/60 sm:inset-x-4 sm:bottom-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-burnt-orange">
                        {current.code === "00"
                          ? "INVYTRA STUDIO"
                          : `${current.code} · ${current.tab}`}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-display text-sm font-semibold text-soft-white">
                      {current.title}
                    </p>
                    <p className="hidden truncate text-xs text-warm-ivory/70 sm:block">
                      {current.detail}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-warm-ivory/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-burnt-orange"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
