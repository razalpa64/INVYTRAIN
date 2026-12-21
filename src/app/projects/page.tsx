import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Code2, Cpu, ExternalLink, FileCode2, Globe } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { CornerFillet } from "@/components/CornerFillet";
import { Reveal } from "@/components/MotionPrimitives";
import { ShapeButton } from "@/components/ShapeButton";
import { BRAND } from "@/data/brand";
import { SELECTED_WORK } from "@/data/work";

export const metadata: Metadata = {
  title: "Invytra Projects — Websites, Applications & Software Engineering",
  description:
    "Custom websites, full-stack web and mobile applications, SaaS MVPs, and structured academic software engineering with documentation and walkthroughs.",
  alternates: { canonical: `${BRAND.domain}/projects` },
  openGraph: {
    url: `${BRAND.domain}/projects`,
    title: "Invytra Projects — Websites, Applications & Software Engineering",
    description:
      "Custom websites, full-stack web and mobile applications, SaaS MVPs, and structured academic software engineering with documentation and walkthroughs.",
  },
};

const PROJECT_DELIVERABLES = [
  "Clean, modular source code you fully own",
  "System architecture & database schema diagrams",
  "Local setup, environment & deployment guide",
  "Personal code walkthrough & viva preparation",
];

const DEV_STAGES = [
  {
    step: "01",
    title: "Scoping & Technical Spec",
    detail:
      "We clarify user workflows, technical constraints, and exact deliverables in writing before writing a single line of code.",
  },
  {
    step: "02",
    title: "System Architecture",
    detail:
      "Database schemas, API contracts, and UI structure are designed together so frontend and backend stay clean and predictable.",
  },
  {
    step: "03",
    title: "Iterative Build & QA",
    detail:
      "Features are implemented in modular milestones with responsive testing, input validation, and clear error handling.",
  },
  {
    step: "04",
    title: "Documentation & Handover",
    detail:
      "You receive the complete repository, architectural documentation, setup instructions, and a walkthrough so you can run and explain it independently.",
  },
];

