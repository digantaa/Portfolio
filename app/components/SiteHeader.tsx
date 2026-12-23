import { profile } from "@/data/portfolio";

const sections = [
  { href: "#work", label: "Work" },
  { href: "#archive", label: "Archive" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const linkClass =
  "my-2 block py-2 transition-[color] duration-150 ease-out hover:text-accent active:text-accent";

export function SiteHeader() {
  return (
    <header className="reveal mx-auto max-w-4xl px-5 sm:px-8">
      <nav aria-label="Main" className="flex justify-between border-b text-base">
        <ul className="flex gap-x-3 min-[22.5rem]:gap-x-5 sm:gap-x-7">
          {sections.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={linkClass}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.resumeUrl} className={`${linkClass} max-sm:hidden`}>
          Résumé
        </a>
      </nav>
    </header>
  );
}
