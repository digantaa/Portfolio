import type { StaticImageData } from "next/image";
import alyaLogo from "@/public/logos/alya.webp";
import ashwamedhaLogo from "@/public/logos/ashwamedha.webp";
import beyondWordsLogo from "@/public/logos/beyond-words.webp";
import crobstacleLogo from "@/public/logos/crobstacle.webp";
import dreamsRealtyLogo from "@/public/logos/dreams-realty.webp";
import arnhemLogo from "@/public/logos/made-in-arnhem-land.webp";
import richInternationalLogo from "@/public/logos/rich-learning-international.webp";
import richLearningLogo from "@/public/logos/rich-learning.webp";
import richMelheimLogo from "@/public/logos/rich-melheim.webp";
import outdoors from "@/public/photos/diganta-outdoors.webp";
import tea from "@/public/photos/diganta-tea.webp";
import alyaCover from "@/public/projects/alya.webp";
import ashwamedhaCover from "@/public/projects/ashwamedha.webp";
import beyondWordsCover from "@/public/projects/beyond-words.webp";
import cityCover from "@/public/projects/city-of-six-towers.webp";
import crobstacleCover from "@/public/projects/crobstacle.webp";
import dreamsRealtyCover from "@/public/projects/dreams-realty.webp";
import arnhemCover from "@/public/projects/made-in-arnhem-land.webp";
import richLearningCover from "@/public/projects/rich-learning.webp";

/**
 * All of the site's content lives in this file. It follows the résumé in
 * public/, so update both together.
 *
 * Anything still missing is marked TODO and shows on the site as a visible
 * placeholder, so search this file for TODO before you publish.
 *
 * To add a project: add an entry to `projects`. Its card, its page at
 * /projects/[slug] and the filter tabs are built from it. Save its screenshot in
 * public/projects/ and its logo in public/logos/, and import both above.
 * Covers are cropped to 16:10, keeping the top.
 */
export type Todo = "TODO" | `TODO: ${string}`;

export const isTodo = (value: unknown): value is Todo =>
  typeof value === "string" && value.startsWith("TODO");

type Url = `https://${string}`;

/** Filter tabs on the projects page. A tab shows once a project uses it. */
export const categories = {
  professional: "Professional",
  personal: "Personal",
} as const;

export type Category = keyof typeof categories;

export interface ProjectLinks {
  live?: Url | Todo;
  repo?: Url | Todo;
}

export interface Logo {
  src: StaticImageData;
  on: "light" | "dark"; // the background the logo was drawn for
}

export interface Project {
  slug: string; // the project's page is /projects/[slug]
  title: string;
  category: Category;
  featured?: boolean; // also shown on the home page
  summary: string; // one sentence: what it is and who it's for
  role: string;
  company?: string;
  year?: number;
  stack: string[];
  sites: { label: string; href: Url | Todo }[];
  note?: string; // anything a visitor should know before opening the site
  logos: Logo[];
  // focus: the side to keep when the home page crops it to a tall card. The middle, unless set.
  cover: { src: StaticImageData; alt: string; focus?: "left" } | Todo;
  contributions?: string[]; // what you did, from the résumé
  caseStudy?: {
    problem: string;
    decisions: { choice: string; why: string }[];
    outcome: string; // what shipped, no invented metrics
  };
}

export interface ArchiveProject {
  slug: string;
  title: string;
  year: number | Todo;
  type: string; // "Web app", "Console app"
  stack: string[];
  links: ProjectLinks;
}

export interface ExperienceEntry {
  kind: "work" | "education";
  org: string;
  role: string; // job title or degree
  period?: string; // "Feb–Jul 2026", "2021–2025"
  points?: string[];
}

