"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const HERO_SLIDES = [
  {
    src: "/images/hero-slide-studio.jpg",
    alt: "Sunlit honed travertine desk with brushed-aluminum laptop, walnut notebook, brass pen, and espresso cup",
    label: "Studio Craft",
    positionClass: "object-[74%_center] md:object-[center_62%]",
  },
  {
    src: "/images/hero-slide-craft.jpg",
    alt: "Minimal architectural studio corner with matte walnut shelving, terracotta vessel, dark display, and travertine counter",
    label: "Digital Products",
    positionClass: "object-[74%_center] md:object-[center_62%]",
  },
  {
    src: "/images/hero-slide-atelier.jpg",
    alt: "Golden-hour travertine table with charcoal tablet stand, silk-tied cotton stationery, and ceramic stem vase",
    label: "Events & Learning",
    positionClass: "object-[74%_center] md:object-[center_62%]",
  },
  {
    src: "/images/hero-editorial.jpg",
    alt: "Warm ivory travertine stone and burnt-orange sculptural architecture representing Invytra",
    label: "Brand Foundation",
    positionClass: "object-center",
  },
] as const;

export function HeroMediaReel() {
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

  return (
    <>
      {HERO_SLIDES.map((slide, idx) => {
        const active = idx === activeIdx;
        return (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={idx === 0}
            sizes="(max-width: 768px) 100vw, 1440px"
            className={`object-cover ${slide.positionClass} transition-all duration-1000 ease-out ${
              active
                ? "opacity-100 scale-100"
                : "pointer-events-none opacity-0 scale-[1.035]"
            }`}
          />
        );
      })}

      {/* Subtle atmospheric contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#14100D]/55 via-charcoal/15 to-transparent"
      />

      {/* Top-right minimal MadeByShape-style reel indicators */}
      <div
        aria-label="Hero showcase slides"
        className="absolute right-3.5 top-3.5 z-20 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1.5 backdrop-blur-md md:right-6 md:top-6"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show slide ${idx + 1}: ${slide.label}`}
              aria-pressed={active}
              onClick={() => {
                setPaused(true);
                setActiveIdx(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active
                  ? "w-5 bg-burnt-orange"
                  : "w-1.5 bg-white/45 hover:bg-white/80"
              }`}
            />
          );
        })}
      </div>
    </>
  );
}
