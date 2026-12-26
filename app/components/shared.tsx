import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { isTodo, type Logo, type Project } from "@/data/portfolio";

export function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-heading`}
      className="relative isolate scroll-mt-4 overflow-hidden md:scroll-mt-0"
    >
      <div className="wrap py-16 md:py-24">{children}</div>
    </section>
  );
}

export function Badge({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-1.5 rounded-lg border bg-tile/50 px-2.5 py-0.5 text-sm font-medium">
      <Icon aria-hidden="true" className="size-3.5" />
      {children}
    </p>
  );
}

/** A badge, then a title whose last part (`fade`) fades out, then an optional intro. */
export function SectionHeading({
  id,
  badge,
  icon,
  title,
  fade,
  intro,
  page = false,
}: {
  id: string;
  badge: string;
  icon: LucideIcon;
  title: string;
  fade: string;
  intro?: string;
  page?: boolean; // the title of a whole page
}) {
  const Heading = page ? "h1" : "h2";

  return (
    <div className="text-center">
      <Badge icon={icon}>{badge}</Badge>
      <Heading
        id={`${id}-heading`}
        className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-5xl"
      >
        {title} <span className="fade-text bg-linear-to-r pb-1">{fade}</span>
      </Heading>
      {intro && (
        <p className="mx-auto mt-5 max-w-[42rem] text-lg text-pretty text-muted">{intro}</p>
      )}
    </div>
  );
}

/** Project logos, each on the background it was drawn for. They sit beside the project's name. */
export function Logos({ logos }: { logos: readonly Logo[] }) {
  if (logos.length === 0) return null;

  return (
    <span className="flex shrink-0 gap-1.5">
      {logos.map(({ src, on }) => (
        <span
          key={src.src}
          className={`grid h-11 min-w-11 place-items-center rounded-lg border px-1.5 ${
            on === "dark" ? "bg-logo-dark" : "bg-logo-light"
          }`}
        >
          <Image src={src} alt="" sizes="6rem" className="h-8 w-auto" />
        </span>
      ))}
    </span>
  );
}

export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-tile">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

/** Plain text, or a visible placeholder while the value is still TODO. */
export function Text({ children }: { children: string }) {
  return isTodo(children) ? <span className="todo">{children}</span> : children;
}

export function Pills({
  items,
  large = false,
  className = "",
}: {
  items: readonly string[];
  large?: boolean;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap ${large ? "gap-2" : "gap-1.5"} ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-md border bg-tile/50 font-mono text-muted ${
            large ? "px-2 py-1 text-[0.8125rem]" : "px-1.5 py-0.5 text-xs"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Label and value rows on a card. */
export function FactCard({
  rows,
  className = "",
}: {
  rows: { label: string; value: ReactNode }[];
  className?: string;
}) {
  return (
    <dl
      className={`card grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 text-[0.9375rem] sm:gap-x-5 sm:text-base ${className}`}
    >
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className="col-span-2 grid grid-cols-subgrid border-b px-4 py-3 last:border-b-0 sm:px-5"
        >
          <dt className="text-muted">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A 16:10 frame, showing a placeholder until there is a screenshot. */
export function Cover({
  cover,
  sizes,
  decorative = false,
  priority = false,
}: {
  cover: Project["cover"];
  sizes: string;
  decorative?: boolean;
  priority?: boolean; // in view when the page opens, so load it first
}) {
  if (isTodo(cover)) {
    return (
      <div className="grid-lines grid aspect-[16/10] place-items-center bg-paper">
        <span className="todo bg-surface">TODO: Screenshot</span>
      </div>
    );
  }

  return (
    <Image
      src={cover.src}
      alt={decorative ? "" : cover.alt}
      sizes={sizes}
      priority={priority}
      className="aspect-[16/10] w-full bg-paper object-cover object-top"
    />
  );
}

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`size-4 shrink-0 ${back ? "rotate-180" : ""}`}
    >
      <path d="M2.5 8h11m-4-4 4 4-4 4" />
    </svg>
  );
}
