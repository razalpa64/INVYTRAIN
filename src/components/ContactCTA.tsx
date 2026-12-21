import { MessageSquare } from "lucide-react";
import { ShapeButton } from "@/components/ShapeButton";
import { BRAND } from "@/data/brand";

interface ContactCTAProps {
  eyebrow?: string;
  headingMuted?: string;
  heading?: string;
  description?: string;
  divisionParam?: "projects" | "learning" | "events";
  primaryLabel?: string;
}

export function ContactCTA({
  eyebrow = "Start a Project",
  headingMuted = "Have something in mind?",
  heading = "Let's build a brighter tomorrow.",
  description = "Share what you are planning—whether personalized 1:1 tutoring, a custom website or software build, or a digital celebration hub. Clear next steps and honest scope with zero pressure.",
  divisionParam,
  primaryLabel = "Start a Conversation",
}: ContactCTAProps) {
  const contactHref = divisionParam
    ? `/contact?division=${divisionParam}`
    : "/contact";

  return (
    <section className="bg-soft-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-[24px] border border-warm-grey bg-warm-ivory p-7 sm:rounded-[32px] sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-burnt-orange">
              {eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.08] sm:text-5xl">
              <span className="block text-muted">{headingMuted}</span>
              <span className="mt-1 block text-charcoal">{heading}</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-muted sm:text-base">
              {description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ShapeButton
                label={primaryLabel}
                href={contactHref}
                variant="dark"
                size="lg"
              />
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-soft-white px-5 text-sm font-medium text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-soft-white"
              >
                <MessageSquare
                  className="h-4 w-4 text-burnt-orange"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
