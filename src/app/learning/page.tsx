import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  UserCheck,
} from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { CornerFillet } from "@/components/CornerFillet";
import { Reveal } from "@/components/MotionPrimitives";
import { ShapeButton } from "@/components/ShapeButton";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Invytra Learning — Personalized 1:1 Online Education & Mentorship",
  description:
    "Live one-to-one online tutoring, STEM and coding mentorship, and personalized academic guidance shaped around each student.",
  alternates: { canonical: `${BRAND.domain}/learning` },
  openGraph: {
    url: `${BRAND.domain}/learning`,
    title: "Invytra Learning — Personalized 1:1 Online Education & Mentorship",
    description:
      "Live one-to-one online tutoring, STEM and coding mentorship, and personalized academic guidance shaped around each student.",
  },
};

const APPROACH_PRINCIPLES = [
  {
    icon: UserCheck,
    title: "Built around one learner at a time",
    body: "Crowded batches force everyone to move at the same speed. Live 1:1 sessions adjust immediately to where a student needs extra clarity—or is ready to move ahead.",
  },
  {
    icon: Compass,
    title: "Concept clarity before rote speed",
    body: "Instead of memorizing disconnected formulas, sessions unpack the reasoning behind each topic so students can approach unfamiliar problems calmly.",
  },
  {
    icon: Layers,
    title: "Aligned to your actual syllabus",
    body: "Every study plan follows the learner's real school curriculum, upcoming exam calendar, or coding goals rather than a generic pre-recorded track.",
  },
];

const LEARNING_TRACKS = [
  {
    tag: "School Support",
    title: "1:1 School Academic Tutoring",
    description:
      "Live online sessions supporting school learners with daily concept reinforcement, homework clarity, and steady term exam confidence.",
    details: [
      "Adapted to individual school syllabi and exam calendars",
      "Consistent weekly pacing with direct mentor feedback",
      "Tailored to the student's grade level and board curriculum",
    ],
  },
  {
    tag: "STEM & Coding",
    title: "STEM & Programming Mentorship",
    description:
      "Focused mentor-led sessions for learners building strong foundations in mathematics, analytical thinking, and practical coding.",
    details: [
      "Interactive problem solving rather than passive video lectures",
      "Hands-on debugging habits and structured logic practice",
      "Custom project and language roadmap aligned to learner goals",
    ],
  },
  {
    tag: "Exam Focus",
    title: "Guided Revision & Test Readiness",
    description:
      "Targeted 1:1 preparation blocks designed to close foundational gaps ahead of board exams, university tests, or technical assessments.",
    details: [
      "Diagnostic check to pinpoint high-impact weak areas first",
      "Worked practice questions and clear error review",
      "Flexible scheduling tailored to upcoming assessment dates",
    ],
  },
];

const TUTORING_STEPS = [
  {
    step: "01",
    title: "Enquiry & Learning Goals",
    detail:
      "Parents or students share current grade or course, subjects needing attention, and preferred session timings.",
  },
  {
    step: "02",
    title: "Diagnostic Alignment",
    detail:
      "We review syllabus coverage and identify foundational gaps so sessions start at the exact right level.",
  },
  {
    step: "03",
    title: "Live 1:1 Sessions",
    detail:
      "Interactive online sessions with active questioning, worked examples, and guided practice.",
  },
  {
    step: "04",
    title: "Ongoing Adjustments",
    detail:
      "Pacing and focus areas evolve alongside upcoming tests, assignments, and parent or student feedback.",
  },
];

