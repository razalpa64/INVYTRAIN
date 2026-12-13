"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PixelButton } from "@/components/PixelButton";
import { BRAND } from "@/data/brand";

const WIRES = [
  {
    id: "w1",
    d: "M -140 830 L 310 605 C 430 545, 560 535, 703 482",
    dur: "6.8s",
    del: "0s",
    color: "#E96A1D",
    shape: "circle",
  },
  {
    id: "w2",
    d: "M -110 875 L 335 650 C 460 590, 585 560, 736 499",
    dur: "7.4s",
    del: "-1.9s",
    color: "#252525",
    shape: "rect",
  },
  {
    id: "w3",
    d: "M -70 920 L 370 700 C 495 638, 620 595, 770 516",
    dur: "6.1s",
    del: "-3.4s",
    color: "#59351F",
    shape: "triangle",
  },
  {
    id: "w4",
    d: "M 60 950 L 420 770 C 540 710, 650 635, 736 499",
    dur: "7.9s",
    del: "-0.8s",
    color: "#E96A1D",
    shape: "diamond",
  },
  {
    id: "w5",
    d: "M 220 970 L 500 830 C 615 770, 695 655, 770 516",
    dur: "6.5s",
    del: "-4.1s",
    color: "#252525",
    shape: "circle",
  },
  {
    id: "w6",
    d: "M -170 785 L 280 560 C 415 492, 540 510, 703 482",
    dur: "7.1s",
    del: "-2.7s",
    color: "#59351F",
    shape: "rect",
  },
] as const;

const DOT_GRID_COLORS = [
  "#E96A1D", "#FAF9F6", "#D8CFC2", "#59351F", "#FAF9F6", "#E96A1D",
  "#252525", "#FAF9F6", "#E96A1D", "#FAF9F6", "#D8CFC2", "#FAF9F6",
  "#FAF9F6", "#E96A1D", "#FAF9F6", "#59351F", "#FAF9F6", "#D8CFC2",
  "#D8CFC2", "#252525", "#FAF9F6", "#D8CFC2", "#E96A1D", "#FAF9F6",
  "#E96A1D", "#FAF9F6", "#59351F", "#FAF9F6", "#D8CFC2", "#252525",
  "#FAF9F6", "#D8CFC2", "#E96A1D", "#FAF9F6", "#252525", "#E96A1D",
];

const MOBILE_CORE_MATRIX = [
  "#E96A1D", "#FAF9F6", "#59351F", "#E96A1D",
  "#FAF9F6", "#E96A1D", "#FAF9F6", "#59351F",
  "#59351F", "#FAF9F6", "#E96A1D", "#FAF9F6",
];

const MOBILE_STACK_LAYERS = [
  {
    step: "01 · LEARN",
    title: "Live 1:1 Mentoring",
    badge: "PERSONAL PACE",
    href: "/learning",
    bgClass: "bg-charcoal text-soft-white",
    stepClass: "text-burnt-orange",
    badgeClass: "bg-burnt-orange/25 text-warm-ivory",
    offsetClass: "mr-4",
  },
  {
    step: "02 · CREATE",
    title: "Software & Azhumathi Mayam",
    badge: "FULL CODE + DOCS",
    href: "/projects",
    bgClass: "bg-deep-brown text-soft-white",
    stepClass: "text-[#F2A673]",
    badgeClass: "bg-soft-white/15 text-warm-ivory",
    offsetClass: "mx-2",
  },
  {
    step: "03 · CELEBRATE",
    title: "Bespoke Digital Event Hubs",
    badge: "LIVE GUEST RSVP",
    href: "/events",
    bgClass: "bg-burnt-orange text-soft-white",
    stepClass: "text-warm-ivory/90",
    badgeClass: "bg-black/20 text-soft-white",
    offsetClass: "ml-4",
  },
] as const;

