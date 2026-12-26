import { Code2 } from "lucide-react";
import type { Metadata } from "next";
import { Archive } from "@/app/components/Archive";
import { ProjectCard } from "@/app/components/ProjectCard";
import { ProjectGrid } from "@/app/components/ProjectGrid";
import { SectionHeading } from "@/app/components/shared";
import { categories, projects, type Category } from "@/data/portfolio";

const description =
  "Client work at Crobstacle Ventures and personal projects, from online shops and property sites to lighting design software.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { type: "website", url: "/projects", title: "Projects", description },
};

const tabs = [
  { id: "all", label: "All", count: projects.length },
  ...(Object.keys(categories) as Category[]).map((id) => ({
    id,
    label: categories[id],
    count: projects.filter(({ category }) => category === id).length,
  })),
].filter(({ count }) => count > 0);

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="glow top-0 -left-40" />
      <div className="wrap py-16 md:py-24">
        <SectionHeading
          id="projects"
          page
          badge="Projects"
          icon={Code2}
          title="Things I’ve"
          fade="worked on"
          intro={description}
        />
        <div className="mt-10">
          <h2 className="sr-only">All projects</h2>
          <ProjectGrid
            tabs={tabs}
            items={projects.map((project, index) => ({
              slug: project.slug,
              category: project.category,
              card: <ProjectCard project={project} priority={index === 0} />,
            }))}
          />
        </div>
        <Archive />
      </div>
    </main>
  );
}