export default function LearningPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-warm-grey bg-warm-ivory py-16 sm:py-22 lg:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-charcoal/15 bg-soft-white px-3.5 py-1">
                <span className="font-mono text-[11px] font-medium text-burnt-orange">
                  DIV. 01 &middot; LEARN
                </span>
                <span className="text-xs font-medium text-charcoal">
                  Invytra Learning
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Making education genuinely personal.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Live one-to-one online tutoring and STEM mentorship tailored to
                each student&apos;s pace, syllabus, and curiosity—never crowded
                classrooms or one-size-fits-all videos.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ShapeButton
                  label="Book a Parent / Student Enquiry"
                  href="/contact?division=learning"
                  variant="dark"
                  size="lg"
                />
                <a
                  href="#learning-options"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-charcoal/20 bg-soft-white px-6 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
                >
                  Explore Learning Options
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[28px] border border-warm-grey bg-soft-white">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/division-learning.jpg"
                    alt="Warm, calm 1:1 online study desk representing Invytra Learning"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="relative z-10 inline-flex items-center gap-2 rounded-br-[22px] bg-warm-ivory px-4 py-2.5">
                    <CornerFillet
                      corner="tl"
                      className="absolute left-full top-0 h-5 w-5 text-warm-ivory"
                    />
                    <CornerFillet
                      corner="tl"
                      className="absolute left-0 top-full h-5 w-5 text-warm-ivory"
                    />
                    <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      1:1 Live Online Tutoring
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Approach */}
      <section className="bg-soft-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
              Educational Approach
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              Calm, attentive guidance instead of rushed batch classes.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {APPROACH_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title}>
                  <article className="h-full rounded-3xl border border-warm-grey bg-warm-ivory/45 p-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-warm-grey bg-soft-white text-burnt-orange">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subjects & Learning Options */}
      <section
        id="learning-options"
        className="border-t border-warm-grey bg-warm-ivory py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                Learning Options
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Personalized tutoring & mentorship tracks.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Exact subjects, grade levels, and weekly schedules are tailored
              during your initial consultation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LEARNING_TRACKS.map((track) => (
              <article
                key={track.title}
                className="flex flex-col justify-between rounded-3xl border border-warm-grey bg-soft-white p-7 sm:p-8"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-warm-ivory px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-deep-brown">
                    <BookOpen
                      className="h-3 w-3 text-burnt-orange"
                      aria-hidden="true"
                    />
                    {track.tag}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {track.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-warm-grey pt-5">
                    {track.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-sm text-charcoal/90"
                      >
                        <GraduationCap
                          className="mt-0.5 h-4 w-4 shrink-0 text-burnt-orange"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-warm-grey pt-5">
                  <Link
                    href="/contact?division=learning"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal transition-colors hover:text-burnt-orange"
                  >
                    <span>Enquire about this track</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Curriculum Support, Mentor Vetting & Transparent Scheduling Models */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-warm-grey bg-soft-white p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                Supported Curricula &amp; Mentor Standards
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                Matched by subject depth and clarity of explanation.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Every learner is paired with a vetted subject specialist selected
                for live problem-solving clarity, conceptual patience, and regular
                parent progress check-ins—never scripted slides.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "CBSE",
                  "ICSE / ISC",
                  "Kerala & State Syllabi",
                  "IGCSE / IB Support",
                  "Undergraduate STEM & Coding",
                  "Python · Web · Logic Foundations",
                ].map((board) => (
                  <span
                    key={board}
                    className="rounded-full border border-warm-grey bg-warm-ivory px-3 py-1 font-mono text-[11px] text-charcoal"
                  >
                    {board}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-warm-grey bg-soft-white p-6 sm:p-8 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
                Session &amp; Pricing Structure
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                Flexible pacing without batch lock-in.
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <strong className="text-charcoal">Diagnostic Start:</strong>{" "}
                  Confirm level, syllabus gaps, and tutor fit before committing to
                  weekly blocks.
                </li>
                <li>
                  <strong className="text-charcoal">Hourly &amp; Monthly Plans:</strong>{" "}
                  Fees are scoped clearly by grade level and weekly hours and
                  confirmed in writing up front.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tutoring Process */}
      <section className="border-t border-warm-grey bg-soft-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                How Tutoring Works
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Simple to begin, transparent for parents.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Students connect online from home with a dedicated mentor, while
                parents receive clear communication on progress and schedules.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {TUTORING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-warm-grey bg-warm-ivory/40 p-6"
                >
                  <span className="font-mono text-xs font-medium text-burnt-orange">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA
        eyebrow="Parent & Student Enquiries"
        heading="Looking for thoughtful 1:1 online tutoring or mentorship?"
        description="Tell us the student's current level, subjects, and goals. We will help match the right format and schedule."
        divisionParam="learning"
        primaryLabel="Enquire for Learning"
      />
    </>
  );
}
