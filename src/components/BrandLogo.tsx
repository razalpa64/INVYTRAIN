import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/brand";

interface BrandLogoProps {
  variant?: "nav" | "full-dark";
  href?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Renders the supplied Invytra logo asset preserving its exact original
 * proportions and appearance without distortion or recreation.
 */
export function BrandLogo({
  variant = "nav",
  href = "/",
  priority = false,
  className = "",
}: BrandLogoProps) {
  if (variant === "full-dark") {
    const content = (
      <div
        className={`inline-block bg-black overflow-hidden select-none ${className}`}
      >
        <Image
          src={BRAND.logoPath}
          alt="INVYTRA — Build A Brighter Tomorrow"
          width={240}
          height={240}
          priority={priority}
          className="h-auto w-full max-w-[210px] object-contain"
        />
      </div>
    );

    return href ? (
      <Link
        href={href}
        aria-label="Invytra Home"
        className="inline-block rounded-lg focus-visible:outline-burnt-orange"
      >
        {content}
      </Link>
    ) : (
      content
    );
  }

  // Navbar crest zooms strictly into the folded ribbon emblem of the supplied logo
  const navContent = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black ring-1 ring-charcoal/20 shadow-xs">
        <Image
          src={BRAND.logoPath}
          alt="Invytra Logo"
          width={80}
          height={80}
          priority={priority}
          className="h-full w-full scale-[2.25] translate-y-[26%] object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[0.22em] text-charcoal">
          INVYTRA
        </span>
        <span className="mt-1 font-mono text-[8px] sm:text-[9px] tracking-[0.11em] sm:tracking-[0.14em] text-muted uppercase">
          Build a brighter tomorrow
        </span>
      </span>
    </span>
  );

  return href ? (
    <Link
      href={href}
      aria-label="Invytra Home"
      className="group inline-flex items-center rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
    >
      {navContent}
    </Link>
  ) : (
    navContent
  );
}
