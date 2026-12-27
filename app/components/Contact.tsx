import { ArrowUpRight, File as FileIcon, MessageCircle } from "lucide-react";
import type { SVGProps } from "react";
import { profile } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { Section, SectionHeading, Text } from "./shared";

const links = [
  {
    label: "GitHub",
    detail: profile.githubUrl.replace("https://github.com/", ""),
    href: profile.githubUrl,
    icon: GitHubMark,
  },
  { label: "LinkedIn", detail: profile.name, href: profile.linkedinUrl, icon: LinkedInMark },
  { label: "Resume", detail: "PDF", href: profile.resumeUrl, icon: FileIcon },
];

export function Contact() {
  return (
    <Section id="contact">
      <div aria-hidden="true" className="glow top-0 -left-40" />
      <div aria-hidden="true" className="glow -right-40 bottom-0 opacity-60" />

      <SectionHeading
        id="contact"
        badge="Get in touch"
        icon={MessageCircle}
        title="Let’s"
        fade="connect"
        intro="Write to me about a role, a project or anything on this site."
      />
      <div className="mx-auto mt-12 max-w-4xl">
        <ul className="grid gap-4.5 md:grid-cols-3">
          {links.map(({ label, detail, href, icon: Icon }) => (
            <li key={label}>
              {/* A row on small screens. From md up the text sits below the icon and the arrow. */}
              <a
                href={href}
                className="card-link group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] content-start items-center gap-x-4 rounded-[1.25rem] p-5 focus-visible:border-muted/60 focus-visible:shadow-lift motion-safe:focus-visible:-translate-y-0.5 motion-reduce:transition-none md:grid-cols-2 md:gap-y-9 lg:p-6"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-6 text-ink/85 transition-[color] duration-200 ease-out group-hover:text-ink group-focus-visible:text-ink motion-reduce:transition-none"
                />
                <span className="md:order-last md:col-span-2">
                  <span className="block text-lg leading-snug font-medium">{label}</span>
                  <span className="block font-mono text-[0.9375rem] text-muted">{detail}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-4 justify-self-end text-muted/70 transition-[color] duration-200 ease-out group-hover:text-ink group-focus-visible:text-ink motion-reduce:transition-none"
                />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 border-t pt-10 md:mt-12 md:pt-12">
          <ContactForm accessKey={profile.web3formsKey} email={profile.email} />
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-center text-base text-muted">
          <li>{profile.location}</li>
          <li>
            <Text>{profile.availability}</Text>
          </li>
        </ul>
      </div>
    </Section>
  );
}

/** GitHub's solid mark, from Octicons (MIT). Lucide only has an outline. */
function GitHubMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

/** The solid "in" of LinkedIn's mark, drawn to match. */
function LinkedInMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="5" cy="5" r="2.4" />
      <path d="M3 8.5h4v12H3zM10.5 8.5h4v1.3c.7-1 1.9-1.6 3.4-1.6 2.9 0 4.6 1.8 4.6 5v7.3h-4v-6.6c0-1.5-.6-2.3-1.9-2.3s-2.1.8-2.1 2.3v6.6h-4z" />
    </svg>
  );
}
