import { Code2, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectColor, ProjectDef, ProjectType } from "@/data/projects";
import type { TranslateFn } from "@/i18n/translate";

// A projektkártya és a projekt-linkek: a /projects oldal, a főoldal kiemelt projektjei
// és a szolgáltatásoldalak „Kapcsolódó projektek” blokkja is ezt rendereli (server component).

// A típuscímke a kategória-címkék színeitől (primary/accent/cyber-purple) eltérő színt kap.
const TYPE_BADGE_CLASSES: Record<ProjectType, string> = {
  own: "border-yellow-300/40 text-yellow-300",
  company: "border-pink-400/40 text-pink-400",
};

const getColorClasses = (color: ProjectColor) => {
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
const PlaceholderCover = ({ title, color }: { title: string; color: ProjectColor }) => {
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

/** A projekt adatai az adott nyelven, ahogy a kártya megjeleníti. */
export const toProjectView = (def: ProjectDef, t: TranslateFn) => ({
  id: def.id,
  title: t(`projects.items.${def.id}.title`),
  category: t(`projects.items.${def.id}.category`),
  description: t(`projects.items.${def.id}.description`),
  tech: def.tech,
  type: def.type,
  typeLabel: t(`projects.types.${def.type}`),
  // Céges projektnél: „Fejlesztő a csapatban”, saját projektnél: „Tervezés és fejlesztés”.
  role: t(`projects.roles.${def.type}`),
  color: def.color,
  image: def.image?.src,
  githubUrl: def.githubUrl,
  liveUrl: def.liveUrl,
  privatePlatform: def.privatePlatform ?? false,
  smaller: def.smaller ?? false,
  featured: def.featured ?? false,
});

export type ProjectView = ReturnType<typeof toProjectView>;

export const ProjectLinks = ({ project, t }: { project: ProjectView; t: TranslateFn }) => (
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

export const ProjectCard = ({
  project,
  index,
  t,
}: {
  project: ProjectView;
  /** A beúszó animáció késleltetéséhez (rácson belüli sorszám). */
  index: number;
  t: TranslateFn;
}) => {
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
        <ProjectLinks project={project} t={t} />
      </div>

      {/* Bottom glow effect */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${colors.via} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
    </article>
  );
};
