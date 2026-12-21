"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  CheckCircle2,
  Compass,
  GitBranch,
  Layers,
  MessageSquare,
  PenTool,
  Send,
  ShieldCheck,
} from "lucide-react";
import { ShapeButton } from "@/components/ShapeButton";

type FocusKey =
  | "enquiry"
  | "discover"
  | "plan"
  | "division"
  | "create"
  | "review"
  | "deliver"
  | "launch";

interface FocusStageSpec {
  key: FocusKey;
  step: string;
  label: string;
  flowLabel: string;
  summary: string;
  metricLeft: string;
  metricRight: string;
  icon: typeof Compass;
  nodeX: number;
  nodeY: number;
  calloutStyle: CSSProperties;
  arrowPath: string;
}

const NODE_STAGES: Record<FocusKey, FocusStageSpec> = {
  enquiry: {
    key: "enquiry",
    step: "00",
    label: "Enquiry",
    flowLabel: "Intake → Direct Reply",
    summary:
      "Share your goal via form, email, or WhatsApp—receive direct clarity on next steps with zero pushy sales funnels.",
    metricLeft: "Intake · Direct",
    metricRight: "Same-day response",
    icon: MessageSquare,
    nodeX: 9,
    nodeY: 48,
    calloutStyle: { left: "3%", bottom: "20px" },
    arrowPath: "M 110 278 Q 95 256 92 238",
  },
  discover: {
    key: "discover",
    step: "01",
    label: "Discover",
    flowLabel: "Enquiry → Discover",
    summary:
      "Clarifies real goals first—diagnosing learner gaps, scoping software architecture, or mapping celebration schedules.",
    metricLeft: "Stage 01 · Scoping",
    metricRight: "Written clarity first",
    icon: Compass,
    nodeX: 25,
    nodeY: 48,
    calloutStyle: { left: "4%", bottom: "20px" },
    arrowPath: "M 218 286 Q 242 268 248 242",
  },
  plan: {
    key: "plan",
    step: "02",
    label: "Plan",
    flowLabel: "Plan → Division",
    summary:
      "Locks database schemas, weekly 1:1 study roadmaps, or multi-event RSVP flows before production begins.",
    metricLeft: "Stage 02 · Blueprint",
    metricRight: "Zero guesswork",
    icon: Layers,
    nodeX: 40,
    nodeY: 48,
    calloutStyle: { left: "15%", top: "18px" },
    arrowPath: "M 372 130 Q 394 148 398 188",
  },
  division: {
    key: "division",
    step: "02B",
    label: "Division",
    flowLabel: "Plan → Specialized Track",
    summary:
      "Routes work to Learning mentors, Projects engineers, or Events designers so every build has a focused team.",
    metricLeft: "Routing · Specialized",
    metricRight: "Learn · Create · Celebrate",
    icon: GitBranch,
    nodeX: 54,
    nodeY: 48,
    calloutStyle: { left: "26%", top: "18px" },
    arrowPath: "M 515 130 Q 536 148 538 188",
  },
  create: {
    key: "create",
    step: "03",
    label: "Create",
    flowLabel: "Create → Review",
    summary:
      "Mentors guide 1:1 live, engineers ship modular code, and designers test every mobile event page on real phones.",
    metricLeft: "Stage 03 · Execution",
    metricRight: "Craft & precision",
    icon: PenTool,
    nodeX: 68,
    nodeY: 24,
    calloutStyle: { left: "24%", top: "18px" },
    arrowPath: "M 505 88 Q 585 88 646 104",
  },
  review: {
    key: "review",
    step: "03B",
    label: "Review",
    flowLabel: "Create → QA & Refinement",
    summary:
      "Every milestone undergoes code, accessibility, and mobile responsiveness checks alongside structured progress checkpoints.",
    metricLeft: "Stage 03B · Quality",
    metricRight: "Tested on real devices",
    icon: CheckCircle2,
    nodeX: 68,
    nodeY: 72,
    calloutStyle: { left: "26%", bottom: "20px" },
    arrowPath: "M 560 356 Q 612 350 652 332",
  },
  deliver: {
    key: "deliver",
    step: "04",
    label: "Deliver",
    flowLabel: "Deliver → Launch",
    summary:
      "Full source code ownership with walkthroughs, regular parent reviews, or live custom celebration URLs.",
    metricLeft: "Stage 04 · Handover",
    metricRight: "100% yours",
    icon: ShieldCheck,
    nodeX: 83,
    nodeY: 72,
    calloutStyle: { left: "34%", bottom: "20px" },
    arrowPath: "M 605 362 Q 720 380 806 340",
  },
  launch: {
    key: "launch",
    step: "05",
    label: "Launch",
    flowLabel: "Handover → Ongoing Support",
    summary:
      "Smooth go-live deployment, continuous study growth, or real-time guest RSVP tracking after celebration links go out.",
    metricLeft: "Release · Live",
    metricRight: "Built to endure",
    icon: Send,
    nodeX: 93,
    nodeY: 48,
    calloutStyle: { right: "3%", top: "18px" },
    arrowPath: "M 910 130 Q 926 156 928 188",
  },
};

