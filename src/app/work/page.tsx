import type { Metadata } from "next";
import { ContactCTA } from "@/components/ContactCTA";
import { WorkDirectory } from "@/components/WorkDirectory";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Our Work — Systems, Platforms & Digital Experiences",
  description:
    "Explore verified platforms and service blueprints across Invytra Projects, Invytra Learning, and Invytra Events.",
  alternates: { canonical: `${BRAND.domain}/work` },
  openGraph: {
    url: `${BRAND.domain}/work`,
    title: "Our Work — Systems, Platforms & Digital Experiences",
    description:
      "Explore verified platforms and service blueprints across Invytra Projects, Invytra Learning, and Invytra Events.",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-warm-grey bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">
            Our Work
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] text-charcoal sm:text-5xl lg:leading-[1.08]">
            Platforms, software architectures, and celebration experiences.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Below is an honest view of Invytra&apos;s active platforms and core
            system architectures. Where client-specific deployments are private
            or awaiting publication consent, slots are clearly marked for
            verified screenshots.
          </p>
        </div>
      </section>

      <section className="bg-warm-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <WorkDirectory />
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
