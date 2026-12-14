import ContactCta from "@/components/ContactCta";
import { ServiceCard } from "@/components/ServiceCard";
import { getServicesContent } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { SERVICE_IDS, servicePath } from "@/i18n/routes";

// A szolgáltatások áttekintő oldala: H1, rövid bevezető, a 4 szolgáltatás kártyája, CTA. Server component.
export function ServicesOverview({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const { overview, services } = getServicesContent(locale);
  const [leadParagraph, ...otherParagraphs] = overview.intro;

  return (
    <div className="pt-16 md:pt-20">
      <section className="py-12 md:py-14 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 md:mb-12 animate-fade-in">
              <div className="inline-block mb-4">
                <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                  {t("services.kicker")}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron uppercase">
                {overview.h1}
              </h1>
            </div>

            <div className="max-w-4xl mx-auto border-l-2 border-primary pl-6 space-y-4 mb-12 animate-fade-in">
              <p className="text-lg text-foreground leading-relaxed">{leadParagraph}</p>
              {otherParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-lg text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="grid sm:grid-cols-2 gap-6">
              {SERVICE_IDS.map((id, index) => (
                <li key={id}>
                  <ServiceCard
                    id={id}
                    href={servicePath(locale, id)}
                    title={services[id].h1}
                    summary={services[id].summary}
                    detailsLabel={t("services.details")}
                    index={index}
                    headingLevel="h2"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactCta locale={locale} />
    </div>
  );
}
