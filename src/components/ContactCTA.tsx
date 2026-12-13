import { MessageSquare } from "lucide-react";
import { PixelButton } from "@/components/PixelButton";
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
  eyebrow = "Get Started",
  headingMuted = "Start with one conversation.",
  heading = "Build a brighter tomorrow.",
  description = "Share what you are planning—whether personalized 1:1 tutoring, a custom website or software build, or a digital celebration hub. You get clear next steps and honest scope with zero pressure.",
  divisionParam,
  primaryLabel = "Start a Conversation",
}: ContactCTAProps) {
  const contactHref = divisionParam
    ? `/contact?division=${divisionParam}`
    : "/contact";

  return (
    <section className="border-t border-warm-grey bg-warm-ivory py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 rounded-2xl border border-warm-grey bg-soft-white p-6 shadow-[0_18px_40px_-30px_rgba(37,37,37,0.22)] sm:p-14 lg:grid-cols-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-burnt-orange">
              {eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.12] sm:text-[44px]">
              <span className="block text-muted">{headingMuted}</span>
              <span className="block text-charcoal">{heading}</span>
            </h2>
          </div>

          <div>
            <p className="text-[15px] leading-relaxed text-muted sm:text-base">
              {description}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <PixelButton
                label={primaryLabel}
                href={contactHref}
                className="w-full justify-between sm:w-auto sm:justify-center"
              />
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-warm-grey bg-warm-ivory/65 px-5 text-sm font-medium text-charcoal transition-colors hover:border-charcoal/35 hover:bg-warm-ivory sm:w-auto"
              >
                <MessageSquare
                  className="h-4 w-4 text-burnt-orange"
                  aria-hidden="true"
                />
                <span>WhatsApp {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
