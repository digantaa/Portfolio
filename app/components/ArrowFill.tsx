import { ArrowRight } from "lucide-react";

/**
 * The inside of a `btn-fill` link or button: a circled arrow that grows to fill the pill on hover.
 * The label is drawn twice, so its colour changes exactly where the fill passes over it.
 */
export function ArrowFill({ children }: { children: string }) {
  return (
    <>
      {children}
      <span aria-hidden="true" className="btn-fill-layer">
        {children}
        <span className="btn-fill-icon">
          <ArrowRight />
          <ArrowRight />
        </span>
      </span>
    </>
  );
}
