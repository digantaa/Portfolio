import type { StaticImageData } from "next/image";

/**
 * All of the page's content lives in this file.
 *
 * Anything still missing is marked TODO and shows on the page as a visible
 * placeholder, so search this file for TODO before you publish.
 *
 * To add a screenshot: save it in public/work/, import it at the top of this
 * file, then replace `cover: "TODO"` with
 * `cover: { src: theImport, alt: "What the screenshot shows" }`.
 */
export type Todo = "TODO" | `TODO: ${string}`;

export const isTodo = (value: unknown): value is Todo =>
  typeof value === "string" && value.startsWith("TODO");

type Url = `https://${string}`;

export interface ProjectLinks {
  live?: Url | Todo;
  repo?: Url | Todo;
}

interface ProjectBase {
  slug: string; // page anchor now, /work/[slug] later if you want it
  title: string;
  year: number | Todo;
  stack: string[];
  links: ProjectLinks;
}

export interface FeaturedProject extends ProjectBase {
  summary: string; // one sentence: what it is and who it's for
  role: string; // "Solo build", "Frontend, team of 3"
  status: "live" | "in-progress" | "offline" | Todo; // status dot
  cover: { src: StaticImageData; alt: string } | Todo;
  caseStudy: {
    problem: string;
    decisions: { choice: string; why: string }[];
    outcome: string; // what shipped, no invented metrics
  };
}

export interface ArchiveProject extends ProjectBase {
  type: string; // "Web app", "Console app"
}

export interface ExperienceEntry {
  kind: "work" | "education";
  org: string;
  role: string; // job title or degree
  period: string; // "Jul–Aug 2023", "2025"
  stack?: string[];
  points?: string[];
}

type ThreeOrFour<T> = readonly [T, T, T] | readonly [T, T, T, T];

export const profile = {
  name: "Diganta Singh Panwar",
  role: "Full-Stack Developer",
  intro:
    "I build web apps with React, Next.js and Node.js, and games in Unity. I'm a Junior Web Developer at Crobstacle, with a B.Tech in Computer Science (2025).",
  email: "digantapanwar105@gmail.com",
  siteUrl: "https://diganta-portfolio.vercel.app",
  resumeUrl: "/Diganta-singh-panwar-resume.pdf",
  githubUrl: "https://github.com/digantaa",
  linkedinUrl: "https://www.linkedin.com/in/diganta-singh-panwar-0011171a1/",
} as const;

export const featuredProjects: ThreeOrFour<FeaturedProject> = [
  {
    slug: "beyond-words",
    title: "Beyond Words",
    year: "TODO",
    summary:
      "A full-stack web app that uses AI speech recognition to support speech fluency and people who stammer.",
    role: "TODO: Your part in it, such as solo build or frontend in a team of 3",
    status: "TODO",
    stack: ["Next.js", "FastAPI", "Groq Whisper", "Prisma"],
    links: { live: "TODO", repo: "TODO" },
    cover: "TODO",
    caseStudy: {
      problem: "TODO: Who is this for, and what was hard for them before it existed?",
      decisions: [
        {
          choice: "TODO: Why Groq Whisper for the speech recognition?",
          why: "TODO: What it did better than the options you turned down",
        },
        {
          choice: "TODO: Why a separate FastAPI service next to Next.js?",
          why: "TODO: What that split made easier",
        },
      ],
      outcome: "TODO: What works today, and what doesn't yet?",
    },
  },
  {
    slug: "city-of-six-towers",
    title: "City of Six Towers",
    year: "TODO",
    summary: "A 2.5D educational adventure game built in Unity.",
    role: "TODO: Your part in it, such as solo build or gameplay programming",
    status: "TODO",
    stack: ["Unity", "Ludo.ai"],
    links: { live: "TODO", repo: "TODO" },
    cover: "TODO",
    caseStudy: {
      problem: "TODO: What does the game teach, and to whom?",
      decisions: [
        {
          choice: "TODO: Why 2.5D?",
          why: "TODO: What it gave you over plain 2D or full 3D",
        },
        {
          choice: "TODO: What does Ludo.ai do in this project?",
          why: "TODO: Why use it for that",
        },
      ],
      outcome: "TODO: What can someone play today?",
    },
  },
  {
    slug: "collaborative-notes",
    title: "Collaborative Notes",
    year: 2025,
    summary: "A shared notepad where everyone with the link edits the same note live.",
    role: "Solo build",
    status: "TODO",
    stack: ["React", "Socket.IO", "Express", "MongoDB"],
    links: { live: "TODO", repo: "TODO" },
    cover: "TODO",
    caseStudy: {
      problem:
        "When two people edit the same note, each needs to see the other's changes straight away, and a dropped connection shouldn't cost anyone their work.",
      decisions: [
        {
          choice: "One Socket.IO room per note",
          why: "Edits, cursor activity and the count of people present go only to those who have that note open.",
        },
        {
          choice: "Autosave over HTTP as well as the socket",
          why: "Six seconds after the last change, the note is saved with a normal request, so a dropped socket doesn't lose it.",
        },
        {
          choice: "Up to 50 past versions stored with each note",
          why: "Recent versions can be restored from the editor, and the cap stops a busy note growing without limit.",
        },
      ],
      outcome:
        "You can create a note, share its link, edit it together and restore a recent version. Two limits remain. Every keystroke saves a version, so the history doesn't reach back far. Each change also sends the whole text, so people typing at the same moment can overwrite each other.",
    },
  },
];

