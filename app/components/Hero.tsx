import { profile } from "@/data/portfolio";

const headline =
  "reveal text-[2.75rem] leading-[1.04] font-medium tracking-[-0.035em] text-balance sm:text-6xl md:text-7xl";

const links = [
  { href: profile.resumeUrl, label: "Résumé" },
  { href: profile.githubUrl, label: "GitHub" },
  { href: profile.linkedinUrl, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, label: "Email" },
];

export function Hero() {
  return (
    <section id="about" aria-labelledby="name" className="py-16 md:py-28">
      <h1 id="name" className={`${headline} [--step:1]`}>
        {profile.name}
      </h1>
      <p className={`${headline} text-muted [--step:2]`}>{profile.role}</p>

      <div className="rail mt-10 md:mt-14">
        <div className="md:col-start-2">
          <p className="reveal max-w-[34rem] text-lg leading-relaxed text-pretty [--step:3] sm:text-xl sm:leading-relaxed">
            {profile.intro}
          </p>
          <ul className="reveal mt-6 flex flex-wrap gap-x-6 [--step:4]">
            {links.map(({ href, label }) => (
              <li key={label}>
                <a href={href} className="link block py-2">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
