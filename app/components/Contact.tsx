import { ArrowUpRight, FileText, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { IconTile, Section, SectionHeading, Text } from "./shared";

const [mailbox, mailHost] = profile.email.split("@");

const links = [
  {
    label: "GitHub",
    detail: profile.githubUrl.replace("https://github.com/", ""),
    href: profile.githubUrl,
    icon: Github,
  },
  { label: "LinkedIn", detail: profile.name, href: profile.linkedinUrl, icon: Linkedin },
  {
    label: "Email",
    detail: (
      <>
        {mailbox}
        <wbr />@{mailHost}
      </>
    ),
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  { label: "Résumé", detail: "PDF", href: profile.resumeUrl, icon: FileText },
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
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {links.map(({ label, detail, href, icon }) => (
            <li key={label}>
              <a href={href} className="card-link group flex items-center gap-4 p-4 sm:p-6">
                <IconTile icon={icon} />
                <span className="min-w-0 grow">
                  <span className="block text-lg font-semibold">{label}</span>
                  <span className="block text-[0.9375rem] wrap-anywhere text-muted">{detail}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted max-sm:hidden transition-[color] duration-150 ease-out group-hover:text-ink"
                />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4 sm:mt-6">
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
