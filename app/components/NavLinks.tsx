"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SectionLink } from "./SectionLink";

const links = [
  { href: "/#top", label: "Home" }, // a plain "/" would jump instead of scrolling
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function NavLinks() {
  const current = useCurrentLink();

  return (
    <ul className="flex gap-x-4 max-[22.5rem]:gap-x-3 max-[22.5rem]:text-sm sm:gap-x-6">
      {links.map(({ href, label }) => (
        <li key={href}>
          {/* Not a plain <a>: after a plain #hash link, Next.js can't go back from a project page. */}
          <SectionLink
            href={href}
            aria-current={current === href ? "true" : undefined}
            className="flex h-16 items-center border-y-2 border-transparent font-medium text-muted transition-[color,border-color] duration-200 ease-out hover:text-ink aria-[current]:border-b-ink aria-[current]:text-ink"
          >
            {label}
          </SectionLink>
        </li>
      ))}
    </ul>
  );
}

/** The page's own link. On the home page, Contact once it crosses a line 40% down the screen. */
function useCurrentLink() {
  const pathname = usePathname();
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (pathname !== "/" || !contact) return;

    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => setAtContact(isIntersecting),
      { rootMargin: "-40% 0px -60% 0px" },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === "/") return atContact ? "/#contact" : "/#top";
  return links.find(({ href }) => pathname.startsWith(href))?.href;
}
