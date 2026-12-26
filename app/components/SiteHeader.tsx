import { Github, Linkedin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { NavLinks } from "./NavLinks";
import { SectionLink } from "./SectionLink";
import { ThemeToggle } from "./ThemeToggle";
import { WaveReveal } from "./WaveReveal";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b bg-paper/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-x-3 px-4 text-[0.9375rem] sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        <SectionLink
          href="/#top" // a plain "/" would jump instead of scrolling
          className="justify-self-start text-lg font-bold tracking-tight transition-opacity duration-150 ease-out hover:opacity-70 max-md:hidden"
        >
          {profile.name}
        </SectionLink>
        <NavLinks />
        <div className="flex items-center gap-x-1 justify-self-end">
          <ThemeToggle />
          <a href={profile.githubUrl} aria-label="GitHub" className="icon-btn max-sm:hidden">
            <Github aria-hidden="true" className="size-[1.125rem]" />
          </a>
          <a href={profile.linkedinUrl} aria-label="LinkedIn" className="icon-btn max-sm:hidden">
            <Linkedin aria-hidden="true" className="size-[1.125rem]" />
          </a>
          <a
            href={profile.resumeUrl}
            className="btn-wave ml-2 h-9 px-4 text-[0.9375rem] max-sm:hidden"
          >
            <WaveReveal>Resume</WaveReveal>
          </a>
        </div>
      </nav>
    </header>
  );
}
