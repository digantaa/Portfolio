import { AppWindow, CreditCard, Database, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Experience } from "@/app/components/Experience";
import { SectionLink } from "@/app/components/SectionLink";
import { Badge, IconTile, Pills } from "@/app/components/shared";
import { WaveReveal } from "@/app/components/WaveReveal";
import { about, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: about.bio[0],
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", url: "/about", title: "About", description: about.bio[0] },
};

const focusIcons = { web: AppWindow, cms: Database, launch: CreditCard };

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1}>
      <section aria-labelledby="about-heading" className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="glow top-0 -left-40" />
        <div className="wrap grid items-center gap-10 pt-12 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:gap-14 md:pt-20">
          <Image
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            priority
            sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 40vw, 100vw"
            className="reveal [--from:1] aspect-[4/5] w-full rounded-2xl border object-cover object-[50%_45%] max-md:mx-auto max-md:max-w-sm"
          />
          <div className="reveal [--from:1]">
            <Badge icon={UserRound}>About</Badge>
            <h1
              id="about-heading"
              className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-5xl"
            >
              Hi, I’m <span className="fade-text bg-linear-to-r pb-1">Diganta</span>
            </h1>
            <div className="mt-6 space-y-4 text-lg text-pretty text-muted">
              {about.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.resumeUrl} className="btn-wave">
                <WaveReveal>Resume</WaveReveal>
              </a>
              <SectionLink href="/#contact" className="btn-wave">
                <WaveReveal>Get in touch</WaveReveal>
              </SectionLink>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap py-12 md:py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight">What I work on</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {about.focus.map(({ icon, title, detail }) => (
            <li key={title} className="card p-6">
              <IconTile icon={focusIcons[icon]} />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-base text-pretty text-muted">{detail}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-16 text-center text-3xl font-bold tracking-tight">Tech stack</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {about.stack.map(({ domain, items }) => (
            <div key={domain} className="card p-6">
              <h3 className="font-semibold">{domain}</h3>
              <Pills items={items} large className="mt-4" />
            </div>
          ))}
        </div>
      </div>

      <Experience />
    </main>
  );
}
