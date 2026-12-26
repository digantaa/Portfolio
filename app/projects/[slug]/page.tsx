import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Arrow, Cover, FactCard, Logos, Pills, Text } from "@/app/components/shared";
import { projects, isTodo, type Project } from "@/data/portfolio";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false; // anything not in projects is a 404

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await findProject(params);
  const { title, summary: description } = project;
  const url = `/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { project, index } = await findProject(params);
  const { title, summary, cover, logos, contributions, caseStudy } = project;
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <main id="main" tabIndex={-1} className="wrap">
      <nav
        aria-label="Projects"
        className="flex items-center justify-between gap-x-6 border-b py-3 text-base"
      >
        <Link href="/projects" className={`${barLink} -ml-1`}>
          <Arrow back />
          All projects
        </Link>
        <div className="flex items-center gap-x-5">
          <p className="font-mono text-sm text-muted max-sm:hidden">
            {index + 1} of {projects.length}
          </p>
          {previous && (
            <Link href={`/projects/${previous.slug}`} className={barLink}>
              Previous<span className="sr-only">: {previous.title}</span>
            </Link>
          )}
          {next && (
            <Link href={`/projects/${next.slug}`} className={barLink}>
              Next<span className="sr-only">: {next.title}</span>
            </Link>
          )}
        </div>
      </nav>

      <article>
        <div className="reveal mt-12 flex flex-wrap items-center gap-4 md:mt-16">
          <Logos logos={logos} />
          <h1 className="text-4xl font-bold tracking-tighter text-balance sm:text-5xl">{title}</h1>
        </div>
        <p className="reveal [--from:1] mt-4 max-w-[38rem] text-lg text-pretty text-muted sm:text-xl">
          <Text>{summary}</Text>
        </p>

        <div className="card reveal mt-10 overflow-hidden [--from:1]">
          <Cover
            cover={cover}
            priority
            sizes="(min-width: 64rem) 60rem, (min-width: 40rem) 100vw, calc(100vw - 2.5rem)"
          />
        </div>

        <div className="grid gap-12 py-12 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-14 md:py-16">
          <Facts project={project} />
          <div className="max-w-[40rem] space-y-12">
            {contributions && (
              <Part title="What I did">
                <ul className="list-disc space-y-3 pl-5 text-pretty marker:text-muted">
                  {contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Part>
            )}
            {caseStudy && (
              <>
                <Part title="Problem">
                  <p className="text-pretty">
                    <Text>{caseStudy.problem}</Text>
                  </p>
                </Part>
                <Part title="Technical decisions">
                  <ul className="space-y-4">
                    {caseStudy.decisions.map(({ choice, why }) => (
                      <li key={choice} className="card p-5 sm:p-6">
                        <h3 className="font-semibold">
                          <Text>{choice}</Text>
                        </h3>
                        <p className="mt-1.5 text-pretty text-muted">
                          <Text>{why}</Text>
                        </p>
                      </li>
                    ))}
                  </ul>
                </Part>
                <Part title="Outcome">
                  <p className="text-pretty">
                    <Text>{caseStudy.outcome}</Text>
                  </p>
                </Part>
              </>
            )}
          </div>
        </div>
      </article>

      <nav aria-label="More projects" className="grid gap-6 border-t py-10 sm:grid-cols-2">
        {previous && <Neighbour project={previous} label="Previous" />}
        {next && <Neighbour project={next} label="Next" />}
      </nav>
    </main>
  );
}

const barLink =
  "flex items-center gap-x-2 rounded-sm p-1 text-muted transition-[color] duration-150 ease-out hover:text-ink";

async function findProject(params: Props["params"]) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  return { project: projects[index], index };
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Facts({ project }: { project: Project }) {
  const { year, role, company, stack, sites, note } = project;

  return (
    <div className="self-start md:sticky md:top-24">
      <FactCard
        rows={[
          { label: "Role", value: <Text>{role}</Text> },
          ...(company ? [{ label: "At", value: company }] : []),
          ...(year ? [{ label: "Year", value: year }] : []),
          { label: "Stack", value: <Pills items={stack} className="pt-0.5" /> },
        ]}
      />
      <div className="mt-4 flex flex-wrap gap-3">
        {sites.map(({ label, href }) =>
          isTodo(href) ? (
            <span key={label} className="todo">
              TODO: {label}
            </span>
          ) : (
            <a key={label} href={href} className="btn btn-outline">
              {label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ),
        )}
      </div>
      {note && <p className="mt-3 text-base text-pretty text-muted">{note}</p>}
    </div>
  );
}

function Neighbour({ project, label }: { project: Project; label: "Previous" | "Next" }) {
  const isNext = label === "Next";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`card-link flex items-center gap-x-5 p-5 ${
        isNext ? "flex-row-reverse justify-between sm:col-start-2" : ""
      }`}
    >
      <Arrow back={!isNext} />
      <span>
        <span className="block text-base text-muted">{label}</span>
        <span className="font-semibold">{project.title}</span>
      </span>
    </Link>
  );
}
