import { BriefcaseBusiness, GraduationCap, type LucideIcon } from "lucide-react";
import { experience, type ExperienceEntry } from "@/data/portfolio";
import { IconTile, Section, SectionHeading, Text } from "./shared";

const groups: { kind: ExperienceEntry["kind"]; title: string; icon: LucideIcon }[] = [
  { kind: "work", title: "Work", icon: BriefcaseBusiness },
  { kind: "education", title: "Education", icon: GraduationCap },
];

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        id="experience"
        badge="Experience"
        icon={BriefcaseBusiness}
        title="Work and"
        fade="education"
      />
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {groups.map(({ kind, title, icon }) => (
          <div key={kind} className="card">
            <div className="flex items-center gap-4 border-b p-5 sm:px-6">
              <IconTile icon={icon} />
              <h3 className="text-lg font-semibold">{title}</h3>
            </div>
            <ol className="divide-y divide-line">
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
    <li className="p-5 sm:p-6">
      <div className="flex justify-between gap-x-4 max-sm:flex-col-reverse sm:items-baseline">
        <p className="font-semibold">{entry.role}</p>
        {entry.period && (
          <p className="font-mono text-sm whitespace-nowrap text-muted">
            <Text>{entry.period}</Text>
          </p>
        )}
      </div>
      <p className="text-muted">{entry.org}</p>
      {entry.points && (
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-muted">
          {entry.points.map((point) => (
            <li key={point} className="text-pretty">
              <Text>{point}</Text>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