const FOCUS_STAGES: FocusStageSpec[] = [
  NODE_STAGES.discover,
  NODE_STAGES.plan,
  NODE_STAGES.create,
  NODE_STAGES.deliver,
];

const GRAPH_NODES = [
  {
    id: "enquiry",
    label: "Enquiry",
    x: 9,
    y: 48,
    shape: "circle",
    bg: "#262626",
    icon: MessageSquare,
    focusKey: "enquiry" as FocusKey,
  },
  {
    id: "discover",
    label: "Discover",
    x: 25,
    y: 48,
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
    shape: "diamond",
    bg: "#262626",
    icon: GitBranch,
    focusKey: "division" as FocusKey,
  },
  {
    id: "create",
    label: "Create",
    x: 68,
    y: 24,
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
    shape: "square",
    bg: "#59351F",
    icon: CheckCircle2,
    focusKey: "review" as FocusKey,
  },
  {
    id: "deliver",
    label: "Deliver",
    x: 83,
    y: 72,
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
    shape: "circle",
    bg: "#262626",
    icon: Send,
    focusKey: "launch" as FocusKey,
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
    color: "#FAF9F6",
  },
];

const CYCLE_KEYS: FocusKey[] = ["discover", "plan", "create", "deliver"];

export function WorkflowStage() {
  const [focusKey, setFocusKey] = useState<FocusKey>("discover");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setFocusKey((prev) => {
        const idx = CYCLE_KEYS.indexOf(prev);
        return CYCLE_KEYS[(idx + 1) % CYCLE_KEYS.length];
      });
    }, 3600);

    return () => window.clearInterval(id);
  }, [paused]);

  const currentFocus = NODE_STAGES[focusKey] ?? NODE_STAGES.discover;
  const activeMobileIdx = Math.max(0, CYCLE_KEYS.indexOf(focusKey));

  function renderDesktopLayer(interactive: boolean) {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_80%)]"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1000 450"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M 90 216 L 540 216"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 540 216 C 590 216, 610 108, 680 108 L 810 108 C 885 108, 895 216, 930 216"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 540 216 C 590 216, 610 324, 680 324 L 830 324 C 895 324, 900 216, 930 216"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 680 324 C 600 392, 460 392, 400 216"
            stroke="rgba(233,106,29,0.35)"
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
                    className={`grid h-14 w-14 place-items-center text-soft-white ring-1 ring-white/20 ${shapeClass}`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        node.shape === "diamond" ? "-rotate-45" : ""
                      }`}
                    />
                  </span>
                </span>
                <span className="rounded-full bg-[#1C1C1C] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-warm-ivory ring-1 ring-white/15">
                  {node.label}
                </span>
              </div>
            );
          }

          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isFocused}
              onClick={() => {
                setPaused(true);
                setFocusKey(node.focusKey);
              }}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`group absolute z-10 -translate-x-1/2 -translate-y-7 flex cursor-pointer flex-col items-center gap-2 transition-transform duration-300 ${
                isFocused ? "scale-105" : "hover:scale-105"
              }`}
            >
              <span className="relative grid h-14 w-14 place-items-center">
                <span
                  style={{ backgroundColor: node.bg }}
                  className={`grid h-14 w-14 place-items-center text-soft-white ring-1 ring-white/20 transition-shadow group-hover:ring-2 group-hover:ring-burnt-orange/70 ${shapeClass}`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      node.shape === "diamond" ? "-rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>

                <span
                  aria-hidden="true"
                  className={`absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3.5px] transition-all duration-300 ${
                    isFocused
                      ? "border-burnt-orange bg-[#0A0A0A] scale-110 shadow-[0_0_0_5px_rgba(233,106,29,0.28)]"
                      : "border-burnt-orange/75 bg-[#0A0A0A] scale-90"
                  }`}
                />
              </span>

              <span className="rounded-full bg-[#1C1C1C] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-warm-ivory ring-1 ring-white/15 group-hover:ring-burnt-orange/60">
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
      className="bg-soft-white py-6 sm:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Obsidian Studio Process Band */}
        <div className="rounded-[24px] border border-white/10 bg-[#0A0A0A] p-5 text-warm-ivory sm:rounded-[32px] sm:p-10 lg:rounded-[36px] lg:p-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                How We Work
              </span>
              <h2
                id="how-invytra-works"
                className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.12] text-soft-white sm:text-5xl"
              >
                Four deliberate stages. Zero guesswork.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-right">
              <p className="max-w-md text-sm leading-relaxed text-warm-ivory/70 sm:text-[15px]">
                From initial enquiry to final walkthrough or live launch, every
                milestone is scoped in writing before production begins.
              </p>
              <div className="mt-5">
                <ShapeButton
                  label="Scope your project"
                  href="/contact"
                  variant="orange"
                />
              </div>
            </div>
          </div>

          {/* Interactive Workflow Graph Stage */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative mt-9 overflow-hidden rounded-[22px] border border-white/12 bg-[#121212] sm:rounded-[26px]"
          >
            {/* Desktop Interactive Stage */}
            <div className="relative hidden h-[490px] w-full md:block">
              {renderDesktopLayer(true)}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-[#0A0A0A]/45 transition-all duration-700 ease-in-out"
                style={{
                  WebkitMaskImage: `radial-gradient(circle 86px at ${currentFocus.nodeX}% ${currentFocus.nodeY}%, transparent 62%, #000 100%)`,
                  maskImage: `radial-gradient(circle 86px at ${currentFocus.nodeX}% ${currentFocus.nodeY}%, transparent 62%, #000 100%)`,
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-[#121212] transition-all duration-700 ease-in-out"
                style={{
                  clipPath: `circle(64px at ${currentFocus.nodeX}% ${currentFocus.nodeY}%)`,
                }}
              >
                {renderDesktopLayer(false)}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-burnt-orange shadow-[0_0_28px_rgba(233,106,29,0.45)] transition-all duration-700 ease-in-out"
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
                className="absolute z-40 w-[260px] rounded-2xl border border-burnt-orange/75 bg-[#191919] p-4 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.8)] transition-all duration-500 lg:w-[300px]"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-burnt-orange">
                    {currentFocus.metricLeft}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-warm-ivory/70">
                    {currentFocus.metricRight}
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] leading-snug text-warm-ivory/90">
                  <strong className="font-semibold text-burnt-orange">
                    {currentFocus.label}:
                  </strong>{" "}
                  {currentFocus.summary}
                </p>
              </div>
            </div>

            {/* Mobile Horizontal 4-Stage Spotlight Rail */}
            <div className="md:hidden">
              <div className="relative overflow-hidden px-3 pt-7 pb-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[51px] h-[2px] bg-white/15"
                >
                  <div
                    className="h-full bg-burnt-orange transition-all duration-500 ease-out"
                    style={{ width: `${(activeMobileIdx / 3) * 100}%` }}
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="workflow-hairline-scan pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-gradient-to-b from-transparent via-burnt-orange to-transparent"
                />

                <div className="relative z-20 grid grid-cols-4 gap-1">
                  {FOCUS_STAGES.map((stage, idx) => {
                    const Icon = stage.icon;
                    const active = stage.key === currentFocus.key;
                    const completed = idx < activeMobileIdx;

                    return (
                      <button
                        key={stage.key}
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          setFocusKey(stage.key);
                        }}
                        className="group flex flex-col items-center focus:outline-none"
                      >
                        <span
                          className={`relative grid h-12 w-12 place-items-center rounded-2xl transition-all duration-300 ${
                            active
                              ? "scale-105 bg-burnt-orange text-soft-white ring-2 ring-burnt-orange ring-offset-4 ring-offset-[#121212]"
                              : completed
                              ? "border border-white/25 bg-deep-brown text-warm-ivory"
                              : "border border-white/15 bg-[#1C1C1C] text-warm-ivory/60"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>

                        <span
                          className={`mt-2.5 block font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] ${
                            active ? "text-soft-white" : "text-warm-ivory/55"
                          }`}
                        >
                          {stage.step} &middot; {stage.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mx-3.5 mb-4 rounded-2xl border border-burnt-orange/75 bg-[#191919] p-4">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-burnt-orange">
                    {currentFocus.metricLeft}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-warm-ivory/75">
                    {currentFocus.metricRight}
                  </span>
                </div>
                <p className="mt-2.5 min-h-[58px] text-[13px] leading-relaxed text-warm-ivory/90">
                  <strong className="font-semibold text-burnt-orange">
                    {currentFocus.label}:
                  </strong>{" "}
                  {currentFocus.summary}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-warm-ivory/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                    <span>{currentFocus.flowLabel}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {FOCUS_STAGES.map((stage) => (
                      <button
                        key={stage.key}
                        type="button"
                        aria-label={`Select ${stage.label}`}
                        onClick={() => {
                          setPaused(true);
                          setFocusKey(stage.key);
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          stage.key === currentFocus.key
                            ? "w-5 bg-burnt-orange"
                            : "w-1.5 bg-white/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
