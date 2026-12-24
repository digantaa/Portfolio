import { archiveProjects, isTodo, type ProjectLinks } from "@/data/portfolio";

export function Archive() {
  return (
    <div className="mt-20">
      <h2 id="archive-heading" className="text-center text-2xl font-bold tracking-tight">
        Archive
      </h2>
      <p className="mt-1 text-center text-muted">Earlier and smaller projects, newest first.</p>
      <div className="card mt-6 overflow-hidden">
        <table aria-labelledby="archive-heading" className="w-full text-left text-base">
          <thead>
            <tr className="border-b text-muted [&>th]:py-2.5 [&>th]:pl-4 [&>th]:font-normal sm:[&>th]:pl-6 [&>th:last-child]:pr-4">
              <th scope="col">Year</th>
              <th scope="col">Project</th>
              <th scope="col" className="max-md:hidden">
                Type
              </th>
              <th scope="col" className="max-sm:hidden">
                Stack
              </th>
              <th scope="col">Links</th>
            </tr>
          </thead>
          <tbody>
            {archiveProjects.map(({ slug, title, year, type, stack, links }) => (
              <tr
                key={slug}
                className="border-b align-baseline last:border-b-0 [&>*]:py-2.5 [&>*]:pl-4 sm:[&>*]:pl-6 [&>*:last-child]:pr-4"
              >
                <td className="font-mono text-sm text-muted">{year}</td>
                <th scope="row" className="font-medium">
                  {title}
                  <span className="mt-0.5 block font-mono text-sm font-normal text-muted sm:hidden">
                    {stack.join(", ")}
                  </span>
                </th>
                <td className="whitespace-nowrap text-muted max-md:hidden">{type}</td>
                <td className="font-mono text-sm text-muted max-sm:hidden">{stack.join(", ")}</td>
                <td>
                  <Links project={title} links={links} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Links({ project, links: { live, repo } }: { project: string; links: ProjectLinks }) {
  if (isTodo(live) && isTodo(repo)) return <span className="todo">TODO</span>;

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 max-sm:flex-col">
      {[
        { label: "Live", href: live },
        { label: "Code", href: repo },
      ].map(({ label, href }) => {
        if (!href) return null;
        return (
          <li key={label}>
            {isTodo(href) ? (
              <span className="todo whitespace-nowrap">TODO: {label}</span>
            ) : (
              <a href={href} className="link -my-1 inline-block py-1">
                {label}
                <span className="sr-only"> for {project}</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
