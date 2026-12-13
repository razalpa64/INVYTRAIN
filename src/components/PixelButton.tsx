import Link from "next/link";

// 7x7 arrow pixel matrix matching Papaya's crisp directional button motif
const PIXEL_ARROW_OPACITIES = [
  0, 0, 0, 0.85, 0, 0, 0,
  0, 0, 0, 0.45, 0.9, 0, 0,
  0.35, 0.55, 0.7, 0.85, 1, 0.95, 0,
  0.5, 0.75, 0.9, 1, 1, 1, 1,
  0.35, 0.55, 0.7, 0.85, 1, 0.95, 0,
  0, 0, 0, 0.45, 0.9, 0, 0,
  0, 0, 0, 0.85, 0, 0, 0,
];

interface PixelButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}

function PixelField() {
  return (
    <span className="invytra-pixel-btn__field" aria-hidden="true">
      {PIXEL_ARROW_OPACITIES.map((opacity, idx) => (
        <span key={idx} style={{ opacity }} />
      ))}
    </span>
  );
}

export function PixelButton({
  label,
  href,
  external = false,
  onClick,
  className = "",
}: PixelButtonProps) {
  if (href && (external || href.startsWith("http") || href.startsWith("#"))) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={`invytra-pixel-btn ${className}`}
      >
        <span>{label}</span>
        <PixelField />
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={`invytra-pixel-btn ${className}`}>
        <span>{label}</span>
        <PixelField />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`invytra-pixel-btn ${className}`}
    >
      <span>{label}</span>
      <PixelField />
    </button>
  );
}
