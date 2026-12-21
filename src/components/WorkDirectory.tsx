"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { CornerFillet } from "@/components/CornerFillet";
import { SELECTED_WORK, type WorkDivision } from "@/data/work";

type FilterOption = "All" | WorkDivision;

const FILTERS: FilterOption[] = ["All", "Product", "Projects", "Events"];

export function WorkDirectory() {
  const [filter, setFilter] = useState<FilterOption>("All");

  const items =
    filter === "All"
      ? SELECTED_WORK
      : SELECTED_WORK.filter((item) => item.division === filter);

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter work by division or product"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((option) => {
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(option)}
              className={`h-9 rounded-full px-4 text-xs font-medium transition-colors sm:h-10 sm:px-5 sm:text-sm ${
                active
                  ? "bg-charcoal text-soft-white"
                  : "border border-warm-grey bg-soft-white text-charcoal hover:border-charcoal/35"
              }`}
            >
              {option === "Product" ? "Invytra Products" : option}
            </button>
          );
        })}
      </div>

      {/* Detailed Showcase Grid */}
      <div className="mt-10 space-y-8">
        {items.map((item) => (
          <article
            key={item.slug}
            id={item.slug}
            className="grid grid-cols-1 gap-8 rounded-3xl border border-warm-grey bg-soft-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-warm-grey bg-warm-ivory">
                <Image
                  src={item.imagePath}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="relative z-10 inline-flex items-center gap-2 rounded-br-[18px] bg-soft-white px-3.5 py-2">
                  <CornerFillet
                    corner="tl"
                    className="absolute left-full top-0 h-4 w-4 text-soft-white"
                  />
                  <CornerFillet
                    corner="tl"
                    className="absolute left-0 top-full h-4 w-4 text-soft-white"
                  />
                  <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                    {item.verificationStatus === "verified-product"
                      ? "Live Invytra Product"
                      : `Invytra ${item.division}`}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-burnt-orange">
                  {item.division} {"//"} {item.category}
                </span>
                <span className="rounded-full border border-warm-grey bg-warm-ivory px-3 py-0.5 font-mono text-[10px] text-charcoal">
                  {item.verificationStatus === "verified-product"
                    ? "Live Invytra Product"
                    : "Invytra Offering"}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                {item.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {item.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-warm-grey pt-4">
                {item.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm text-charcoal"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-burnt-orange"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {item.stackOrFormat.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-warm-ivory px-2.5 py-1 font-mono text-[11px] text-charcoal"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-charcoal px-5 text-xs font-medium text-soft-white transition-colors hover:bg-burnt-orange sm:w-auto"
                  >
                    <span>Visit Live Product</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={`/contact?division=${item.enquiryDivision}`}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-charcoal/20 px-5 text-xs font-medium text-charcoal transition-colors hover:border-charcoal sm:w-auto"
                >
                  <span>Enquire About Similar Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