export const profile = {
  name: "Diganta Singh Panwar",
  role: "Full-Stack Developer",
  intro:
    "I build and maintain production web apps with Next.js, Node.js and PostgreSQL, from online shops to lighting design software.",
  // Shown by search engines and link previews.
  description:
    "Full-stack developer at Crobstacle Ventures, based in Dehradun, India. I build and maintain production web apps with Next.js, Node.js, Fastify and PostgreSQL.",
  email: "digantapanwar105@gmail.com",
  location: "Dehradun, India",
  availability: "TODO: Availability, such as open to full-time roles",
  siteUrl: "https://diganta-portfolio.vercel.app",
  resumeUrl: "/Diganta-singh-panwar-resume.pdf",
  githubUrl: "https://github.com/digantaa",
  linkedinUrl: "https://www.linkedin.com/in/diganta-panwar-0011171a1",
  // Web3Forms keys are public by design: this one only says whose inbox gets the message.
  web3formsKey: "5d83d972-12d3-4520-b21b-3f47f5c8ad9d",
  banner: {
    src: outdoors,
    alt: "Diganta in glasses and a grey and black jacket, looking out over hills past a tree in red blossom",
  },
  portrait: { src: tea, alt: "Diganta smiling and holding up a patterned cup" },
} as const;

export const about = {
  bio: [
    "I’m a full-stack developer at Crobstacle Ventures, based in Dehradun. I started there as an intern in February 2026 and moved into my current role that August.",
    "I work on both sides of production web apps: Next.js in front, Node.js, Express and Fastify behind, with PostgreSQL and Redis for the data. So far that has meant an online shop for makers in Arnhem Land, a property site in Bangalore, lighting design software and websites for educators.",
    "In my own time I build Beyond Words, a place for adults who stammer or lisp to practise speaking.",
  ],
  focus: [
    {
      icon: "web",
      title: "Frontend and backend",
      detail:
        "Features from the interface through to the API and the database, and the production issues that follow.",
    },
    {
      icon: "cms",
      title: "CMS and migrations",
      detail: "Payload CMS and Strapi, including moving Crobstacle’s own website off WordPress.",
    },
    {
      icon: "launch",
      title: "Payments, SEO and launch",
      detail:
        "Stripe payments, chatbots and search improvements, deployed on DigitalOcean, Railway and Vercel.",
    },
  ],
  stack: [
    {
      domain: "Frontend",
      items: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "React Native",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
      ],
    },
    {
      domain: "Backend & Data",
      items: [
        "Node.js",
        "Express",
        "Fastify",
        "REST APIs",
        "JWT",
        "PostgreSQL",
        "MongoDB",
        "Redis",
      ],
    },
    { domain: "CMS & Payments", items: ["Payload CMS", "Strapi", "Stripe", "SEO"] },
    {
      domain: "Cloud & Tools",
      items: [
        "DigitalOcean",
        "Railway",
        "Vercel",
        "Royal Clouds",
        "Cloudflare",
        "Git",
        "GitHub",
        "Postman",
        "Unity",
      ],
    },
  ],
} as const;

const crobstacle = "Crobstacle Ventures";

