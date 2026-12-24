import { ArrowRight, Code2 } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Section, SectionHeading } from "./shared";

export function SelectedWork() {
  return (
    <Section id="work">
      <SectionHeading id="work" badge="Projects" icon={Code2} title="Selected" fade="work" />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter(({ featured }) => featured)
          .map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
      </ul>
      <p className="mt-10 text-center">
        <Link href="/projects" className="btn btn-outline px-6 py-2.5">
          All projects
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </p>
    </Section>
  );
}
