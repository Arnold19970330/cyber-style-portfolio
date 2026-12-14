import Link from "next/link";
import { CircleCheck } from "lucide-react";
import ContactCta from "@/components/ContactCta";
import HowIWork from "@/components/HowIWork";
import { ProjectCard, toProjectView } from "@/components/ProjectCard";
import { TechTags } from "@/components/TechTags";
import { SERVICE_TECH, getServicesContent } from "@/content/services";
import { projectsForService } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";
import { servicesPath, type ServiceId } from "@/i18n/routes";

// Egy szolgáltatásoldal közös felépítése (a tartalom a content/services/<nyelv>.ts-ből jön):
// H1 + bevezető → Mit vállalok → Technológiák → Kapcsolódó projektek → Hogyan dolgozom → GYIK → CTA.
// Server component; a felső térköz a fix menüsáv magassága, mint a többi aloldalon.

const SUBHEADING = "text-2xl font-bold text-foreground mb-6 font-orbitron";

// A kapcsolódó projektek rácsa a kártyák számához igazodik, hogy 1–2 kártya ne lógjon balra.
const relatedGridClass = (count: number) =>
  count === 1
    ? "grid gap-8 max-w-md mx-auto"
    : count === 2
      ? "grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
      : "grid md:grid-cols-2 lg:grid-cols-3 gap-8";

export function ServicePage({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = getT(locale);
  const service = getServicesContent(locale).services[id];
  const related = projectsForService(id).map((def) => toProjectView(def, t));
  const [leadParagraph, ...otherParagraphs] = service.intro;

  return (
    <div className="pt-16 md:pt-20">
      {/* H1 + bevezető */}
      <section className="py-12 md:py-14 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <nav aria-label={t("services.breadcrumbAria")} className="mb-8 text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={servicesPath(locale)} className="hover:text-primary transition-colors">
                    {t("nav.services")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  {service.h1}
                </li>
              </ol>
            </nav>

            <div className="text-center mb-10 md:mb-12 animate-fade-in">
              <div className="inline-block mb-4">
                <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                  {t("services.kicker")}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold neon-text font-orbitron uppercase break-words">
                {service.h1}
              </h1>
            </div>

            <div className="border-l-2 border-primary pl-6 space-y-4 animate-fade-in">
              <p className="text-lg text-foreground leading-relaxed">{leadParagraph}</p>
              {otherParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-lg text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mit vállalok + Technológiák */}
      <section className="py-12 md:py-14 relative overflow-hidden bg-background/50">
        <div className="absolute inset-0 cyber-grid opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <h2 className={SUBHEADING}>{t("services.offeringsTitle")}</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {service.offerings.map((offering, index) => (
                <li
                  key={offering}
                  className="flex items-start gap-3 bg-card border border-primary/20 p-5 hover:border-primary transition-colors duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CircleCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm text-gray-300 leading-relaxed">{offering}</span>
                </li>
              ))}
            </ul>

            <h2 className={`${SUBHEADING} mt-12`}>{t("services.techTitle")}</h2>
            <TechTags items={SERVICE_TECH[id]} />
          </div>
        </div>
      </section>

      {/* Kapcsolódó projektek: a céges projektek „Fejlesztő a csapatban” jelöléssel */}
      {related.length > 0 && (
        <section className="py-12 md:py-14 relative overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-30" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
              <h2 className={`${SUBHEADING} text-center`}>{t("services.relatedTitle")}</h2>
              <div className={relatedGridClass(related.length)}>
                {related.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} t={t} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <HowIWork locale={locale} />

      {/* GYIK */}
      <section className="py-12 md:py-14 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className={SUBHEADING}>{t("services.faqTitle")}</h2>
            <dl className="space-y-4">
              {service.faq.map((item) => (
                <div key={item.q} className="bg-card border border-primary/20 p-6 animate-fade-in">
                  <dt className="text-lg font-semibold text-foreground mb-2">{item.q}</dt>
                  <dd className="text-sm text-gray-300 leading-relaxed">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ContactCta locale={locale} />
    </div>
  );
}
