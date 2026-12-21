interface CornerFilletProps {
  corner?: "tl" | "tr" | "bl" | "br";
  className?: string;
}

const ROTATION: Record<NonNullable<CornerFilletProps["corner"]>, string> = {
  tl: "",
  tr: "rotate-90",
  br: "rotate-180",
  bl: "-rotate-90",
};

/**
 * Exact mathematical quarter-circle concave fillet (50x50 viewBox)
 * bridging sculpted tab cutouts flush into rounded containers.
 */
export function CornerFillet({
  corner = "tl",
  className = "",
}: CornerFilletProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 50 50"
      className={`pointer-events-none select-none fill-current ${ROTATION[corner]} ${className}`}
    >
      <path d="M50 0C22.386 0 0 22.386 0 50V0H50Z" />
    </svg>
  );
}
