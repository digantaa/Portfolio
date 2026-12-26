import { ArrowRight } from "lucide-react";

/**
 * The inside of a `btn-wave` link: two joined circles that swell from the top-left corner
 * and flood the button on hover, while one arrow replaces the other.
 */
export function WaveReveal({ children }: { children: string }) {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 15 14" className="btn-wave-fill">
        <circle cx="5" cy="8.8" r="5" />
        <circle cx="10" cy="5.1" r="5" />
      </svg>
      <span className="btn-wave-label">{children}</span>
      <span aria-hidden="true" className="btn-wave-icon">
        <ArrowRight />
        <ArrowRight />
      </span>
    </>
  );
}
