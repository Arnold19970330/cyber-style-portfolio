import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { getServicesContent } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { SERVICE_IDS, servicePath, servicesPath } from "@/i18n/routes";

// A főoldal rövid szolgáltatás-blokkja: a 4 szolgáltatás kártyája linkkel az aloldalakra,
// és egy gomb az áttekintő oldalra. Server component.
const ServicesTeaser = ({ locale }: { locale: Locale }) => {
  const t = getT(locale);
  const { services } = getServicesContent(locale);

  return (
    <section id="services" className="py-12 md:py-14 relative overflow-hidden bg-background/50">
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12 animate-fade-in">
            <div className="inline-block mb-4">
              <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                {t("services.kicker")}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron">
              {t("services.teaserTitle")}
              <span className="text-accent">{t("services.teaserTitleAccent")}</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t("services.teaserSubtitle")}</p>
          </div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_IDS.map((id, index) => (
              <li key={id}>
                <ServiceCard
                  id={id}
                  href={servicePath(locale, id)}
                  title={services[id].h1}
                  summary={services[id].summary}
                  detailsLabel={t("services.details")}
                  index={index}
                />
              </li>
            ))}
          </ul>

          <div className="mt-12 flex justify-center animate-fade-in">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-primary/40 text-foreground hover:border-primary hover:text-primary bg-transparent font-semibold px-8 py-6 text-lg font-orbitron"
            >
              <Link href={servicesPath(locale)}>
                {t("services.all")}
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesTeaser;
