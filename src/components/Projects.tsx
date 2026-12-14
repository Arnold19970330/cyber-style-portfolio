import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard, ProjectLinks, toProjectView } from "@/components/ProjectCard";
import { SORTED_PROJECT_DEFS } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

// A projektek adatai a src/data/projects.ts-ben, a kártya a ProjectCard.tsx-ben van.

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

  const projects = SORTED_PROJECT_DEFS.map((def) => toProjectView(def, t));

  const mainProjects = isFeatured
    ? projects.filter((project) => project.featured)
    : projects.filter((project) => !project.smaller);
  const smallerProjects = isFeatured ? [] : projects.filter((project) => project.smaller);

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
            {mainProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} t={t} />
            ))}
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
                    <ProjectLinks project={project} t={t} />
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
