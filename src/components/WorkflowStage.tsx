"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  GitBranch,
  Layers,
  MessageSquare,
  PenTool,
  Send,
  ShieldCheck,
} from "lucide-react";

type FocusKey = "discover" | "plan" | "create" | "deliver";

interface FocusStageSpec {
  key: FocusKey;
  step: string;
  label: string;
  summary: string;
  metricLeft: string;
  metricRight: string;
  nodeX: number; // Desktop 0-100 %
  nodeY: number; // Desktop 0-100 %
  mobileX: number; // Mobile 0-100 %
  mobileY: number; // Mobile 0-100 %
  calloutStyle: CSSProperties;
  arrowPath: string;
}

const FOCUS_STAGES: FocusStageSpec[] = [
  {
    key: "discover",
    step: "01",
    label: "Discover",
    summary:
      "Clarifies real goals first—diagnosing learner gaps, scoping software architecture, or mapping celebration schedules.",
    metricLeft: "Stage 01 · Scoping",
    metricRight: "Written clarity first",
    nodeX: 25,
    nodeY: 48,
    mobileX: 74,
    mobileY: 16,
    calloutStyle: { left: "4%", top: "68%" },
    arrowPath: "M 250 280 Q 242 296 218 306",
  },
  {
    key: "plan",
    step: "02",
    label: "Plan",
    summary:
      "Locks database schemas, weekly 1:1 study roadmaps, or multi-event RSVP flows before production begins.",
    metricLeft: "Stage 02 · Blueprint",
    metricRight: "Zero guesswork",
    nodeX: 40,
    nodeY: 48,
    mobileX: 74,
    mobileY: 38,
    calloutStyle: { left: "15%", top: "6%" },
    arrowPath: "M 400 152 Q 392 128 372 118",
  },
  {
    key: "create",
    step: "03",
    label: "Create",
    summary:
      "Mentors guide 1:1 live, engineers ship modular code, and designers test every mobile event page on real phones.",
    metricLeft: "Stage 03 · Execution",
    metricRight: "Craft & precision",
    nodeX: 68,
    nodeY: 24,
    mobileX: 26,
    mobileY: 60,
    calloutStyle: { left: "33%", top: "6%" },
    arrowPath: "M 616 108 Q 594 104 574 104",
  },
  {
    key: "deliver",
    step: "04",
    label: "Deliver",
    summary:
      "Full source code ownership with walkthroughs, regular parent reviews, or live custom celebration URLs.",
    metricLeft: "Stage 04 · Handover",
    metricRight: "100% yours",
    nodeX: 83,
    nodeY: 72,
    mobileX: 74,
    mobileY: 82,
    calloutStyle: { left: "26%", top: "68%" },
    arrowPath: "M 766 324 Q 710 388 552 368",
  },
];

const GRAPH_NODES = [
  {
    id: "enquiry",
    label: "Enquiry",
    x: 9,
    y: 48,
    mx: 26,
    my: 16,
    shape: "circle",
    bg: "#252525",
    icon: MessageSquare,
    focusKey: null,
  },
  {
    id: "discover",
    label: "Discover",
    x: 25,
    y: 48,
    mx: 74,
    my: 16,
    shape: "circle",
    bg: "#E96A1D",
    icon: Compass,
    focusKey: "discover" as FocusKey,
  },
  {
    id: "plan",
    label: "Plan",
    x: 40,
    y: 48,
    mx: 74,
    my: 38,
    shape: "square",
    bg: "#59351F",
    icon: Layers,
    focusKey: "plan" as FocusKey,
  },
  {
    id: "route",
    label: "Division",
    x: 54,
    y: 48,
    mx: 26,
    my: 38,
    shape: "diamond",
    bg: "#252525",
    icon: GitBranch,
    focusKey: null,
  },
  {
    id: "create",
    label: "Create",
    x: 68,
    y: 24,
    mx: 26,
    my: 60,
    shape: "circle",
    bg: "#E96A1D",
    icon: PenTool,
    focusKey: "create" as FocusKey,
  },
  {
    id: "verify",
    label: "Review",
    x: 68,
    y: 72,
    mx: 74,
    my: 60,
    shape: "square",
    bg: "#59351F",
    icon: CheckCircle2,
    focusKey: null,
  },
  {
    id: "deliver",
    label: "Deliver",
    x: 83,
    y: 72,
    mx: 74,
    my: 82,
    shape: "octagon",
    bg: "#E96A1D",
    icon: ShieldCheck,
    focusKey: "deliver" as FocusKey,
  },
  {
    id: "launch",
    label: "Launch",
    x: 93,
    y: 48,
    mx: 26,
    my: 82,
    shape: "circle",
    bg: "#252525",
    icon: Send,
    focusKey: null,
  },
] as const;

