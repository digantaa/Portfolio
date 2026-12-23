import type { ReactNode } from "react";
import { isTodo, type ProjectLinks as Links } from "@/data/portfolio";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t py-16 md:py-24"
    >
      <h2
        id={`${id}-heading`}
        className="mb-10 text-3xl font-medium tracking-tight md:mb-14 md:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Plain text, or a visible placeholder while the value is still TODO. */
export function Text({ children }: { children: string }) {
  return isTodo(children) ? <span className="todo">{children}</span> : children;
}

export function Stack({ items }: { items: string[] }) {
  return <span className="font-mono text-sm">{items.join(", ")}</span>;
}

export function ProjectLinks({ project, links }: { project: string; links: Links }) {
  const entries = [
    { label: "Live", href: links.live },
    { label: "Code", href: links.repo },
  ];

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2">
      {entries.map(({ label, href }) => {
        if (!href) return null;
        return (
          <li key={label}>
            {isTodo(href) ? (
              <span className="todo">TODO: {label}</span>
            ) : (
              <a href={href} className="link -my-1 inline-block py-1">
                {label}
                <span className="sr-only"> for {project}</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
