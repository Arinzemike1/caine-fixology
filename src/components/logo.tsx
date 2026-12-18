import { LOGO_PATH, LOGO_VIEWBOX, MARK_VIEWBOX } from "./logo-path";

type Props = {
  className?: string;
  /** "full" = icon + wordmark, "mark" = icon only */
  variant?: "full" | "mark";
  title?: string;
};

/**
 * The Caine Fixology logo as a crisp vector. It takes the current text colour,
 * so `text-ink` or `text-white` recolours it.
 */
export function Logo({ className, variant = "full", title = "Caine Fixology" }: Props) {
  return (
    <svg
      viewBox={variant === "full" ? LOGO_VIEWBOX : MARK_VIEWBOX}
      fill="currentColor"
      role="img"
      aria-label={title}
      className={className}
    >
      <path fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  );
}
