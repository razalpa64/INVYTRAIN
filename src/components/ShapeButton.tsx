import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ShapeButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  variant?: "dark" | "orange" | "ivory";
  size?: "md" | "lg";
  className?: string;
}

/**
 * Signature tactile pill CTA paired with a detached circular arrow badge
 * that smoothly connects and rotates on hover.
 */
export function ShapeButton({
  label,
  href = "/contact",
  external = false,
  variant = "dark",
  size = "md",
  className = "",
}: ShapeButtonProps) {
  const pillColors =
    variant === "orange"
      ? "bg-burnt-orange text-soft-white group-hover:bg-burnt-orange-hover"
      : variant === "ivory"
      ? "bg-warm-ivory text-charcoal border border-charcoal/15 group-hover:bg-charcoal group-hover:text-soft-white"
      : "bg-charcoal text-soft-white group-hover:bg-burnt-orange";

  const badgeColors =
    variant === "orange"
      ? "bg-burnt-orange text-soft-white group-hover:bg-burnt-orange-hover"
      : variant === "ivory"
      ? "bg-warm-ivory text-charcoal border border-charcoal/15 group-hover:bg-burnt-orange group-hover:text-soft-white group-hover:border-burnt-orange"
      : "bg-charcoal text-soft-white group-hover:bg-burnt-orange";

  const heightClass = size === "lg" ? "h-12" : "h-11";
  const badgeSize = size === "lg" ? "h-12 w-12" : "h-11 w-11";
  const padClass = size === "lg" ? "px-6 text-sm" : "px-5 text-[13.5px]";

  const inner = (
    <span className="inline-flex items-center">
      <span
        className={`inline-flex ${heightClass} items-center rounded-full font-medium tracking-[-0.01em] transition-colors duration-300 ${padClass} ${pillColors}`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`-ml-1.5 inline-flex ${badgeSize} shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-out group-hover:ml-1.5 ${badgeColors}`}
      >
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:rotate-45" />
      </span>
    </span>
  );

  if (external || href.startsWith("http") || href.startsWith("#")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={`group inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-burnt-orange ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`group inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-burnt-orange ${className}`}
    >
      {inner}
    </Link>
  );
}
