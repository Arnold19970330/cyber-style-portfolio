import Link from "next/link";
import { ArrowRight, Code2, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import aiResearchImg from "@/assets/projects/ai-research.webp";
import aiUsageImg from "@/assets/projects/ai-usage.webp";
import programEvenimenteImg from "@/assets/projects/program-evenimente.webp";
import agrohofImg from "@/assets/projects/agrohof.webp";
import quizGeneratorImg from "@/assets/projects/quiz-generator.webp";
import meskaImg from "@/assets/projects/meska.webp";
import movieImg from "@/assets/projects/movie.webp";
import weatherImg from "@/assets/projects/weather.webp";

// A Transylvanian Wonders, a Todo app és a Harry Potter quiz ideiglenesen le van véve; a fordítások
// megmaradtak, így visszatenni csak egy bejegyzés ebbe a listába.
// A "smaller: true" projektek nem a fő rácsban, hanem a szekció alján, a "Kisebb projektek" blokkban jelennek meg.
// A "featured: true" projektek (pontosan 3) a főoldal kiemelt projektjei; a /projects oldalon minden projekt látszik.
type ProjectType = "own" | "company";

// Sorrend: mindig előbb a céges ("company"), utána a saját ("own") projektek.
// A komponens ezt rendezéssel is kikényszeríti, így egy új projekt helye csak a típusán múlik.
const PROJECT_DEFS = [
  {
    id: "agrohof" as const,
    featured: true,
    type: "company" as ProjectType,
    color: "primary",
    image: agrohofImg,
    githubUrl: null,
    liveUrl: "https://agrohof.hu/",
    tech: ["Laravel", "PHP", "Livewire", "Alpine.js", "Tailwind CSS"],
  },
  {
    id: "meska" as const,
    featured: true,
    type: "company" as ProjectType,
    color: "accent",
    image: meskaImg,
    githubUrl: null,
    liveUrl: "https://www.meska.hu/",
    tech: ["PHP", "SQL", "React", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "aiResearch" as const,
    type: "company" as ProjectType,
    color: "primary",
    image: aiResearchImg,
    githubUrl: null,
    liveUrl: null,
    // Nincs nyilvános élő oldal: a gomb helyén halvány felirat jelenik meg.
    privatePlatform: true,
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    id: "programEvenimente" as const,
    featured: true,
    type: "own" as ProjectType,
    color: "accent",
    image: programEvenimenteImg,
    githubUrl: null,
    liveUrl: "https://programevenimente.ro/",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "aiHasznalat" as const,
    type: "own" as ProjectType,
    color: "primary",
    image: aiUsageImg,
    githubUrl: null,
    liveUrl: "https://blog-system-nodejs-9zg7hxfdv-arnold19970330s-projects.vercel.app/",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Nodejs", "Mongodb", "Resend", "Railway", "Vercel"],
  },
  {
    id: "quizGenerator" as const,
    type: "own" as ProjectType,
    color: "accent",
    image: quizGeneratorImg,
    githubUrl: null,
    liveUrl: "https://www.kvizgenerator.hu/",
    tech: ["Node.js", "Express", "TypeScript", "React", "MongoDB", "Anthropic"],
  },
  {
    id: "weather" as const,
    type: "own" as ProjectType,
    color: "primary",
    image: weatherImg,
    githubUrl: "https://github.com/Arnold19970330/react-weather-app",
    liveUrl: "https://react-weather-l5wjvkt52-arnold19970330s-projects.vercel.app/",
    smaller: true,
    tech: ["React", "TypeScript", "OpenWeatherMap API", "Tailwind CSS", "Vite"],
  },
  {
    id: "movie" as const,
    type: "own" as ProjectType,
    color: "cyber-purple",
    image: movieImg,
    githubUrl: "https://github.com/Arnold19970330/react-movie-app",
    liveUrl: "https://react-movie-app-one-gilt.vercel.app/",
    smaller: true,
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
];

// A típuscímke a kategória-címkék színeitől (primary/accent/cyber-purple) eltérő színt kap.
const TYPE_BADGE_CLASSES: Record<ProjectType, string> = {
  own: "border-yellow-300/40 text-yellow-300",
  company: "border-pink-400/40 text-pink-400",
};

// A céges projektek mindig elöl; típuson belül a PROJECT_DEFS sorrendje marad (stabil rendezés).
const TYPE_ORDER: Record<ProjectType, number> = { company: 0, own: 1 };
const SORTED_PROJECT_DEFS = [...PROJECT_DEFS].sort((a, b) => TYPE_ORDER[a.type] - TYPE_ORDER[b.type]);

const getColorClasses = (color: string) => {
  switch (color) {
    case "accent":
      return {
        bg: "bg-accent",
        border: "border-accent/30",
        text: "text-accent",
        via: "via-accent",
        from: "from-accent/25",
      };
    case "cyber-purple":
      return {
        bg: "bg-cyber-purple",
        border: "border-cyber-purple/30",
        text: "text-cyber-purple",
        via: "via-cyber-purple",
        from: "from-cyber-purple/25",
      };
    default:
      return {
        bg: "bg-primary",
        border: "border-primary/30",
        text: "text-primary",
        via: "via-primary",
        from: "from-primary/25",
      };
  }
};

/** Placeholder cover for projects that don't have a screenshot yet. */
const PlaceholderCover = ({ title, color }: { title: string; color: string }) => {
  const colors = getColorClasses(color);

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${colors.from} via-secondary to-background flex flex-col items-center justify-center gap-4 overflow-hidden`}
    >
      <div className="absolute inset-0 cyber-grid opacity-40" />
      <div className="absolute inset-0 scanlines" />
      <div
        className={`relative w-16 h-16 border-2 ${colors.border} rounded-full flex items-center justify-center bg-background/60`}
      >
        <Code2 className={`w-8 h-8 ${colors.text}`} />
      </div>
      <span className={`relative px-4 text-center text-lg font-bold tracking-wider font-orbitron ${colors.text}`}>
        {title}
      </span>
    </div>
  );
};

type ProjectsProps = {
  locale: Locale;
  /** "featured": a főoldal 3 kiemelt projektje + „Összes projekt” link; "all": a /projects oldal teljes listája. */
  variant: "featured" | "all";
  /** A /projects oldalon a szekció címe az oldal h1-e; a megjelenés ugyanaz. */
  headingLevel?: "h1" | "h2";
};

// Server component: nincs benne interaktivitás, a böngészőbe csak a kész HTML kerül.
const Projects = ({ locale, variant, headingLevel: Heading = "h2" }: ProjectsProps) => {
  const t = getT(locale);
  const isFeatured = variant === "featured";

  const projects = SORTED_PROJECT_DEFS.map((def) => ({
    id: def.id,
    title: t(`projects.items.${def.id}.title`),
    category: t(`projects.items.${def.id}.category`),
    description: t(`projects.items.${def.id}.description`),
    tech: def.tech,
    type: def.type,
    typeLabel: t(`projects.types.${def.type}`),
    role: t(`projects.roles.${def.type}`),
    color: def.color,
    image: def.image?.src,
    githubUrl: def.githubUrl,
    liveUrl: def.liveUrl,
    privatePlatform: def.privatePlatform ?? false,
    smaller: def.smaller ?? false,
    featured: def.featured ?? false,
  }));

  const mainProjects = isFeatured
    ? projects.filter((project) => project.featured)
    : projects.filter((project) => !project.smaller);
  const smallerProjects = isFeatured ? [] : projects.filter((project) => project.smaller);

  const renderLinks = (project: (typeof projects)[number]) => (
    <div className="flex flex-wrap items-center gap-3 mt-auto">
      {project.liveUrl ? (
        <Button
          asChild
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
        >
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            {t("projects.live")}
          </a>
        </Button>
      ) : (
        project.privatePlatform && (
          <span className="text-sm text-muted-foreground/70 italic">{t("projects.privatePlatform")}</span>
        )
      )}
      {project.githubUrl && (
        <Button
          asChild
          size="sm"
          variant="outline"
          className="border-primary/40 text-foreground hover:border-primary hover:text-primary"
        >
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="w-4 h-4" aria-hidden="true" />
            {t("projects.code")}
          </a>
        </Button>
      )}
    </div>
  );

  return (
    <section id={isFeatured ? "featured-projects" : "projects"} className="py-12 md:py-14 relative overflow-hidden bg-background/50">
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12 animate-fade-in">
            <div className="inline-block mb-4">
              <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                {t("projects.kicker")}
              </span>
            </div>
            <Heading
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron"
            >
              {t("projects.title")}
              <span className="text-accent">{t("projects.titleAccent")}</span>
            </Heading>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              {t("projects.subtitle")}
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainProjects.map((project, index) => {
              const colors = getColorClasses(project.color);
              const coverUrl = project.liveUrl ?? project.githubUrl;
              const cover = project.image ? (
                <img
                  src={project.image}
                  alt={t("projects.screenshotAlt", { title: project.title })}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <PlaceholderCover title={project.title} color={project.color} />
              );

              return (
                <article
                  key={project.id}
                  className="group relative flex flex-col bg-card border border-primary/20 overflow-hidden hover:border-primary transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Cover image */}
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-primary/20">
                    {coverUrl ? (
                      <a
                        href={coverUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={-1}
                        aria-hidden="true"
                        className="block w-full h-full"
                      >
                        {cover}
                      </a>
                    ) : (
                      cover
                    )}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      <span
                        className={`text-xs px-3 py-1 border ${colors.border} ${colors.text} bg-background/85 backdrop-blur-sm uppercase tracking-wider font-orbitron`}
                      >
                        {project.category}
                      </span>
                      <span
                        className={`text-xs px-3 py-1 border ${TYPE_BADGE_CLASSES[project.type]} bg-background/85 backdrop-blur-sm uppercase tracking-wider font-orbitron`}
                      >
                        {project.typeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Top accent line */}
                  <div className={`h-1 ${colors.bg} w-0 group-hover:w-full transition-all duration-500`} />

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="text-xl font-semibold mb-1 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground/70 mb-3">{project.role}</p>

                    <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="text-xs px-2 py-1 bg-secondary text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    {renderLinks(project)}
                  </div>

                  {/* Bottom glow effect */}
                  <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${colors.via} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </article>
              );
            })}
          </div>

          {/* Főoldal: link a teljes listára (a Hero „PROJEKTEK” gombjának stílusával) */}
          {isFeatured && (
            <div className="mt-12 flex justify-center animate-fade-in">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 py-6 text-lg cyber-border font-orbitron"
              >
                <Link href={`/${locale}/projects`}>
                  {t("projects.all")}
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          )}

          {/* Smaller projects */}
          {smallerProjects.length > 0 && (
            <div className="mt-12 animate-fade-in">
              <h3 className="text-xl font-semibold text-foreground mb-4">{t("projects.smallerTitle")}</h3>
              <ul className="grid md:grid-cols-2 gap-4">
                {smallerProjects.map((project) => (
                  <li
                    key={project.id}
                    className="flex flex-col gap-4 bg-card border border-primary/20 p-5 hover:border-primary transition-colors duration-300"
                  >
                    <div>
                      <h4 className="font-semibold text-foreground">{project.title}</h4>
                      <p className="text-sm text-gray-300 mt-1">{project.description}</p>
                    </div>
                    {renderLinks(project)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