export const projects: readonly Project[] = [
  {
    slug: "made-in-arnhem-land",
    title: "Made in Arnhem Land",
    category: "professional",
    featured: true,
    summary:
      "An international online shop for products from Indigenous communities in Arnhem Land, Australia.",
    role: "Full-stack development",
    company: crobstacle,
    stack: ["Next.js", "Fastify", "PostgreSQL", "Stripe"],
    sites: [{ label: "Visit the site", href: "https://madeinarnhemland.com.au/" }],
    note: "The site currently asks visitors for a password.",
    logos: [{ src: arnhemLogo, on: "light" }],
    cover: {
      src: arnhemCover,
      alt: "The Made in Arnhem Land entry page, beside a red rock coast",
      focus: "left",
    },
    contributions: [
      "Worked across the frontend, the backend and the admin dashboard.",
      "Built application features and worked on the Stripe payment integration.",
      "Contributed to search engine improvements.",
    ],
  },
  {
    slug: "alya",
    title: "ALYA",
    category: "professional",
    featured: true,
    summary:
      "A lighting design platform that automates work usually done in AutoCAD, DIALux, Relux and SketchUp.",
    role: "Full-stack development",
    company: crobstacle,
    stack: ["Next.js", "Fastify", "Express", "PostgreSQL", "Redis"],
    sites: [{ label: "Visit the site", href: "https://www.thelightco.ai/" }],
    logos: [{ src: alyaLogo, on: "dark" }],
    cover: { src: alyaCover, alt: "The ALYA home page, in black and gold" },
    contributions: [
      "Working across the frontend and the backend.",
      "Integrating APIs and building database functionality.",
    ],
  },
  {
    slug: "dreams-realty",
    title: "Dreams Realty",
    category: "professional",
    summary: "A property website for buying and renting homes in Bangalore.",
    role: "Maintenance and features",
    company: crobstacle,
    stack: ["Next.js", "Strapi"],
    sites: [{ label: "Visit the site", href: "https://www.dreamsrealty.co.in/" }],
    logos: [{ src: dreamsRealtyLogo, on: "light" }],
    cover: { src: dreamsRealtyCover, alt: "The Dreams Realty home page, with a property search" },
    contributions: [
      "Maintained the Next.js frontend and the Strapi backend, including a local CMS setup.",
      "Integrated a chatbot widget.",
      "Resolved issues and made ongoing improvements to the site.",
    ],
  },
  {
    slug: "crobstacle-website",
    title: "Crobstacle",
    category: "professional",
    summary: "The company’s official website, moved from WordPress to a custom-built platform.",
    role: "Migration and frontend",
    company: crobstacle,
    stack: ["Next.js", "Payload CMS"],
    sites: [{ label: "Visit the site", href: "https://crobstacle.com" }],
    logos: [{ src: crobstacleLogo, on: "light" }],
    cover: { src: crobstacleCover, alt: "The Crobstacle home page, with a view of Earth at night" },
    contributions: [
      "Contributed to the migration from WordPress.",
      "Worked on the frontend in Next.js.",
      "Worked on content management with Payload CMS.",
    ],
  },
  {
    slug: "ashwamedha-designs",
    title: "Ashwamedha Designs",
    category: "professional",
    summary: "A redesigned website for an architectural lighting design company.",
    role: "Frontend and SEO",
    company: crobstacle,
    stack: ["Next.js", "SEO"],
    sites: [{ label: "Visit the site", href: "https://ashwamedhadesigns.com/" }],
    logos: [{ src: ashwamedhaLogo, on: "light" }],
    cover: { src: ashwamedhaCover, alt: "The Ashwamedha home page, showing a villa at dusk" },
    contributions: [
      "Contributed to revamping the existing site around the company’s lighting design services.",
      "Worked on frontend improvements and responsive layouts.",
      "Worked on search engine optimisation.",
    ],
  },
  {
    slug: "rich-learning",
    title: "Rich Learning websites",
    category: "professional",
    summary:
      "Three educational and organisational websites: Rich Learning, Rich Learning International and Rich Melheim.",
    role: "Frontend development",
    company: crobstacle,
    stack: ["Frontend", "UI"],
    sites: [
      { label: "Rich Learning", href: "https://richlearning.com/" },
      { label: "Rich Learning International", href: "https://richlearninginternational.org/" },
      { label: "Rich Melheim", href: "https://richmelheim.com/home/" },
    ],
    logos: [
      { src: richLearningLogo, on: "light" },
      { src: richInternationalLogo, on: "dark" },
      { src: richMelheimLogo, on: "dark" },
    ],
    cover: {
      src: richLearningCover,
      alt: "The Rich Learning home page, with a blue alien character",
    },
    contributions: [
      "Contributed to UI development and frontend improvements across all three sites.",
    ],
  },
  {
    slug: "city-of-six-towers",
    title: "City of Six Towers",
    category: "professional",
    summary: "A Unity learning game set in Rich Learning’s fantasy world.",
    role: "Game asset research",
    company: crobstacle,
    stack: ["Unity"],
    sites: [{ label: "See the game’s page", href: "https://richlearning.com/city-of-six-towers" }],
    logos: [{ src: richLearningLogo, on: "light" }],
    cover: { src: cityCover, alt: "The City of Six Towers page, showing six glowing towers" },
    contributions: [
      "Researched, sourced and organised assets for use in the Unity game environment.",
    ],
  },
  {
    slug: "beyond-words",
    title: "Beyond Words",
    category: "personal",
    featured: true,
    summary:
      "A speech practice platform for adults who stammer or lisp, to help with fluency and pronunciation.",
    role: "Personal project",
    stack: ["Next.js", "FastAPI", "Groq Whisper", "Prisma"],
    sites: [{ label: "Visit the site", href: "https://beyond-words-self.vercel.app/" }],
    logos: [{ src: beyondWordsLogo, on: "light" }],
    cover: {
      src: beyondWordsCover,
      alt: "The Beyond Words home page, with a word of the day card",
      focus: "left",
    },
    contributions: [
      "Developed the platform as a personal project.",
      "Designed structured exercises and learning activities for regular practice and more confident speaking.",
    ],
  },
  {
    slug: "collaborative-notes",
    title: "Collaborative Notes",
    category: "personal",
    year: 2025,
    summary: "A shared notepad where everyone with the link edits the same note live.",
    role: "Solo build",
    stack: ["React", "Socket.IO", "Express", "MongoDB"],
    sites: [
      { label: "Live site", href: "TODO" },
      { label: "Code", href: "TODO" },
    ],
    logos: [],
    cover: "TODO",
    caseStudy: {
      problem:
        "When two people edit the same note, each needs to see the other’s changes straight away, and a dropped connection shouldn’t cost anyone their work.",
      decisions: [
        {
          choice: "One Socket.IO room per note",
          why: "Edits, cursor activity and the count of people present go only to those who have that note open.",
        },
        {
          choice: "Autosave over HTTP as well as the socket",
          why: "Six seconds after the last change, the note is saved with a normal request, so a dropped socket doesn’t lose it.",
        },
        {
          choice: "Up to 50 past versions stored with each note",
          why: "Recent versions can be restored from the editor, and the cap stops a busy note growing without limit.",
        },
      ],
      outcome:
        "You can create a note, share its link, edit it together and restore a recent version. Two limits remain. Every keystroke saves a version, so the history doesn’t reach back far. Each change also sends the whole text, so people typing at the same moment can overwrite each other.",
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
    org: "Crobstacle Ventures",
    role: "Full-Stack Developer",
    period: "Aug 2026–Present",
    points: [
      "Develop and maintain production web apps with Next.js, Node.js, Express, Fastify, PostgreSQL and Redis.",
      "Build features, integrate APIs, manage databases and resolve production issues.",
      "Contribute to client projects in international e-commerce, real estate and lighting design software.",
      "Handle website migrations, SEO, chatbot integrations and content in Payload CMS and Strapi.",
      "Deploy and host on DigitalOcean, Railway and Vercel.",
    ],
  },
  {
    kind: "work",
    org: "Crobstacle Ventures",
    role: "Full-Stack Developer Intern",
    period: "Feb–Jul 2026",
    points: [
      "Developed and maintained web apps with Next.js, React Native, Node.js, Payload CMS and MongoDB.",
      "Built responsive interfaces, integrated backend APIs and fixed application issues.",
      "Worked on client projects, including e-commerce platforms and educational websites.",
      "Researched and collected assets for the Unity game City of Six Towers.",
    ],
  },
  {
    kind: "education",
    org: "Shivalik College of Engineering",
    role: "B.Tech, Computer Science and Engineering",
    period: "2021–2025",
  },
  {
    kind: "education",
    org: "Government Polytechnic Dehradun",
    role: "Diploma, Information Technology",
  },
];
