import { Code2, Layers, Sparkles, Zap } from "lucide-react";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

// Server component: csak a profilkép (betöltési hiba esetén ikonra vált) fut a böngészőben.
// A /about oldalon a szekció címe az oldal h1-e; a megjelenés ugyanaz.
const About = ({ locale, headingLevel: Heading = "h2" }: { locale: Locale; headingLevel?: "h1" | "h2" }) => {
  const t = getT(locale);

  const highlights = [
    {
      icon: Code2,
      titleKey: "about.highlights.cleanCode.title" as const,
      descKey: "about.highlights.cleanCode.desc" as const,
    },
    {
      icon: Layers,
      titleKey: "about.highlights.modernDesign.title" as const,
      descKey: "about.highlights.modernDesign.desc" as const,
    },
    {
      icon: Sparkles,
      titleKey: "about.highlights.innovation.title" as const,
      descKey: "about.highlights.innovation.desc" as const,
    },
    {
      icon: Zap,
      titleKey: "about.highlights.performance.title" as const,
      descKey: "about.highlights.performance.desc" as const,
    },
  ];

  return (
    <section id="about" className="py-12 md:py-14 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12 animate-fade-in">
            <div className="inline-block mb-4">
              <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                {t("about.kicker")}
              </span>
            </div>
            <Heading
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron"
            >
              {t("about.title")}
              <span className="text-accent">{t("about.titleAccent")}</span>
            </Heading>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Text Content */}
            <div className="space-y-6 animate-fade-in order-2 md:order-1">
              <div className="border-l-2 border-primary pl-6">
                <p className="text-lg text-foreground leading-relaxed mb-4">
                  {t("about.p1")}
                  <span className="text-primary font-semibold">{t("about.p1a")}</span>
                  {t("about.p1b")}
                  <span className="text-accent font-semibold">{t("about.p1c")}</span>
                  {t("about.p1d")}
                  <span className="text-cyber-purple font-semibold">{t("about.p1e")}</span>
                  {t("about.p1f")}
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t("about.p2")}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-4 py-2 bg-secondary border border-primary/30 text-primary text-sm font-medium font-orbitron">
                  LARAVEL
                </span>
                <span className="px-4 py-2 bg-secondary border border-accent/30 text-accent text-sm font-medium font-orbitron">
                  PHP
                </span>
                <span className="px-4 py-2 bg-secondary border border-cyber-purple/30 text-cyber-purple text-sm font-medium font-orbitron">
                  LIVEWIRE
                </span>
                <span className="px-4 py-2 bg-secondary border border-neon-orange/30 text-neon-orange text-sm font-medium font-orbitron">
                  REACT
                </span>
                <span className="px-4 py-2 bg-secondary border border-red-400/30 text-red-400 text-sm font-medium font-orbitron">
                  NEXT.JS
                </span>
                <span className="px-4 py-2 bg-secondary border border-green-400/30 text-green-400 text-sm font-medium font-orbitron">
                  TYPESCRIPT
                </span>
                <span className="px-4 py-2 bg-secondary border border-pink-400/30 text-pink-400 text-sm font-medium font-orbitron">
                  TAILWIND
                </span>
                <span className="px-4 py-2 bg-secondary border border-primary/30 text-primary text-sm font-medium font-orbitron">
                  MYSQL
                </span>
              </div>
            </div>

            {/* Visual Element: profile photo */}
            <div className="relative animate-slide-in-right order-1 md:order-2 w-full max-w-xs sm:max-w-sm md:max-w-none mx-auto">
              <div className="aspect-square bg-gradient-to-br from-primary/20 via-cyber-purple/20 to-accent/20 rounded-2xl cyber-border p-3 relative overflow-hidden">
                <div className="relative h-full w-full rounded-xl overflow-hidden border border-primary/40 bg-background/60">
                  <ProfilePhoto alt={t("about.photoAlt")} />
                  <div className="absolute bottom-3 left-3 px-3 py-2 bg-background/85 backdrop-blur-sm border border-primary/30">
                    <p className="text-lg font-bold text-primary font-orbitron leading-none">{t("about.years")}</p>
                    <p className="text-muted-foreground uppercase text-xs tracking-wider mt-1">{t("about.experience")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div 
                key={index}
                className="bg-card border border-primary/20 p-6 hover:border-primary transition-all duration-300 group hover:shadow-[0_0_20px_rgba(0,212,255,0.12)] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="w-10 h-10 text-primary mb-4 group-hover:animate-pulse-glow" />
                <h3 
                  className="text-lg font-semibold mb-2 text-foreground"
                >
                  {t(item.titleKey)}
                </h3>
                <p className="text-sm text-gray-300">
                  {t(item.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
