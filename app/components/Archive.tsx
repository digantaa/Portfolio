import { archiveProjects } from "@/data/portfolio";
import { ProjectLinks, Section, Stack } from "./shared";

export function Archive() {
  return (
    <Section id="archive" title="Archive">
      <table className="w-full text-left text-base">
        <caption className="sr-only">Earlier and smaller projects, newest first</caption>
        <thead>
          <tr className="border-b text-muted [&>th]:pb-3 [&>th]:font-normal">
            <th scope="col" className="w-14 sm:w-16">
              Year
            </th>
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
          {archiveProjects.map((project) => (
            <tr
              key={project.slug}
              className="border-b align-baseline [&>*]:py-2.5 [&>*:not(:last-child)]:pr-4"
            >
              <td className="font-mono text-sm text-muted">{project.year}</td>
              <th scope="row" className="font-medium">
                {project.title}
                <span className="mt-0.5 block font-normal text-muted sm:hidden">
                  <Stack items={project.stack} />
                </span>
              </th>
              <td className="whitespace-nowrap text-muted max-md:hidden">{project.type}</td>
              <td className="text-muted max-sm:hidden">
                <Stack items={project.stack} />
              </td>
              <td>
                <ProjectLinks project={project.title} links={project.links} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
