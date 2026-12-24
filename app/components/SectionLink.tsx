"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

/**
 * A link to a #section. On the same page it scrolls there itself, because Next.js
 * focuses the section mid-scroll, which makes a smooth scroll stop in the wrong place.
 */
export function SectionLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} onClick={handleClick} />;
}

function handleClick(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const { pathname, hash } = event.currentTarget;
  const section = document.getElementById(hash.slice(1));
  if (pathname !== location.pathname || !section) return;

  event.preventDefault();
  if (hash !== location.hash) history.pushState(null, "", hash);
  section.scrollIntoView();
  section.focus({ preventScroll: true });
}