export function HeroStage() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-soft-white"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative grid items-start lg:min-h-[700px]">
          {/* Mobile Purpose-Crafted Architectural Stack (Zero blurry SVG keyhole or tilted micro-text) */}
          <div className="order-2 mt-6 pb-8 lg:hidden">
            <div className="studio-grid-bg relative overflow-hidden rounded-2xl border border-warm-grey bg-warm-ivory/70 p-4 shadow-[0_24px_50px_-34px_rgba(37,37,37,0.28)]">
              <div className="mb-3 flex items-center justify-between border-b border-warm-grey/80 pb-2.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-deep-brown">
                  Invytra Architecture
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-burnt-orange">
                  <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                  3 Divisions
                </span>
              </div>

              {/* Three Layered Deliverable Cards */}
              <div className="space-y-2">
                {MOBILE_STACK_LAYERS.map((layer) => (
                  <Link
                    key={layer.step}
                    href={layer.href}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 shadow-[0_8px_20px_-10px_rgba(37,37,37,0.45)] transition-transform active:scale-[0.99] ${layer.bgClass} ${layer.offsetClass}`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] ${layer.stepClass}`}
                      >
                        {layer.step}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-[13.5px] font-semibold tracking-tight">
                        {layer.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.08em] ${layer.badgeClass}`}
                    >
                      {layer.badge}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Animated Signal Conduits Flowing Down Into Core Hub */}
              <div
                aria-hidden="true"
                className="mx-auto grid h-7 w-44 grid-cols-3 place-items-center"
              >
                <div className="relative h-full w-[1.5px] overflow-hidden bg-charcoal/20">
                  <span
                    className="mobile-rail-drop absolute left-[-1.5px] top-0 h-2 w-[4.5px] rounded-full bg-charcoal"
                    style={{ "--rdur": "2.2s", "--rdel": "0s" } as CSSProperties}
                  />
                </div>
                <div className="relative h-full w-[1.5px] overflow-hidden bg-burnt-orange/30">
                  <span
                    className="mobile-rail-drop absolute left-[-1.5px] top-0 h-2 w-[4.5px] rounded-full bg-burnt-orange"
                    style={{ "--rdur": "2.2s", "--rdel": "-0.7s" } as CSSProperties}
                  />
                </div>
                <div className="relative h-full w-[1.5px] overflow-hidden bg-deep-brown/25">
                  <span
                    className="mobile-rail-drop absolute left-[-1.5px] top-0 h-2 w-[4.5px] rounded-full bg-deep-brown"
                    style={{ "--rdur": "2.2s", "--rdel": "-1.4s" } as CSSProperties}
                  />
                </div>
              </div>

              {/* Obsidian Core Hub Module */}
              <Link
                href="/about"
                className="relative flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A] p-3.5 text-warm-ivory shadow-[0_14px_30px_-14px_rgba(10,10,10,0.65)]"
              >
                <span
                  aria-hidden="true"
                  className="mobile-hub-scan pointer-events-none absolute top-0 left-0 h-[1.5px] w-16 bg-gradient-to-r from-transparent via-burnt-orange to-transparent"
                />
                <div className="flex min-w-0 items-center gap-3">
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-black ring-1 ring-white/15">
                    <Image
                      src={BRAND.markPath}
                      alt="INVYTRA"
                      width={40}
                      height={40}
                      priority
                      className="h-full w-full object-contain p-1"
                    />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-xs font-bold tracking-[0.16em] text-soft-white">
                      {BRAND.name}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.12em] text-warm-ivory/65">
                      {BRAND.motto}
                    </span>
                  </div>
                </div>

                {/* Architectural Signal Dot Grid */}
                <div
                  aria-hidden="true"
                  className="grid shrink-0 grid-cols-4 gap-1 rounded-lg bg-white/[0.04] p-2 ring-1 ring-white/10"
                >
                  {MOBILE_CORE_MATRIX.map((color, idx) => (
                    <span
                      key={idx}
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: color,
                        opacity: idx % 2 === 0 ? 0.92 : 0.48,
                      }}
                    />
                  ))}
                </div>
              </Link>
            </div>
          </div>

          {/* Desktop Isometric SVG Stage (100% unchanged visual architecture) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:col-start-1 lg:row-start-1 lg:block lg:overflow-visible"
          >
            <div className="w-full">
              <svg
                viewBox="0 0 1200 780"
                fill="none"
                className="h-auto w-full overflow-visible"
              >
              <defs>
                <radialGradient id="isoShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#BCAE9B" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#BCAE9B" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="isoSweep" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>

                <clipPath id="cCharcoal">
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    transform="matrix(1,.42,-1,.42,890,518)"
                  />
                  <rect x="710" y="446" width="360" height="72" />
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    transform="matrix(1,.42,-1,.42,890,446)"
                  />
                </clipPath>

                <clipPath id="cIvory">
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    transform="matrix(1,.42,-1,.42,890,374)"
                  />
                  <rect x="710" y="302" width="360" height="72" />
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    transform="matrix(1,.42,-1,.42,890,302)"
                  />
                </clipPath>

                <clipPath id="cOrange">
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    transform="matrix(1,.42,-1,.42,890,230)"
                  />
                  <rect x="710" y="158" width="360" height="72" />
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    transform="matrix(1,.42,-1,.42,890,158)"
                  />
                </clipPath>

                <clipPath id="topFaceCharcoal">
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    transform="matrix(1,.42,-1,.42,890,446)"
                  />
                </clipPath>

                <clipPath id="isoSlot1">
                  <polygon points="-1162,-660 2838,1020 2838,-2980 -1162,-4660" />
                </clipPath>
                <clipPath id="isoSlot2">
                  <polygon points="-1110,-682 2890,998 2890,-3002 -1110,-4682" />
                </clipPath>
                <clipPath id="isoSlot3">
                  <polygon points="-1058,-704 2942,976 2942,-3024 -1058,-4704" />
                </clipPath>

                <g id="isoCardBase">
                  <rect
                    x="0"
                    y="4"
                    width="162"
                    height="48"
                    rx="6"
                    fill="#59351F"
                    opacity="0.22"
                  />
                  <rect x="0" y="0" width="162" height="48" rx="6" />
                  <rect
                    x="16"
                    y="19"
                    width="112"
                    height="2.5"
                    rx="1.25"
                    fill="#FAF9F6"
                    opacity="0.34"
                  />
                  <rect
                    x="16"
                    y="24"
                    width="82"
                    height="2.5"
                    rx="1.25"
                    fill="#FAF9F6"
                    opacity="0.26"
                  />
                </g>
              </defs>

              <g transform="translate(-45, 42)">
                {/* Incoming Isometric Architecture Rails */}
                <g stroke="#DDD4C6" strokeWidth="1.8" strokeLinecap="round">
                  {WIRES.map((wire) => (
                    <path key={wire.id} d={wire.d} />
                  ))}
                </g>

                {/* Moving Pulses along Incoming Isometric Rails */}
                <g>
                  {WIRES.map((wire) => {
                    const style = {
                      "--p": `path("${wire.d}")`,
                      "--dur": wire.dur,
                      "--del": wire.del,
                    } as CSSProperties;

                    if (wire.shape === "circle") {
                      return (
                        <circle
                          key={wire.id}
                          r="4.5"
                          fill={wire.color}
                          className="iso-pulse"
                          style={style}
                        />
                      );
                    }
                    if (wire.shape === "rect") {
                      return (
                        <rect
                          key={wire.id}
                          x="-5"
                          y="-3.5"
                          width="10"
                          height="7"
                          rx="2"
                          fill={wire.color}
                          className="iso-pulse"
                          style={style}
                        />
                      );
                    }
                    if (wire.shape === "diamond") {
                      return (
                        <polygon
                          key={wire.id}
                          points="0,-4 7,0 0,4 -7,0"
                          fill={wire.color}
                          className="iso-pulse"
                          style={style}
                        />
                      );
                    }
                    return (
                      <polygon
                        key={wire.id}
                        points="5,0 -4,4.5 -4,-4.5"
                        fill={wire.color}
                        className="iso-pulse"
                        style={style}
                      />
                    );
                  })}
                </g>

                <ellipse cx="890" cy="614" rx="220" ry="32" fill="url(#isoShadow)" />

                {/* SLAB 1 (BOTTOM): CHARCOAL INFRASTRUCTURE */}
                <g>
                  <g clipPath="url(#cCharcoal)">
                    <rect x="710" y="356" width="360" height="290" fill="#252525" />
                    <path
                      d="M890 516 L1070 426 L1070 518 L890 608 Z"
                      fill="#161616"
                    />
                  </g>
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    fill="#343434"
                    transform="matrix(1,.42,-1,.42,890,446)"
                  />
                  <rect
                    x="-79"
                    y="-79"
                    width="158"
                    height="158"
                    rx="13"
                    fill="#2A2A2A"
                    transform="matrix(1,.42,-1,.42,890,446)"
                  />
                  <g transform="matrix(1,.42,-1,.42,890,446)">
                    <rect
                      x="-79"
                      y="-79"
                      width="158"
                      height="158"
                      rx="13"
                      fill="none"
                      stroke="#444444"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <g clipPath="url(#topFaceCharcoal)">
                      <rect
                        className="iso-scan"
                        x="-90"
                        y="-10"
                        width="180"
                        height="20"
                        fill="url(#isoSweep)"
                      />
                    </g>
                    {DOT_GRID_COLORS.map((color, idx) => {
                      const row = Math.floor(idx / 6);
                      const col = idx % 6;
                      return (
                        <circle
                          key={idx}
                          cx={-55 + col * 22}
                          cy={-55 + row * 22}
                          r="5"
                          fill={color}
                          opacity={0.85}
                        >
                          <animate
                            attributeName="opacity"
                            values="0.95;0.3;0.95"
                            dur={`${2.2 + (idx % 5) * 0.4}s`}
                            begin={`-${(idx % 7) * 0.45}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      );
                    })}
                  </g>

                  <g transform="matrix(1,-.42,0,1,890,524)">
                    <rect
                      x="38"
                      y="28"
                      width="130"
                      height="22"
                      rx="6"
                      fill="#000000"
                      opacity="0.45"
                    />
                    <rect
                      x="35"
                      y="25"
                      width="130"
                      height="22"
                      rx="6"
                      fill="#FAF9F6"
                      stroke="#252525"
                      strokeWidth="0.8"
                    />
                    <circle cx="48" cy="36" r="3.2" fill="#E96A1D" />
                    <text
                      x="58"
                      y="39.5"
                      fontSize="9.5"
                      fontWeight="600"
                      fill="#252525"
                    >
                      Invytra Foundation
                    </text>
                  </g>
                </g>

                {/* Vertical Connector Pulses */}
                <g
                  strokeWidth="1.2"
                  strokeDasharray="3.5 4"
                  strokeLinecap="round"
                  strokeOpacity="0.7"
                >
                  <path d="M775 440 v-56" stroke="#E96A1D" />
                  <path d="M845 452 v-56" stroke="#59351F" />
                  <path d="M935 462 v-56" stroke="#252525" />
                  <path d="M1005 446 v-56" stroke="#E96A1D" />
                </g>

                {/* SLAB 2 (MIDDLE): WARM IVORY STUDIO LAYER */}
                <g
                  className="iso-kick"
                  style={
                    {
                      "--kick-down": "1.6px",
                      "--kick-up": "-0.8px",
                      animationDelay: "1.2s",
                    } as CSSProperties
                  }
                >
                  <g clipPath="url(#cIvory)">
                    <rect x="710" y="212" width="360" height="290" fill="#DFD5C5" />
                    <path
                      d="M890 372 L1070 282 L1070 374 L890 464 Z"
                      fill="#C6B9A4"
                    />
                  </g>
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    fill="#F3EEE6"
                    transform="matrix(1,.42,-1,.42,890,302)"
                  />
                  <g transform="matrix(1,.42,-1,.42,890,302)">
                    <rect
                      x="-79"
                      y="-79"
                      width="158"
                      height="158"
                      rx="13"
                      fill="none"
                      stroke="#D3C7B5"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <g
                      transform="translate(-44, 42)"
                      stroke="#59351F"
                      strokeWidth="2.5"
                      fill="none"
                    >
                      <circle cx="0" cy="0" r="10" fill="#FAF9F6" />
                      <path d="M7 7 L14 14" strokeLinecap="round" />
                    </g>
                    <g transform="translate(2, 46)" fill="#D99B72">
                      <rect x="-14" y="-4" width="8" height="16" rx="2" />
                      <rect x="-2" y="-12" width="8" height="24" rx="2" />
                      <rect x="10" y="-19" width="8" height="31" rx="2" fill="#E96A1D" />
                    </g>
                    <g transform="translate(46, 0)">
                      <rect
                        x="-11"
                        y="-13"
                        width="22"
                        height="26"
                        rx="3.5"
                        fill="#FAF9F6"
                        stroke="#59351F"
                        strokeWidth="2"
                      />
                      <path
                        d="M-5 -5 h10 M-5 1 h10 M-5 7 h6"
                        stroke="#E96A1D"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>

                  <g transform="matrix(1,-.42,0,1,890,380)">
                    <rect
                      x="32"
                      y="28"
                      width="150"
                      height="22"
                      rx="6"
                      fill="#59351F"
                      opacity="0.35"
                    />
                    <rect
                      x="29"
                      y="25"
                      width="150"
                      height="22"
                      rx="6"
                      fill="#FAF9F6"
                      stroke="#59351F"
                      strokeWidth="0.7"
                    />
                    <circle cx="42" cy="36" r="3.2" fill="#E96A1D" />
                    <text
                      x="52"
                      y="39.5"
                      fontSize="9"
                      fontWeight="600"
                      fill="#59351F"
                    >
                      Learn · Create · Celebrate
                    </text>
                  </g>
                </g>

                {/* SLAB 3 (TOP): BURNT ORANGE OUTPUT + RISING CARDS */}
                <g
                  className="iso-kick"
                  style={
                    {
                      "--kick-down": "2.8px",
                      "--kick-up": "-1.4px",
                      animationDelay: "0s",
                    } as CSSProperties
                  }
                >
                  <g clipPath="url(#cOrange)">
                    <rect x="710" y="68" width="360" height="290" fill="#D45B12" />
                    <path
                      d="M890 228 L1070 138 L1070 230 L890 320 Z"
                      fill="#9E3E08"
                    />
                  </g>
                  <rect
                    x="-90"
                    y="-90"
                    width="180"
                    height="180"
                    rx="17"
                    fill="#F28540"
                    transform="matrix(1,.42,-1,.42,890,158)"
                  />
                  <g transform="matrix(1,.42,-1,.42,890,158)">
                    <rect
                      x="-79"
                      y="-79"
                      width="158"
                      height="158"
                      rx="13"
                      fill="none"
                      stroke="#FAD2B8"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <rect x="-74" y="46" width="148" height="11" rx="5.5" fill="#B34A0E" />
                    <rect x="-74" y="-6" width="148" height="11" rx="5.5" fill="#B34A0E" />
                    <rect x="-74" y="-58" width="148" height="11" rx="5.5" fill="#B34A0E" />
                  </g>

                  <g transform="matrix(1,-.42,0,1,890,236)">
                    <rect
                      x="38"
                      y="28"
                      width="134"
                      height="22"
                      rx="6"
                      fill="#59351F"
                      opacity="0.4"
                    />
                    <rect
                      x="35"
                      y="25"
                      width="134"
                      height="22"
                      rx="6"
                      fill="#FAF9F6"
                      stroke="#D45B12"
                      strokeWidth="0.7"
                    />
                    <circle cx="48" cy="36" r="3.2" fill="#E96A1D" />
                    <text
                      x="58"
                      y="39.5"
                      fontSize="9.2"
                      fontWeight="600"
                      fill="#59351F"
                    >
                      Tailored Deliverables
                    </text>
                  </g>

                  {/* RISING CARDS WAVE A */}
                  <g
                    className="iso-card iso-card-group-a"
                    style={{ "--g": "0s" } as CSSProperties}
                  >
                    <g clipPath="url(#isoSlot3)">
                      <g className="iso-card-rise-3">
                        <g transform="matrix(1,.42,0,1,868,36) scale(1.02,1.12)">
                          <use href="#isoCardBase" fill="#E96A1D" />
                          <text
                            x="16"
                            y="13"
                            fontSize="8.5"
                            fontWeight="700"
                            fill="#FAF9F6"
                          >
                            03 · Celebrate — Events
                          </text>
                          <rect
                            x="16"
                            y="31"
                            width="64"
                            height="9"
                            rx="4.5"
                            fill="#FAF9F6"
                            fillOpacity="0.18"
                          />
                          <text
                            x="48"
                            y="37.2"
                            fontSize="4.2"
                            fontWeight="700"
                            fill="#FAF9F6"
                            textAnchor="middle"
                          >
                            LIVE GUEST RSVP
                          </text>
                        </g>
                      </g>
                    </g>

                    <g clipPath="url(#isoSlot2)">
                      <g className="iso-card-rise-2">
                        <g transform="matrix(1,.42,0,1,816,58) scale(1.02,1.12)">
                          <use href="#isoCardBase" fill="#59351F" />
                          <text
                            x="16"
                            y="13"
                            fontSize="8.5"
                            fontWeight="700"
                            fill="#FAF9F6"
                          >
                            02 · Create — Projects
                          </text>
                          <rect
                            x="16"
                            y="31"
                            width="68"
                            height="9"
                            rx="4.5"
                            fill="#FAF9F6"
                            fillOpacity="0.18"
                          />
                          <text
                            x="50"
                            y="37.2"
                            fontSize="4.2"
                            fontWeight="700"
                            fill="#F3EEE6"
                            textAnchor="middle"
                          >
                            FULL CODE + DOCS
                          </text>
                        </g>
                      </g>
                    </g>

                    <g clipPath="url(#isoSlot1)">
                      <g className="iso-card-rise-1">
                        <g transform="matrix(1,.42,0,1,764,80) scale(1.02,1.12)">
                          <use href="#isoCardBase" fill="#252525" />
                          <text
                            x="16"
                            y="13"
                            fontSize="8.5"
                            fontWeight="700"
                            fill="#FAF9F6"
                          >
                            01 · Learn — Mentoring
                          </text>
                          <rect
                            x="16"
                            y="31"
                            width="68"
                            height="9"
                            rx="4.5"
                            fill="#E96A1D"
                            fillOpacity="0.28"
                          />
                          <text
                            x="50"
                            y="37.2"
                            fontSize="4.2"
                            fontWeight="700"
                            fill="#F3EEE6"
                            textAnchor="middle"
                          >
                            1:1 PERSONAL PACE
                          </text>
                        </g>
                      </g>
                    </g>
                  </g>

                  {/* RISING CARDS WAVE B */}
                  <g
                    className="iso-card iso-card-group-b"
                    style={{ "--g": "7s" } as CSSProperties}
                  >
                    <g clipPath="url(#isoSlot3)">
                      <g className="iso-card-rise-3">
                        <g transform="matrix(1,.42,0,1,868,36) scale(1.02,1.12)">
                          <use href="#isoCardBase" fill="#E96A1D" />
                          <text
                            x="16"
                            y="13"
                            fontSize="8.5"
                            fontWeight="700"
                            fill="#FAF9F6"
                          >
                            Custom Event Hubs
                          </text>
                          <rect
                            x="16"
                            y="31"
                            width="68"
                            height="9"
                            rx="4.5"
                            fill="#FAF9F6"
                            fillOpacity="0.18"
                          />
                          <text
                            x="50"
                            y="37.2"
                            fontSize="4.2"
                            fontWeight="700"
                            fill="#FAF9F6"
                            textAnchor="middle"
                          >
                            WHATSAPP READY
                          </text>
                        </g>
                      </g>
                    </g>

                    <g clipPath="url(#isoSlot2)">
                      <g className="iso-card-rise-2">
                        <g transform="matrix(1,.42,0,1,816,58) scale(1.02,1.12)">
                          <use href="#isoCardBase" fill="#59351F" />
                          <text
                            x="16"
                            y="13"
                            fontSize="8.5"
                            fontWeight="700"
                            fill="#FAF9F6"
                          >
                            Azhumathi Mayam
                          </text>
                          <rect
                            x="16"
                            y="31"
                            width="68"
                            height="9"
                            rx="4.5"
                            fill="#FAF9F6"
                            fillOpacity="0.18"
                          />
                          <text
                            x="50"
                            y="37.2"
                            fontSize="4.2"
                            fontWeight="700"
                            fill="#F3EEE6"
                            textAnchor="middle"
                          >
                            INVYTRA PRODUCT
                          </text>
                        </g>
                      </g>
                    </g>

                    <g clipPath="url(#isoSlot1)">
                      <g className="iso-card-rise-1">
                        <g transform="matrix(1,.42,0,1,764,80) scale(1.02,1.12)">
                          <use href="#isoCardBase" fill="#252525" />
                          <text
                            x="16"
                            y="13"
                            fontSize="8.5"
                            fontWeight="700"
                            fill="#FAF9F6"
                          >
                            Viva Walkthroughs
                          </text>
                          <rect
                            x="16"
                            y="31"
                            width="68"
                            height="9"
                            rx="4.5"
                            fill="#E96A1D"
                            fillOpacity="0.28"
                          />
                          <text
                            x="50"
                            y="37.2"
                            fontSize="4.2"
                            fontWeight="700"
                            fill="#F3EEE6"
                            textAnchor="middle"
                          >
                            100% OWNERSHIP
                          </text>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </svg>
            </div>
          </div>

          {/* Foreground Left Editorial Copy (Uncrowded & cleanly aligned) */}
          <div className="relative z-20 order-1 max-w-[520px] pt-6 sm:pt-8 lg:order-none lg:col-start-1 lg:row-start-1 lg:pt-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 hidden rounded-[36px] bg-soft-white/80 backdrop-blur-md [mask-image:radial-gradient(110%_95%_at_36%_46%,#000_58%,transparent_100%)] lg:block"
            />

            <div className="inline-flex items-center gap-2 rounded-full border border-warm-grey bg-warm-ivory/95 px-3 py-1.5 shadow-[0_1px_2px_rgba(37,37,37,0.05)] sm:gap-2.5 sm:px-3.5">
              <span className="h-2 w-2 rounded-full bg-burnt-orange" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-charcoal sm:text-[11px] sm:tracking-[0.18em]">
                BUILD A <span className="text-burnt-orange">BRIGHTER</span>{" "}
                TOMORROW
              </span>
            </div>

            <h1
              id="hero-title"
              className="mt-5 font-display text-[36px] font-bold leading-[1.04] tracking-[-0.035em] text-charcoal sm:mt-6 sm:text-[54px] lg:text-[64px] lg:leading-[1.02]"
            >
              Ideas deserve more than imagination
              <span className="text-burnt-orange">.</span>
            </h1>

            <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.68] text-muted sm:mt-5 sm:text-[16px]">
              We bring technology, creativity and learning together to create
              meaningful digital experiences.
            </p>

            {/* Primary Actions Row */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <PixelButton
                label="Explore Invytra"
                href="#divisions-showcase"
                className="w-full justify-between sm:w-auto sm:justify-center"
              />
              <Link
                href="/work"
                className="inline-flex h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-warm-grey bg-soft-white px-4 text-sm font-medium text-charcoal transition-colors hover:border-charcoal/35 hover:bg-warm-ivory sm:w-auto"
              >
                <span>Discover What We Do</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Clean Brand Crest Proof underneath (Desktop only; mobile renders full Obsidian Core Hub directly below) */}
            <Link
              href="/about"
              className="group mt-9 hidden items-center gap-3.5 border-t border-warm-grey pt-5 lg:inline-flex"
            >
              <span className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-black ring-1 ring-charcoal/15 lg:h-12 lg:w-12">
                <Image
                  src={BRAND.markPath}
                  alt="INVYTRA"
                  width={48}
                  height={48}
                  priority
                  className="h-full w-full object-contain p-1.5"
                />
              </span>
              <span>
                <span className="block font-display text-xs font-bold tracking-[0.12em] text-charcoal group-hover:text-burnt-orange">
                  {BRAND.motto}
                </span>
                <span className="mt-0.5 block font-mono text-[11px] text-muted">
                  Learning &middot; Projects &middot; Events
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Atmospheric bottom handoff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-b from-transparent via-[#F3EEE6]/70 to-[#F3EEE6] lg:h-24"
      />
    </section>
  );
}
