import type { StaticImageData } from "next/image";
import type { ServiceId } from "@/i18n/routes";
import aiResearchImg from "@/assets/projects/ai-research.webp";
import aiUsageImg from "@/assets/projects/ai-usage.webp";
import programEvenimenteImg from "@/assets/projects/program-evenimente.webp";
import agrohofImg from "@/assets/projects/agrohof.webp";
import quizGeneratorImg from "@/assets/projects/quiz-generator.webp";
import meskaImg from "@/assets/projects/meska.webp";
import movieImg from "@/assets/projects/movie.webp";
import weatherImg from "@/assets/projects/weather.webp";

// A projektek adatai: a /projects oldal, a főoldal kiemelt projektjei és a szolgáltatásoldalak
// „Kapcsolódó projektek” blokkja is ebből dolgozik. A szövegek a locales `projects.items.<id>` alatt vannak.
//
// A Transylvanian Wonders, a Todo app és a Harry Potter quiz ideiglenesen le van véve; a fordítások
// megmaradtak, így visszatenni csak egy bejegyzés ebbe a listába.
// - "smaller: true": nem a fő rácsban, hanem a /projects alján, a "Kisebb projektek" blokkban jelenik meg.
// - "featured: true" (pontosan 3): a főoldal kiemelt projektjei.
// - "services": melyik szolgáltatásoldalon jelenik meg kapcsolódó projektként.

export type ProjectType = "own" | "company";
export type ProjectColor = "primary" | "accent" | "cyber-purple";

export type ProjectDef = {
  id:
    | "agrohof"
    | "meska"
    | "aiResearch"
    | "programEvenimente"
    | "aiHasznalat"
    | "quizGenerator"
    | "weather"
    | "movie";
  type: ProjectType;
  color: ProjectColor;
  image?: StaticImageData;
  githubUrl: string | null;
  liveUrl: string | null;
  /** Nincs nyilvános élő oldal: a gomb helyén halvány felirat jelenik meg. */
  privatePlatform?: boolean;
  smaller?: boolean;
  featured?: boolean;
  services: ServiceId[];
  tech: string[];
};

// Sorrend: mindig előbb a céges ("company"), utána a saját ("own") projektek.
// A SORTED_PROJECT_DEFS ezt rendezéssel is kikényszeríti, így egy új projekt helye csak a típusán múlik.
const PROJECT_DEFS: ProjectDef[] = [
  {
    id: "agrohof",
    featured: true,
    type: "company",
    color: "primary",
    image: agrohofImg,
    githubUrl: null,
    liveUrl: "https://agrohof.hu/",
    services: ["laravel", "webshop", "maintenance"],
    tech: ["Laravel", "PHP", "Livewire", "Alpine.js", "Tailwind CSS"],
  },
  {
    id: "meska",
    featured: true,
    type: "company",
    color: "accent",
    image: meskaImg,
    githubUrl: null,
    liveUrl: "https://www.meska.hu/",
    services: ["webshop", "maintenance"],
    tech: ["PHP", "SQL", "React", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "aiResearch",
    type: "company",
    color: "primary",
    image: aiResearchImg,
    githubUrl: null,
    liveUrl: null,
    privatePlatform: true,
    services: ["webapp"],
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    id: "programEvenimente",
    featured: true,
    type: "own",
    color: "accent",
    image: programEvenimenteImg,
    githubUrl: null,
    liveUrl: "https://programevenimente.ro/",
    services: ["webapp"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "aiHasznalat",
    type: "own",
    color: "primary",
    image: aiUsageImg,
    githubUrl: null,
    liveUrl: "https://blog-system-nodejs-9zg7hxfdv-arnold19970330s-projects.vercel.app/",
    services: ["webapp"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Nodejs", "Mongodb", "Resend", "Railway", "Vercel"],
  },
  {
    id: "quizGenerator",
    type: "own",
    color: "accent",
    image: quizGeneratorImg,
    githubUrl: null,
    liveUrl: "https://www.kvizgenerator.hu/",
    services: ["webapp"],
    tech: ["Node.js", "Express", "TypeScript", "React", "MongoDB", "Anthropic"],
  },
  {
    id: "weather",
    type: "own",
    color: "primary",
    image: weatherImg,
    githubUrl: "https://github.com/Arnold19970330/react-weather-app",
    liveUrl: "https://react-weather-l5wjvkt52-arnold19970330s-projects.vercel.app/",
    smaller: true,
    services: [],
    tech: ["React", "TypeScript", "OpenWeatherMap API", "Tailwind CSS", "Vite"],
  },
  {
    id: "movie",
    type: "own",
    color: "cyber-purple",
    image: movieImg,
    githubUrl: "https://github.com/Arnold19970330/react-movie-app",
    liveUrl: "https://react-movie-app-one-gilt.vercel.app/",
    smaller: true,
    services: [],
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
];

// A céges projektek mindig elöl; típuson belül a PROJECT_DEFS sorrendje marad (stabil rendezés).
const TYPE_ORDER: Record<ProjectType, number> = { company: 0, own: 1 };
export const SORTED_PROJECT_DEFS: readonly ProjectDef[] = [...PROJECT_DEFS].sort(
  (a, b) => TYPE_ORDER[a.type] - TYPE_ORDER[b.type],
);

/** Egy szolgáltatás kapcsolódó projektjei (a "Kisebb projektek" nélkül), céges projektekkel elöl. */
export const projectsForService = (service: ServiceId) =>
  SORTED_PROJECT_DEFS.filter((def) => !def.smaller && def.services.includes(service));