export default function ProjectsPage() {
  const projectWork = SELECTED_WORK.filter(
    (item) => item.division === "Projects" || item.division === "Product"
  );

  return (
    <>
      {/* Division Hero */}
      <section className="border-b border-warm-grey bg-soft-white studio-grid-bg py-16 sm:py-22 lg:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-warm-grey bg-warm-ivory px-3.5 py-1">
                <span className="font-mono text-[11px] font-medium text-burnt-orange">
                  DIV. 02 &middot; CREATE
                </span>
                <span className="text-xs font-medium text-charcoal">
                  Invytra Projects
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Turning ideas into dependable digital products.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                We design and engineer custom websites, full-stack applications,
                and academic software systems built around clean code, real
                usability, and complete client ownership.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ShapeButton
                  label="Start a Project Brief"
                  href="/contact?division=projects"
                  variant="dark"
                  size="lg"
                />
                <a
                  href="#project-portfolio"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-charcoal/20 bg-warm-ivory/70 px-6 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
                >
                  Explore Work
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-warm-grey bg-warm-ivory p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-deep-brown">
                  Standard on Every Build
                </p>
                <ul className="mt-4 space-y-3">
                  {PROJECT_DELIVERABLES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-burnt-orange"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services: Website vs Application Development */}
      <section className="bg-warm-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
              Development Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              Focused capabilities across web, mobile, and software systems.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Website Development */}
            <Reveal delay={0.05}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-warm-grey bg-soft-white p-8 sm:p-10">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-warm-ivory text-burnt-orange">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-charcoal">
                    Website Development
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    Fast, responsive, search-ready websites crafted to represent
                    your brand or business with clarity—never bloated templates.
                  </p>

                  <dl className="mt-7 space-y-4 border-t border-warm-grey pt-6">
                    <div>
                      <dt className="text-sm font-semibold text-charcoal">
                        Brand & Studio Websites
                      </dt>
                      <dd className="mt-1 text-sm text-muted">
                        Multi-page digital flagships built with Next.js, clear
                        SEO architecture, and refined editorial layout.
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-charcoal">
                        Business & Ordering Platforms
                      </dt>
                      <dd className="mt-1 text-sm text-muted">
                        E-commerce storefronts, service portals, and custom
                        administrative dashboards built around real operations.
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-warm-grey pt-5">
                  {["Next.js", "TypeScript", "Tailwind CSS", "SEO & Performance"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-warm-ivory px-2.5 py-1 font-mono text-[11px] text-charcoal"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </article>
            </Reveal>

            {/* Application Development */}
            <Reveal delay={0.1}>
              <article className="flex h-full flex-col justify-between rounded-3xl bg-charcoal p-8 text-warm-ivory sm:p-10">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-burnt-orange">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-soft-white">
                    Application & Academic Software Development
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-warm-ivory/75">
                    Full-stack web and mobile applications—plus structured
                    capstone and mini-project engineering built so students
                    genuinely understand every module.
                  </p>

                  <dl className="mt-7 space-y-4 border-t border-white/10 pt-6">
                    <div>
                      <dt className="text-sm font-semibold text-soft-white">
                        Full-Stack Web & Mobile Apps
                      </dt>
                      <dd className="mt-1 text-sm text-warm-ivory/70">
                        SaaS MVPs, API backends, PostgreSQL data models, and
                        cross-platform React Native or Flutter applications.
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-soft-white">
                        Capstone & Mini-Project Engineering
                      </dt>
                      <dd className="mt-1 text-sm text-warm-ivory/70">
                        Complete implementation, machine-learning or web
                        pipelines, architecture documentation, and viva prep.
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {["Node.js", "PostgreSQL", "Python / ML", "React Native"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] text-warm-ivory"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </article>
            </Reveal>
          </div>

          {/* Dedicated Note for Student / Capstone Transparency */}
          <div className="mt-6 rounded-2xl border border-warm-grey bg-soft-white px-6 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <FileCode2
                className="mt-0.5 h-5 w-5 shrink-0 text-burnt-orange"
                aria-hidden="true"
              />
              <p className="text-sm text-muted">
                <strong className="font-semibold text-charcoal">
                  Academic Project Support:
                </strong>{" "}
                We never hand over an unexplained zip file. Every academic build
                includes a walkthrough so you can confidently present and defend
                the system.
              </p>
            </div>
            <Link
              href="/terms-and-conditions"
              className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-charcoal underline underline-offset-4 hover:text-burnt-orange"
            >
              Read Academic Terms
            </Link>
          </div>
        </div>
      </section>

      {/* Project Portfolio */}
      <section
        id="project-portfolio"
        className="border-t border-warm-grey bg-soft-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                Project Portfolio
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Representative software builds.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-burnt-orange"
            >
              <span>View full archive</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {projectWork.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col justify-between rounded-3xl border border-warm-grey bg-warm-ivory/45 p-6 sm:p-8"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-warm-grey bg-soft-white">
                    <Image
                      src={item.imagePath}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-br-[18px] bg-warm-ivory px-3.5 py-2">
                      <CornerFillet
                        corner="tl"
                        className="absolute left-full top-0 h-4 w-4 text-warm-ivory"
                      />
                      <CornerFillet
                        corner="tl"
                        className="absolute left-0 top-full h-4 w-4 text-warm-ivory"
                      />
                      <span className="h-1.5 w-1.5 rounded-full bg-burnt-orange" />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                        {item.verificationStatus === "verified-product"
                          ? "Invytra Product"
                          : "Engineering Build"}
                      </span>
                    </div>
                  </div>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-burnt-orange">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-warm-grey pt-4">
                    {item.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-sm text-charcoal"
                      >
                        <Code2
                          className="mt-0.5 h-4 w-4 shrink-0 text-burnt-orange"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.liveUrl && (
                  <div className="mt-6 border-t border-warm-grey pt-4">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-burnt-orange hover:underline"
                    >
                      <span>Visit live product at {item.liveUrl.replace("https://", "")}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Transparent Engagement Models & Timelines */}
          <div className="mt-12 rounded-3xl border border-warm-grey bg-warm-ivory/50 p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
                  Engagement Scope &amp; Timelines
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                  Fixed-scope written proposals &amp; milestone delivery.
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-muted">
                Every build begins with a clear milestone schedule and written
                pricing aligned to feature complexity.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  scope: "Academic & Capstone Systems",
                  timeline: "1–2 weeks typical",
                  detail:
                    "Clean modular implementation, schema diagrams, setup instructions, and live code/viva walkthrough.",
                },
                {
                  scope: "Brand & Studio Websites",
                  timeline: "1–3 weeks typical",
                  detail:
                    "Custom Next.js design & build, technical SEO metadata, mobile responsiveness, and deployment.",
                },
                {
                  scope: "Full-Stack Web / Mobile MVPs",
                  timeline: "3–8 weeks typical",
                  detail:
                    "Authentication, database modeling, API integration, staged QA milestones, and full repository handover.",
                },
              ].map((tier) => (
                <div
                  key={tier.scope}
                  className="rounded-2xl border border-warm-grey bg-soft-white p-5"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-burnt-orange">
                    {tier.timeline}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-semibold text-charcoal">
                    {tier.scope}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {tier.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="border-t border-warm-grey bg-warm-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
              Development Workflow
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              How we take software from idea to handover.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {DEV_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-warm-grey bg-soft-white p-6"
              >
                <span className="font-mono text-xs font-medium text-burnt-orange">
                  {stage.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        eyebrow="Invytra Projects"
        heading="Ready to scope your website, app, or software system?"
        description="Share your idea, requirements, or academic timeline. We will reply with a practical scope and clear next steps."
        divisionParam="projects"
        primaryLabel="Discuss Your Project"
      />
    </>
  );
}
