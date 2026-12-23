import Image from "next/image";
import type { ReactNode } from "react";
import { featuredProjects, isTodo, type FeaturedProject } from "@/data/portfolio";
import { ProjectLinks, Section, Stack, Text } from "./shared";

const statuses = {
  live: { label: "Live", dot: "bg-accent" },
  "in-progress": { label: "In progress", dot: "border border-accent" },
  offline: { label: "Offline", dot: "bg-muted" },
};

export function SelectedWork() {
  return (
    <Section id="work" title="Selected work">
      <div className="space-y-20 md:space-y-28">
        {featuredProjects.map((project, index) => (
          <CaseStudy key={project.slug} project={project} index={index + 1} />
        ))}
      </div>
    </Section>
  );
}

function CaseStudy({ project, index }: { project: FeaturedProject; index: number }) {
  const { slug, title, summary, caseStudy } = project;

  return (
    <article id={slug} aria-labelledby={`${slug}-title`}>
      <div className="rail">
        <p className="mb-1 font-mono text-sm text-muted md:mb-0 md:pt-2.5">
          {String(index).padStart(2, "0")}
        </p>
        <div>
          <h3
            id={`${slug}-title`}
            className="text-2xl font-medium tracking-tight sm:text-3xl"
          >
            {title}
          </h3>
          <p className="mt-2 max-w-[34rem] text-lg text-pretty text-muted">
            <Text>{summary}</Text>
          </p>
        </div>
      </div>

      <Cover cover={project.cover} />

      <dl className="space-y-2.5">
        <Row label="Year" compact>
          <span className="font-mono text-sm">
            <Text>{String(project.year)}</Text>
          </span>
        </Row>
        <Row label="Status" compact>
          <Status status={project.status} />
        </Row>
        <Row label="Role" compact>
          <Text>{project.role}</Text>
        </Row>
        <Row label="Stack" compact>
          <Stack items={project.stack} />
        </Row>
        <Row label="Links" compact>
          <ProjectLinks project={title} links={project.links} />
        </Row>
      </dl>

      <dl className="mt-10 space-y-8">
        <Row label="Problem">
          <Text>{caseStudy.problem}</Text>
        </Row>
        <Row label="Decisions">
          <ul className="space-y-5">
            {caseStudy.decisions.map(({ choice, why }) => (
              <li key={choice}>
                <p className="font-medium">
                  <Text>{choice}</Text>
                </p>
                <p className="mt-1 text-muted">
                  <Text>{why}</Text>
                </p>
              </li>
            ))}
          </ul>
        </Row>
        <Row label="Outcome">
          <Text>{caseStudy.outcome}</Text>
        </Row>
      </dl>
    </article>
  );
}

/** Compact rows keep the label beside the value on small screens too. */
function Row({
  label,
  compact = false,
  children,
}: {
  label: string;
  compact?: boolean;
  children: ReactNode;
}) {
  const small = compact
    ? "max-md:grid max-md:grid-cols-[5rem_minmax(0,1fr)] max-md:gap-x-4"
    : "";

  return (
    <div className={`rail ${small}`}>
      <dt className={`text-muted ${compact ? "" : "max-md:mb-1"}`}>{label}</dt>
      <dd className="max-w-[36rem] text-pretty">{children}</dd>
    </div>
  );
}

function Cover({ cover }: { cover: FeaturedProject["cover"] }) {
  if (isTodo(cover)) {
    return (
      <div className="my-8 grid aspect-video place-items-center border bg-surface">
        <span className="todo">TODO: Screenshot</span>
      </div>
    );
  }

  return (
    <Image
      src={cover.src}
      alt={cover.alt}
      sizes="(min-width: 56rem) 52rem, 100vw"
      className="my-8 h-auto w-full border bg-surface"
    />
  );
}

function Status({ status }: { status: FeaturedProject["status"] }) {
  if (isTodo(status)) return <Text>{status}</Text>;

  const { label, dot } = statuses[status];
  return (
    <span className="inline-flex items-center gap-2.5">
      <span aria-hidden="true" className={`size-2 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
