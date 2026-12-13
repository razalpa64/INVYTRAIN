"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Compass,
  Layers,
  PenTool,
  Send,
} from "lucide-react";

const WORKFLOW_STAGES = [
  {
    step: "01",
    label: "Discover",
    headline: "Clarify goals & constraints before touching tools.",
    summary:
      "Every engagement opens with a direct conversation—understanding real requirements, timelines, and expectations up front.",
    badge: "Written clarity first",
    icon: Compass,
    perDivision: [
      {
        pillar: "01 · Learn",
        note: "Assess the student's current syllabus, pace, and foundational gaps.",
      },
      {
        pillar: "02 · Create",
        note: "Define user flows, technical scope, and realistic project milestones.",
      },
      {
        pillar: "03 · Celebrate",
        note: "Gather event dates, ceremony list, venues, and aesthetic direction.",
      },
    ],
  },
  {
    step: "02",
    label: "Plan",
    headline: "Structure the architecture, roadmap, or celebration flow.",
    summary:
      "We lock deliverables, weekly schedules, or technical blueprints in writing so there are zero surprises mid-way.",
    badge: "Zero guesswork",
    icon: Layers,
    perDivision: [
      {
        pillar: "01 · Learn",
        note: "Build a custom 1:1 study plan tailored to upcoming tests and goals.",
      },
      {
        pillar: "02 · Create",
        note: "Design database schemas, API contracts, and responsive UI structure.",
      },
      {
        pillar: "03 · Celebrate",
        note: "Organize itinerary sections, map pins, galleries, and RSVP fields.",
      },
    ],
  },
  {
    step: "03",
    label: "Create",
    headline: "Execute with focus, restraint, and direct communication.",
    summary:
      "Mentors teach 1:1 live, engineers ship modular code, and designers test every event page on real mobile screens.",
    badge: "Craft & precision",
    icon: PenTool,
    perDivision: [
      {
        pillar: "01 · Learn",
        note: "Live interactive sessions with worked reasoning and open questions.",
      },
      {
        pillar: "02 · Create",
        note: "Clean frontend & backend engineering paired with QA validation.",
      },
      {
        pillar: "03 · Celebrate",
        note: "Craft mobile-first invitation pages optimized for WhatsApp sharing.",
      },
    ],
  },
  {
    step: "04",
    label: "Deliver",
    headline: "Hand over complete work backed by genuine understanding.",
    summary:
      "Whether it is source code with a walkthrough, ongoing study checkpoints, or a live event link, you stay in full control.",
    badge: "100% client ownership",
    icon: Send,
    perDivision: [
      {
        pillar: "01 · Learn",
        note: "Steady parent/student check-ins and exam-ready confidence.",
      },
      {
        pillar: "02 · Create",
        note: "Full repository, architecture diagrams, setup guide, and viva walkthrough.",
      },
      {
        pillar: "03 · Celebrate",
        note: "Published custom URL with real-time guest RSVP tracking.",
      },
    ],
  },
] as const;

export function WorkflowStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WORKFLOW_STAGES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = WORKFLOW_STAGES[activeIdx] ?? WORKFLOW_STAGES[0];
  const ActiveIcon = current.icon;

  return (
    <section
      aria-labelledby="how-invytra-works"
      className="border-b border-warm-grey bg-warm-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-burnt-orange">
              How It Works
            </span>
            <h2
              id="how-invytra-works"
              className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.15] sm:text-5xl"
            >
              <span className="block text-muted">
                Four deliberate stages.
              </span>
              <span className="block text-charcoal">
                One clear path from idea to handover.
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-burnt-orange transition-colors hover:text-deep-brown"
          >
            <span>Start with Step 01</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Clean Interactive Pipeline Container */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 rounded-3xl border border-warm-grey bg-soft-white p-5 shadow-[0_20px_50px_-36px_rgba(37,37,37,0.22)] sm:p-8 lg:p-10"
        >
          {/* Step Selector Track (2x2 on mobile, 4-column connected rail on tablet/desktop) */}
          <div className="relative">
            {/* Desktop connecting progress track behind buttons */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-[2px] bg-warm-grey md:block"
            >
              <div
                className="h-full bg-burnt-orange transition-all duration-500 ease-out"
                style={{ width: `${(activeIdx / 3) * 100}%` }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Invytra workflow stages"
              className="relative z-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
            >
              {WORKFLOW_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeIdx;
                const isCompleted = idx < activeIdx;

                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setPaused(true);
                      setActiveIdx(idx);
                    }}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all md:items-center md:border-transparent md:bg-transparent md:p-2 md:text-center ${
                      isActive
                        ? "border-burnt-orange bg-warm-ivory/80 md:bg-transparent"
                        : "border-warm-grey bg-soft-white hover:border-charcoal/25"
                    }`}
                  >
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-xl border transition-all duration-300 md:h-14 md:w-14 md:rounded-2xl ${
                        isActive
                          ? "border-burnt-orange bg-burnt-orange text-soft-white shadow-[0_10px_22px_-8px_rgba(233,106,29,0.55)]"
                          : isCompleted
                          ? "border-charcoal bg-charcoal text-soft-white"
                          : "border-warm-grey bg-warm-ivory text-charcoal"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span
                      className={`mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        isActive ? "text-burnt-orange" : "text-muted"
                      }`}
                    >
                      {stage.step} &middot; {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Stage Detail Inspector Card */}
          <div className="mt-6 border-t border-warm-grey pt-6 sm:mt-8 sm:pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                {/* Left Stage Explanation */}
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-warm-ivory px-3 py-1">
                    <ActiveIcon
                      className="h-3.5 w-3.5 text-burnt-orange"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      Stage {current.step} &middot; {current.label}
                    </span>
                    <span className="font-mono text-[10px] text-burnt-orange">
                      &mdash; {current.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-charcoal sm:text-3xl">
                    {current.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {current.summary}
                  </p>
                </div>

                {/* Right Per-Division Concrete Breakdown */}
                <div className="space-y-3 lg:col-span-6">
                  {current.perDivision.map((item) => (
                    <div
                      key={item.pillar}
                      className="flex items-start gap-3 rounded-2xl border border-warm-grey bg-warm-ivory/45 p-4"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-burnt-orange"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-orange">
                          {item.pillar}
                        </span>
                        <p className="mt-1 text-sm leading-snug text-charcoal">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
