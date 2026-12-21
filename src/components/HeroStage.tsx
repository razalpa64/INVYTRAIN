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
      className="bg-soft-white pt-4 pb-8 sm:pt-5 md:pt-3 lg:pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Mobile: Clean Editorial Stack above Full-Width Artwork Card | PC (md+): Sculpted Concave Cutout Stage */}
        <div className="flex flex-col gap-6 md:relative md:min-h-[600px] md:gap-0 md:justify-between md:overflow-hidden md:rounded-[32px] md:bg-charcoal lg:min-h-[640px] lg:rounded-[36px]">
          {/* FOREGROUND COPY (Plain full-width editorial flow on mobile; stepped concave cutouts on PC) */}
          <div className="relative z-20 flex flex-col items-start">
            {/* Step 1: Primary Headline Block */}
            <div className="relative w-full md:w-auto md:max-w-[650px] md:rounded-br-[32px] md:bg-soft-white md:pr-10 md:pb-6 md:pt-3 lg:max-w-[770px] lg:pr-12 lg:pb-7">
              <CornerFillet
                corner="tl"
                className="absolute left-full top-0 hidden h-8 w-8 text-soft-white md:block"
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
                className="mt-4 font-display text-[36px] font-semibold leading-[1.03] tracking-[-0.035em] text-charcoal sm:text-[52px] md:mt-5 md:text-[56px] lg:text-[68px] lg:leading-[1.01]"
              >
                Ideas deserve more than imagination
                <span className="text-burnt-orange">.</span>
              </h1>
            </div>

            {/* Step 2: Supporting Copy & ShapeButton CTA Cutout */}
            <div className="relative mt-3.5 w-full md:mt-0 md:w-auto md:max-w-[540px] md:rounded-br-[32px] md:bg-soft-white md:pr-8 md:pb-6 lg:max-w-[590px]">
              <CornerFillet
                corner="tl"
                className="absolute left-full top-0 hidden h-8 w-8 text-soft-white md:block"
              />
              <CornerFillet
                corner="tl"
                className="absolute left-0 top-full hidden h-8 w-8 text-soft-white md:block"
              />

              <p className="max-w-[42ch] text-[15px] leading-[1.6] text-muted sm:text-[16px]">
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

          {/* VISUAL ARTWORK CONTAINER (Dedicated full-width rounded card on mobile; dissolves via md:contents on PC) */}
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-charcoal md:contents">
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

            {/* BOTTOM ROW INSIDE ARTWORK FRAME */}
            <div className="relative z-20 flex h-full items-end justify-between md:mt-16 md:h-auto">
              {/* Division Quick-Jump Pills over Dark Photo Scrim */}
              <div className="hidden flex-wrap items-center gap-2 pb-6 pl-6 md:flex lg:pb-8 lg:pl-8">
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

              {/* Bottom-Right Sculpted Studio Seal Cutout (Exact 20px / 28px concave fillet match) */}
              <div className="relative ml-auto rounded-tl-[20px] bg-soft-white pl-3.5 pt-2.5 md:rounded-tl-[28px] md:pl-6 md:pt-4">
                <CornerFillet
                  corner="br"
                  className="absolute bottom-0 right-full h-5 w-5 text-soft-white md:h-7 md:w-7"
                />
                <CornerFillet
                  corner="br"
                  className="absolute bottom-full right-0 h-5 w-5 text-soft-white md:h-7 md:w-7"
                />

                <Link
                  href="/about"
                  className="group flex items-center gap-2.5 pr-1 pb-1 md:gap-3"
                >
                  <span className="h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-charcoal/15 md:h-11 md:w-11">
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
                    <span className="block font-display text-[10.5px] font-bold tracking-[0.14em] text-charcoal group-hover:text-burnt-orange md:text-xs">
                      {BRAND.motto}
                    </span>
                    <span className="mt-0.5 block font-mono text-[9.5px] text-muted md:text-[10px]">
                      Studio &middot; Kerala, India
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
