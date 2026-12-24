import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { Cover, Logos, Pills, Text } from "./shared";

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, summary, stack, cover, logos } = project;

  return (
    <Link
      href={`/projects/${slug}`}
      aria-labelledby={`${slug}-title`}
      className="card-link flex h-full flex-col overflow-hidden"
    >
      <div className="border-b">
        <Cover
          cover={cover}
          decorative
          sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 50vw, 100vw"
        />
      </div>
      <div className="flex grow flex-col p-5">
        <div className="flex min-h-11 flex-wrap items-center gap-3">
          <Logos logos={logos} />
          <h3 id={`${slug}-title`} className="text-lg leading-snug font-semibold tracking-tight">
            {title}
          </h3>
        </div>
        <p className="mt-3 text-base text-pretty text-muted">
          <Text>{summary}</Text>
        </p>
        <Pills items={stack.slice(0, 4)} className="mt-auto pt-5" />
      </div>
    </Link>
  );
}
