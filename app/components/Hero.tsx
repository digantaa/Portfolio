import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { experience, profile } from "@/data/portfolio";
import { ArrowFill } from "./ArrowFill";
import { SectionLink } from "./SectionLink";
import { WaveReveal } from "./WaveReveal";

const job = experience.find(({ kind }) => kind === "work");

export function Hero() {
  return (
    <section aria-labelledby="name" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="grid-lines absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_0%,#000_55%,transparent_100%)]"
      />
      <div aria-hidden="true" className="glow top-0 left-[4%]" />
      <div aria-hidden="true" className="glow right-[4%] bottom-0 opacity-60" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-12 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col items-center text-center lg:order-2 lg:items-start lg:text-left">
          {job && (
            <Link
              href="/about#experience"
              className="reveal inline-flex items-center gap-2 rounded-full border bg-surface px-4 py-1.5 text-[0.9375rem] text-muted transition-[color,border-color] duration-150 ease-out hover:border-muted/60 hover:text-ink"
            >
              Now at {job.org}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          )}
          <h1
            id="name"
            className="reveal [--from:1] fade-text mt-6 bg-linear-to-b from-40% pb-3 text-5xl leading-[0.98] font-bold tracking-tighter text-balance [--step:1] sm:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="reveal mt-3 text-xl font-medium text-muted [--step:2] sm:text-2xl">
            {profile.role}
          </p>
          <p className="reveal [--from:1] mt-5 max-w-[34rem] text-lg text-pretty [--step:2]">
            {profile.intro}
          </p>
          <div className="reveal mt-8 flex flex-wrap justify-center gap-3 [--step:3]">
            <Link href="/projects" className="btn-fill">
              <ArrowFill>See my work</ArrowFill>
            </Link>
            <SectionLink href="#contact" className="btn-wave">
              <WaveReveal>Get in touch</WaveReveal>
            </SectionLink>
          </div>
          {/* The header has no room for these on a phone. */}
          <div className="reveal mt-5 flex gap-x-6 [--step:3] sm:hidden">
            <a href={profile.resumeUrl} className="link py-2">
              Resume
            </a>
            <a href={profile.githubUrl} className="link py-2">
              GitHub
            </a>
            <a href={profile.linkedinUrl} className="link py-2">
              LinkedIn
            </a>
          </div>
        </div>
        <Image
          src={profile.banner.src}
          alt={profile.banner.alt}
          priority
          sizes="(min-width: 72rem) 30rem, (min-width: 64rem) 42vw, (min-width: 31rem) 28rem, calc(100vw - 2.5rem)"
          className="reveal aspect-[4/5] w-full rounded-2xl border object-cover object-[38%_50%] [--from:1] max-lg:mx-auto max-lg:max-w-md lg:order-1 lg:max-h-[calc(100svh-10rem)]"
        />
      </div>
    </section>
  );
}
