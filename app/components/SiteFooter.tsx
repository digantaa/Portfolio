import { profile } from "@/data/portfolio";

const links = [
  { href: profile.githubUrl, label: "GitHub" },
  { href: profile.linkedinUrl, label: "LinkedIn" },
  { href: profile.resumeUrl, label: "Résumé (PDF)" },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="mx-auto max-w-4xl px-5 sm:px-8">
      <div className="border-t py-16 md:py-24">
        <h2 className="text-3xl font-medium tracking-tight md:text-4xl">Contact</h2>
        <p className="mt-6 text-xl sm:text-3xl">
          <a href={`mailto:${profile.email}`} className="link">
            {profile.email}
          </a>
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6">
          {links.map(({ href, label }) => (
            <li key={label}>
              <a href={href} className="link block py-2">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="flex justify-between border-t py-6 text-base text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top" className="link">
          Back to top
        </a>
      </p>
    </footer>
  );
}