export const archiveProjects: readonly ArchiveProject[] = [
  {
    slug: "auth-microservice",
    title: "Auth Microservice",
    year: 2025,
    type: "Service",
    stack: ["Express", "MongoDB", "JWT", "React"],
    links: { live: "TODO", repo: "TODO" },
  },
  {
    slug: "team-collaboration-board",
    title: "Team Collaboration Board",
    year: 2025,
    type: "Web app",
    stack: ["React", "Express", "MongoDB"],
    links: { live: "TODO", repo: "TODO" },
  },
  {
    slug: "event-management-system",
    title: "Event Management System",
    year: 2025,
    type: "Web app",
    stack: ["React", "Express", "MongoDB"],
    links: { live: "TODO", repo: "TODO" },
  },
  {
    slug: "portfolio-v1",
    title: "Portfolio, first version",
    year: 2025,
    type: "Website",
    stack: ["Next.js", "Tailwind CSS"],
    links: {
      repo: "https://github.com/digantaa/Portfolio/tree/f22970148b278609b3e7a45b96b6999f69678fe6",
    },
  },
  {
    slug: "job-tracking-system",
    title: "Job Tracking System",
    year: 2025,
    type: "Web app",
    stack: ["React", "dnd-kit", "Express", "MongoDB"],
    links: { live: "TODO", repo: "https://github.com/digantaa/Job-tracking-system" },
  },
  {
    slug: "chatty",
    title: "Chatty",
    year: 2025,
    type: "Web app",
    stack: ["React", "Socket.IO", "Express", "MongoDB"],
    links: { live: "TODO", repo: "TODO" },
  },
  {
    slug: "foodie",
    title: "Foodie",
    year: 2025,
    type: "Website",
    stack: ["React", "Express", "MongoDB"],
    links: {
      live: "https://foodie-frontend-ten.vercel.app/",
      repo: "https://github.com/digantaa/Foodie-frontend",
    },
  },
  {
    slug: "atm-interface",
    title: "ATM Interface",
    year: 2023,
    type: "Console app",
    stack: ["Java"],
    links: {
      repo: "https://github.com/digantaa/CODSOFT/tree/main/Task_3(ATM%20INTERFACE)",
    },
  },
  {
    slug: "word-counter",
    title: "Word Counter",
    year: 2023,
    type: "Console app",
    stack: ["Java"],
    links: { repo: "https://github.com/digantaa/CODSOFT/tree/main/Task_2(Wordcounter)" },
  },
  {
    slug: "number-guessing-game",
    title: "Number Guessing Game",
    year: 2023,
    type: "Console app",
    stack: ["Java"],
    links: { repo: "https://github.com/digantaa/CODSOFT/tree/main/Task_1" },
  },
];

export const experience: readonly ExperienceEntry[] = [
  {
    kind: "work",
    org: "Crobstacle",
    role: "Junior Web Developer",
    period: "TODO: Start month to present",
    stack: ["MERN", "PERN", "Next.js", "React Native", "Unity"],
    points: [
      "TODO: Something you shipped, and what changed because of it",
      "TODO: A second example",
    ],
  },
  {
    kind: "work",
    org: "CodSoft",
    role: "Web Development Intern",
    period: "Jul–Aug 2023",
    points: [
      "Built three small programs: a number-guessing game, a word counter and an ATM interface.",
    ],
  },
  {
    kind: "education",
    org: "Shivalik College of Engineering",
    role: "B.Tech, Computer Science",
    period: "2025",
  },
  {
    kind: "education",
    org: "Government Polytechnic Dehradun",
    role: "Diploma, Information Technology",
    period: "2022",
  },
];
