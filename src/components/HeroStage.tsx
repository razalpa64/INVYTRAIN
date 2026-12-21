import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CornerFillet } from "@/components/CornerFillet";
import { ShapeButton } from "@/components/ShapeButton";
import { BRAND } from "@/data/brand";

export function HeroStage() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-soft-white pt-2 pb-8 sm:pt-3 lg:pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Full-Bleed Architectural Rounded Hero Stage with Sculpted Concave Cutouts */}
        <div className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[24px] bg-charcoal sm:min-h-[600px] sm:rounded-[32px] lg:min-h-[640px] lg:rounded-[36px]">
          {/* Editorial Artwork & Warm Atmospheric Depth Scrim */}
          <Image
            src="/images/hero-editorial.jpg"
            alt="Warm ivory travertine stone and burnt-orange sculptural studio lighting representing Invytra"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1440px"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#14100D]/55 via-charcoal/15 to-transparent"
          />

          {/* TOP-LEFT SCULPTED SOFT-WHITE HEADLINE & STEPPED CTA CUTOUT */}
          <div className="relative z-20 flex flex-col items-start">
            {/* Step 1: Primary Headline Block */}
            <div className="relative max-w-[93%] rounded-br-[24px] bg-soft-white pr-5 pb-4 pt-2 sm:max-w-[650px] sm:rounded-br-[32px] sm:pr-10 sm:pb-6 sm:pt-3 lg:max-w-[770px] lg:pr-12 lg:pb-7">
              <CornerFillet
                corner="tl"
                className="absolute left-full top-0 h-6 w-6 text-soft-white sm:h-8 sm:w-8"
              />
              <CornerFillet
                corner="tl"
                className="absolute left-0 top-full h-6 w-6 text-soft-white sm:h-8 sm:w-8 lg:hidden"
              />

              <div className="inline-flex items-center gap-2 rounded-full border border-warm-grey bg-warm-ivory/90 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-burnt-orange" />
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-charcoal sm:text-[11px]">
                  BUILD A <span className="text-burnt-orange">BRIGHTER</span>{" "}
                  TOMORROW
                </span>
              </div>

              <h1
                id="hero-title"
                className="mt-4 font-display text-[36px] font-semibold leading-[1.03] tracking-[-0.035em] text-charcoal sm:mt-5 sm:text-[56px] lg:text-[68px] lg:leading-[1.01]"
              >
                Ideas deserve more than imagination
                <span className="text-burnt-orange">.</span>
              </h1>
            </div>

            {/* Step 2: Stepped Supporting Copy & ShapeButton CTA Cutout */}
            <div className="relative max-w-[88%] rounded-br-[24px] bg-soft-white pr-5 pb-4 sm:max-w-[540px] sm:rounded-br-[32px] sm:pr-8 sm:pb-6 lg:max-w-[590px]">
              <CornerFillet
                corner="tl"
                className="absolute left-full top-0 hidden h-6 w-6 text-soft-white sm:block sm:h-8 sm:w-8"
              />
              <CornerFillet
                corner="tl"
                className="absolute left-0 top-full h-6 w-6 text-soft-white sm:h-8 sm:w-8"
              />

              <p className="max-w-[42ch] text-[14px] leading-[1.6] text-muted sm:text-[16px]">
                We bring technology, creativity and learning together to craft
                software products, 1:1 education, and digital event experiences.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ShapeButton
                  label="Explore Invytra"
                  href="#divisions-showcase"
                  variant="dark"
                />
                <Link
                  href="/work"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-warm-grey bg-warm-ivory/65 px-5 text-[13.5px] font-medium text-charcoal transition-colors hover:border-charcoal/40 hover:bg-warm-ivory"
                >
                  <span>Discover What We Do</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* BOTTOM ROW INSIDE HERO STAGE */}
          <div className="relative z-20 mt-14 flex items-end justify-between sm:mt-16">
            {/* Subtle Division Quick-Jump Pills over Dark Photo Scrim */}
            <div className="hidden flex-wrap items-center gap-2 pb-6 pl-6 sm:flex lg:pb-8 lg:pl-8">
              {[
                { num: "01", label: "Learning", href: "/learning" },
                { num: "02", label: "Projects", href: "/projects" },
                { num: "03", label: "Events", href: "/events" },
              ].map((div) => (
                <Link
                  key={div.num}
                  href={div.href}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-xs font-medium text-soft-white backdrop-blur-md transition-colors hover:border-burnt-orange hover:bg-burnt-orange"
                >
                  <span className="font-mono text-[10px] text-burnt-orange group-hover:text-soft-white">
                    {div.num}
                  </span>
                  <span>{div.label}</span>
                </Link>
              ))}
            </div>

            {/* Bottom-Right Sculpted Studio Seal Cutout */}
            <div className="relative ml-auto rounded-tl-[24px] bg-soft-white pl-4 pt-3 sm:rounded-tl-[28px] sm:pl-6 sm:pt-4">
              <CornerFillet
                corner="br"
                className="absolute bottom-0 right-full h-6 w-6 text-soft-white sm:h-7 sm:w-7"
              />
              <CornerFillet
                corner="br"
                className="absolute bottom-full right-0 h-6 w-6 text-soft-white sm:h-7 sm:w-7"
              />

              <Link
                href="/about"
                className="group flex items-center gap-3 pr-1 pb-1"
              >
                <span className="h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-charcoal/15 sm:h-11 sm:w-11">
                  <Image
                    src={BRAND.markPath}
                    alt="INVYTRA Ribbon Mark"
                    width={44}
                    height={44}
                    priority
                    className="h-full w-full object-contain p-1.5"
                  />
                </span>
                <span>
                  <span className="block font-display text-[11px] font-bold tracking-[0.14em] text-charcoal group-hover:text-burnt-orange sm:text-xs">
                    {BRAND.motto}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] text-muted">
                    Studio &middot; Kerala, India
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
