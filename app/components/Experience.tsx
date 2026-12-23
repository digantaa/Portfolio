import { experience, type ExperienceEntry } from "@/data/portfolio";
import { Section, Stack, Text } from "./shared";

const groups: { kind: ExperienceEntry["kind"]; title: string }[] = [
  { kind: "work", title: "Work" },
  { kind: "education", title: "Education" },
];

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-14">
        {groups.map(({ kind, title }) => (
          <div key={kind}>
            <h3 className="mb-6 border-b pb-3 text-muted">{title}</h3>
            <ol className="space-y-8">
              {experience
                .filter((entry) => entry.kind === kind)
                .map((entry) => (
                  <Entry key={`${entry.org} ${entry.role}`} entry={entry} />
                ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Entry({ entry }: { entry: ExperienceEntry }) {
  return (
    <li className="rail">
      <p className="font-mono text-sm text-muted max-md:mb-1 md:pt-1">
        <Text>{entry.period}</Text>
      </p>
      <div className="max-w-[36rem]">
        <p className="font-medium">{entry.role}</p>
        <p className="text-muted">{entry.org}</p>
        {entry.stack && (
          <p className="mt-2 text-muted">
            <Stack items={entry.stack} />
          </p>
        )}
        {entry.points && (
          <ul className="mt-3 space-y-2">
            {entry.points.map((point) => (
              <li key={point} className="text-pretty">
                <Text>{point}</Text>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