const FLOW_PATHS = [
  {
    d: "M 90 216 L 540 216 C 590 216, 610 108, 680 108 L 810 108 C 885 108, 895 216, 930 216",
    dur: "5.8s",
    del: "0s",
    color: "#E96A1D",
  },
  {
    d: "M 90 216 L 540 216 C 590 216, 610 324, 680 324 L 830 324 C 895 324, 900 216, 930 216",
    dur: "6.4s",
    del: "-2.9s",
    color: "#59351F",
  },
];

const MOBILE_S_CURVE_PATH =
  "M 94 64 L 244 64 Q 266 64 266 86 L 266 130 Q 266 152 244 152 L 116 152 Q 94 152 94 174 L 94 218 Q 94 240 116 240 L 244 240 Q 266 240 266 262 L 266 306 Q 266 328 244 328 L 94 328";

const MOBILE_FLOW_PATHS = [
  {
    d: MOBILE_S_CURVE_PATH,
    dur: "5.2s",
    begin: "0s",
    color: "#E96A1D",
  },
  {
    d: MOBILE_S_CURVE_PATH,
    dur: "5.2s",
    begin: "-2.6s",
    color: "#59351F",
  },
];

export function WorkflowStage() {
  const [focusIdx, setFocusIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_STAGES.length);
    }, 3400);

    return () => window.clearInterval(id);
  }, [paused]);

  const currentFocus = FOCUS_STAGES[focusIdx] ?? FOCUS_STAGES[0];

  function renderDesktopLayer(interactive: boolean) {
    return (
      <>
        <div
          aria-hidden="true"
          className="studio-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_80%)]"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1000 450"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M 90 216 L 540 216"
            stroke="#D6CEC2"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 540 216 C 590 216, 610 108, 680 108 L 810 108 C 885 108, 895 216, 930 216"
            stroke="#D6CEC2"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 540 216 C 590 216, 610 324, 680 324 L 830 324 C 895 324, 900 216, 930 216"
            stroke="#D6CEC2"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 680 324 C 600 392, 460 392, 400 216"
            stroke="#DFCBB8"
            strokeWidth="1.6"
            strokeDasharray="6 7"
            fill="none"
          />

          {FLOW_PATHS.map((fp, i) => (
            <circle
              key={i}
              r="3.8"
              fill={fp.color}
              className="workflow-particle"
              style={
                {
                  "--wp": `path("${fp.d}")`,
                  "--wdur": fp.dur,
                  "--wdel": fp.del,
                } as CSSProperties
              }
            />
          ))}
        </svg>

        {GRAPH_NODES.map((node) => {
          const Icon = node.icon;
          const isFocused = node.focusKey === currentFocus.key;
          const isSelectable = node.focusKey !== null;
          const stageIndex = FOCUS_STAGES.findIndex(
            (s) => s.key === node.focusKey
          );

          const shapeClass =
            node.shape === "circle"
              ? "rounded-full"
              : node.shape === "diamond"
              ? "rounded-xl rotate-45"
              : "rounded-2xl";

          if (!interactive) {
            return (
              <div
                key={`sharp-${node.id}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-7 flex flex-col items-center gap-2"
              >
                <span className="relative grid h-14 w-14 place-items-center">
                  <span
                    style={{ backgroundColor: node.bg }}
                    className={`grid h-14 w-14 place-items-center text-soft-white shadow-sm ${shapeClass}`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        node.shape === "diamond" ? "-rotate-45" : ""
                      }`}
                    />
                  </span>
                </span>
                <span className="rounded-full bg-soft-white px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal ring-1 ring-warm-grey">
                  {node.label}
                </span>
              </div>
            );
          }

          return (
            <button
              key={node.id}
              type="button"
              disabled={!isSelectable}
              onClick={() => {
                if (stageIndex >= 0) {
                  setPaused(true);
                  setFocusIdx(stageIndex);
                }
              }}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute z-10 -translate-x-1/2 -translate-y-7 flex flex-col items-center gap-2 transition-transform duration-300 ${
                isSelectable ? "cursor-pointer" : "cursor-default"
              } ${isFocused ? "scale-105" : ""}`}
            >
              <span className="relative grid h-14 w-14 place-items-center">
                <span
                  style={{ backgroundColor: node.bg }}
                  className={`grid h-14 w-14 place-items-center text-soft-white shadow-sm ${shapeClass}`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      node.shape === "diamond" ? "-rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>

                {isSelectable && (
                  <span
                    aria-hidden="true"
                    className={`absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3.5px] transition-all duration-300 ${
                      isFocused
                        ? "border-burnt-orange bg-soft-white scale-110 shadow-[0_0_0_5px_rgba(233,106,29,0.22)]"
                        : "border-burnt-orange/75 bg-soft-white scale-90"
                    }`}
                  />
                )}
              </span>

              <span className="rounded-full bg-soft-white/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal ring-1 ring-warm-grey">
                {node.label}
              </span>
            </button>
          );
        })}
      </>
    );
  }

  function renderMobileLayer(interactive: boolean) {
    return (
      <>
        <div
          aria-hidden="true"
          className="studio-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_85%)]"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 360 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Clean rounded S-curve sequential flow across evenly spaced mobile rows (16% -> 38% -> 60% -> 82%) */}
          <path
            d={MOBILE_S_CURVE_PATH}
            stroke="#D6CEC2"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 266 240 C 314 206, 314 184, 266 152"
            stroke="#DFCBB8"
            strokeWidth="1.6"
            strokeDasharray="5 6"
            fill="none"
          />
          {MOBILE_FLOW_PATHS.map((fp, i) => (
            <circle key={i} r="3.8" fill={fp.color} className="motion-reduce:hidden">
              <animateMotion
                path={fp.d}
                dur={fp.dur}
                begin={fp.begin}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </svg>

        {GRAPH_NODES.map((node) => {
          const Icon = node.icon;
          const isFocused = node.focusKey === currentFocus.key;
          const isSelectable = node.focusKey !== null;
          const stageIndex = FOCUS_STAGES.findIndex(
            (s) => s.key === node.focusKey
          );

          const shapeClass =
            node.shape === "circle"
              ? "rounded-full"
              : node.shape === "diamond"
              ? "rounded-lg rotate-45"
              : "rounded-xl";

          if (!interactive) {
            return (
              <div
                key={`m-sharp-${node.id}`}
                style={{ left: `${node.mx}%`, top: `${node.my}%` }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-6 flex flex-col items-center gap-1.5"
              >
                <span
                  style={{ backgroundColor: node.bg }}
                  className={`grid h-11 w-11 place-items-center text-soft-white shadow-sm ${shapeClass}`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      node.shape === "diamond" ? "-rotate-45" : ""
                    }`}
                  />
                </span>
                <span className="rounded-full bg-soft-white px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-charcoal ring-1 ring-warm-grey">
                  {node.label}
                </span>
              </div>
            );
          }

          return (
            <button
              key={`m-${node.id}`}
              type="button"
              disabled={!isSelectable}
              onClick={() => {
                if (stageIndex >= 0) {
                  setPaused(true);
                  setFocusIdx(stageIndex);
                }
              }}
              style={{ left: `${node.mx}%`, top: `${node.my}%` }}
              className={`absolute z-10 -translate-x-1/2 -translate-y-6 flex flex-col items-center gap-1.5 transition-transform duration-300 ${
                isSelectable ? "cursor-pointer" : "cursor-default"
              } ${isFocused ? "scale-105" : ""}`}
            >
              <span className="relative grid h-11 w-11 place-items-center">
                <span
                  style={{ backgroundColor: node.bg }}
                  className={`grid h-11 w-11 place-items-center text-soft-white shadow-sm ${shapeClass}`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      node.shape === "diamond" ? "-rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
                {isSelectable && (
                  <span
                    aria-hidden="true"
                    className={`absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-[3px] transition-all duration-300 ${
                      isFocused
                        ? "border-burnt-orange bg-soft-white scale-110 shadow-[0_0_0_4px_rgba(233,106,29,0.2)]"
                        : "border-burnt-orange/75 bg-soft-white scale-90"
                    }`}
                  />
                )}
              </span>

              <span className="rounded-full bg-soft-white/95 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-charcoal ring-1 ring-warm-grey">
                {node.label}
              </span>
            </button>
          );
        })}
      </>
    );
  }

  return (
    <section
      aria-labelledby="how-invytra-works"
      className="border-y border-warm-grey bg-warm-ivory"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-burnt-orange">
          How It Works
        </span>

        <div className="mt-3 max-w-3xl">
          <h2
            id="how-invytra-works"
            className="font-display text-3xl font-semibold tracking-tight leading-[1.15] sm:text-5xl"
          >
            <span className="block text-muted">
              Invytra strips away guesswork
            </span>
            <span className="block text-charcoal">
              and connects every step to real handover.
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            From your initial enquiry to final walkthrough or live launch, every
            stage stays transparent and aligned.
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-burnt-orange hover:underline"
          >
            <span>See how we scope your project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Papaya-Style Frosted Blur + Roving Sharp Spotlight Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mt-10 overflow-hidden rounded-[24px] sm:rounded-[28px] border border-warm-grey bg-soft-white shadow-[0_32px_70px_-48px_rgba(37,37,37,0.3)]"
        >
          {/* Desktop / Tablet Animated Stage */}
          <div className="relative hidden h-[450px] w-full md:block">
            {renderDesktopLayer(true)}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-soft-white/30 backdrop-blur-[2.5px] grayscale-[0.6] transition-all duration-700 ease-in-out"
              style={{
                WebkitMaskImage: `radial-gradient(circle 86px at ${currentFocus.nodeX}% ${currentFocus.nodeY}%, transparent 62%, #000 100%)`,
                maskImage: `radial-gradient(circle 86px at ${currentFocus.nodeX}% ${currentFocus.nodeY}%, transparent 62%, #000 100%)`,
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-soft-white transition-all duration-700 ease-in-out"
              style={{
                clipPath: `circle(64px at ${currentFocus.nodeX}% ${currentFocus.nodeY}%)`,
              }}
            >
              {renderDesktopLayer(false)}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-30 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-burnt-orange shadow-[0_0_24px_rgba(233,106,29,0.28)] transition-all duration-700 ease-in-out"
              style={{
                left: `${currentFocus.nodeX}%`,
                top: `${currentFocus.nodeY}%`,
              }}
            />

            <div
              aria-hidden="true"
              className="workflow-hairline-scan pointer-events-none absolute inset-y-0 z-30 w-[2px] bg-gradient-to-b from-transparent via-burnt-orange to-transparent shadow-[0_0_12px_2px_rgba(233,106,29,0.45)]"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 1000 450"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-30 h-full w-full"
            >
              <path
                d={currentFocus.arrowPath}
                stroke="#E96A1D"
                strokeWidth="1.75"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            <div
              style={currentFocus.calloutStyle}
              className="absolute z-40 w-[245px] lg:w-[290px] rounded-xl border-[1.5px] border-burnt-orange bg-soft-white p-4 shadow-[0_14px_30px_-14px_rgba(37,37,37,0.22)] transition-all duration-500"
            >
              <div className="flex items-center justify-between border-b border-warm-grey pb-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-burnt-orange">
                  {currentFocus.metricLeft}
                </span>
                <span className="font-mono text-[10px] font-semibold text-deep-brown">
                  {currentFocus.metricRight}
                </span>
              </div>
              <p className="mt-2.5 text-[13px] leading-snug text-charcoal">
                <strong className="font-semibold text-burnt-orange">
                  {currentFocus.label}:
                </strong>{" "}
                {currentFocus.summary}
              </p>
            </div>
          </div>

          {/* Mobile Full Animated Graph + Spotlight Stage (Dedicated Graph Canvas + Docked Stage Inspector) */}
          <div className="md:hidden">
            <div className="relative h-[400px] w-full overflow-hidden">
              {renderMobileLayer(true)}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-soft-white/30 backdrop-blur-[2px] grayscale-[0.55] transition-all duration-700 ease-in-out"
                style={{
                  WebkitMaskImage: `radial-gradient(circle 76px at ${currentFocus.mobileX}% ${currentFocus.mobileY}%, transparent 58%, #000 100%)`,
                  maskImage: `radial-gradient(circle 76px at ${currentFocus.mobileX}% ${currentFocus.mobileY}%, transparent 58%, #000 100%)`,
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-soft-white transition-all duration-700 ease-in-out"
                style={{
                  clipPath: `circle(60px at ${currentFocus.mobileX}% ${currentFocus.mobileY}%)`,
                }}
              >
                {renderMobileLayer(false)}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-burnt-orange shadow-[0_0_20px_rgba(233,106,29,0.28)] transition-all duration-700 ease-in-out"
                style={{
                  left: `${currentFocus.mobileX}%`,
                  top: `${currentFocus.mobileY}%`,
                }}
              />

              <div
                aria-hidden="true"
                className="workflow-hairline-scan-y pointer-events-none absolute inset-x-0 z-30 h-[2px] bg-gradient-to-r from-transparent via-burnt-orange to-transparent shadow-[0_0_10px_1px_rgba(233,106,29,0.38)]"
              />
            </div>

            {/* Clean Docked Stage Inspector + Named Interactive Stage Selector */}
            <div className="border-t border-warm-grey bg-warm-ivory/45 p-4">
              <div className="flex items-center justify-between gap-2 border-b border-warm-grey pb-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-burnt-orange">
                  {currentFocus.metricLeft}
                </span>
                <span className="font-mono text-[10px] font-semibold text-deep-brown">
                  {currentFocus.metricRight}
                </span>
              </div>
              <p className="mt-2.5 min-h-[58px] text-[13px] leading-relaxed text-charcoal">
                <strong className="font-semibold text-burnt-orange">
                  {currentFocus.label}:
                </strong>{" "}
                {currentFocus.summary}
              </p>
              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {FOCUS_STAGES.map((stage, idx) => (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setFocusIdx(idx);
                    }}
                    className={`flex min-h-[44px] flex-col items-center justify-center rounded-lg px-1 py-1.5 transition-colors ${
                      idx === focusIdx
                        ? "bg-burnt-orange text-soft-white shadow-xs"
                        : "border border-warm-grey bg-soft-white text-charcoal hover:border-burnt-orange/40"
                    }`}
                  >
                    <span className="font-mono text-[9px] font-semibold leading-none opacity-80">
                      {stage.step}
                    </span>
                    <span className="mt-1 text-[11px] font-semibold leading-none tracking-tight">
                      {stage.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
