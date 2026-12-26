import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { isTodo, type Project } from "@/data/portfolio";
import { Text } from "./shared";

/**
 * A project as a full-size screenshot with its title on top. On hover the screenshot shrinks
 * into a frame and the summary appears below it. `opened:` (see globals.css) styles that state.
 *
 * Touch screens can't hover, so there it is always open, and `touch:` lets it grow with its text.
 * A parent can set --card and --photo, the shapes of the card and of its touch screenshot.
 */
export function HoverCard({ project }: { project: Project }) {
  const { slug, title, summary, stack, cover } = project;

  return (
    <Link
      href={`/projects/${slug}`}
      aria-labelledby={`${slug}-title`}
      className="hover-card @container-[size] touch:@container-normal relative flex aspect-(--card,3/4) min-h-[25rem] w-full touch:aspect-auto touch:h-full touch:min-h-0 flex-col overflow-hidden rounded-[1.375rem] border bg-surface"
    >
      <div className="card-move relative min-h-0 grow overflow-hidden rounded-[1.375rem] bg-tile transition-[margin,border-radius] opened:mx-2 opened:mt-2 opened:rounded-[0.875rem] touch:aspect-(--photo,4/3)">
        {isTodo(cover) ? (
          <span className="todo absolute top-6 left-5">TODO: Screenshot</span>
        ) : (
          <Image
            src={cover.src}
            alt=""
            // The crop is taller than the screenshot, so it is drawn wider than the card.
            sizes="(hover: none) and (min-width: 64rem) 25rem, (hover: none) and (min-width: 40rem) 60vw, (hover: none) 110vw, (min-width: 64rem) 41rem, (min-width: 40rem) 100vw, 213vw"
            className={`card-move absolute top-0 left-1/2 h-[100cqh] w-[100cqw] max-w-none touch:size-full -translate-x-1/2 object-cover transition-[scale] opened:scale-[1.06] touch:scale-100 ${
              cover.focus === "left" ? "object-left" : ""
            }`}
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-[60cqh] touch:hidden bg-linear-to-t from-photo-shade/85 via-photo-shade/45 to-transparent transition-opacity duration-350 ease-out opened:opacity-0" />
      </div>

      <span
        aria-hidden="true"
        className="absolute top-5 right-5 size-10 overflow-hidden rounded-full border border-on-photo/25 bg-photo-shade/50 text-on-photo transition-[background-color,border-color] duration-300 ease-out opened:border-ink opened:bg-ink opened:text-paper"
      >
        <ArrowUpRight className="card-move absolute inset-0 m-auto size-4 transition-[translate] opened:translate-x-6 opened:-translate-y-6" />
        <ArrowUpRight className="card-move absolute inset-0 m-auto size-4 -translate-x-6 translate-y-6 transition-[translate] opened:translate-0" />
      </span>

      {/* No height until opened, so the text overflows upwards, onto the screenshot. */}
      <div className="card-move relative grid shrink-0 grid-rows-[0fr] transition-[grid-template-rows] opened:grid-rows-[1fr]">
        <div className="min-h-0 self-end">
          {/* Padding on the grid item itself would keep the row from closing. */}
          <div className="p-5">
            <h3
              id={`${slug}-title`}
              className="card-move text-2xl leading-[1.15] font-medium tracking-tight text-balance text-on-photo transition-[color] opened:text-ink"
            >
              <span className="sr-only">{title}</span>
              <RollText>{title}</RollText>
            </h3>
            <div className="card-move grid grid-rows-[0fr] transition-[grid-template-rows] opened:grid-rows-[1fr]">
              <div className="min-h-0 overflow-hidden opacity-0 transition-opacity duration-200 ease-out opened:opacity-100 opened:delay-120 opened:duration-450">
                <p className="pt-2.5 text-sm text-pretty text-muted">
                  <Text>{summary}</Text>
                </p>
                <p className="pt-3 font-mono text-xs text-muted">{stack.slice(0, 3).join(" · ")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** Each letter rolls up in turn and an identical one (its shadow) takes its place. */
function RollText({ children }: { children: string }) {
  let index = 0;

  return (
    <span aria-hidden="true">
      {children.split(" ").map((word, position) => (
        <span key={position}>
          {position > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word, (letter, at) => (
              <span key={at} className="roll-window">
                <span className="roll-letter" style={{ "--i": index++ } as CSSProperties}>
                  {letter}
                </span>
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
