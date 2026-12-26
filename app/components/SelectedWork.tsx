import { Code2 } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { ArrowFill } from "./ArrowFill";
import { HoverCard } from "./HoverCard";
import { Section, SectionHeading } from "./shared";

export function SelectedWork() {
  return (
    <Section id="work">
      <SectionHeading id="work" badge="Projects" icon={Code2} title="Selected" fade="work" />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter(({ featured }) => featured)
          .map((project) => (
            // Two columns leave the last of three alone, so it takes the whole row.
            <li
              key={project.slug}
              className="sm:max-lg:last:odd:col-span-2 sm:max-lg:last:odd:[--card:3/2] sm:max-lg:last:odd:[--photo:2/1]"
            >
              <HoverCard project={project} />
            </li>
          ))}
      </ul>
      <p className="mt-10 text-center">
        <Link href="/projects" className="btn-fill">
          <ArrowFill>All projects</ArrowFill>
        </Link>
      </p>
    </Section>
  );
}
