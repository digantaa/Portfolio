"use client";

import { useState, type ReactNode } from "react";

interface Tab {
  id: string;
  label: string;
  count: number;
}

interface Item {
  slug: string;
  category: string;
  card: ReactNode;
}

export function ProjectGrid({ tabs, items }: { tabs: Tab[]; items: Item[] }) {
  const [active, setActive] = useState("all");
  const shown = items.filter(({ category }) => active === "all" || category === active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap justify-center gap-2"
      >
        {tabs.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive(id)}
            className="cursor-pointer rounded-full border bg-surface px-3.5 py-1.5 text-[0.9375rem] text-muted transition-[color,background-color,border-color] duration-150 ease-out hover:border-muted/60 hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper sm:px-4 sm:text-base"
          >
            {label} <span className="ml-1 font-mono text-xs max-sm:hidden">{count}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(({ slug, card }) => (
          <li key={slug}>{card}</li>
        ))}
      </ul>
    </>
  );
}
