import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

// A főoldal rövid kapcsolat-felhívása: a Kapcsolat szekció fejléce és egy gomb a /contact oldalra.
// Server component; az id eltér a régi "contact"-tól, mert a régi #contact horgonyt a LegacyHashRedirect kezeli.
const ContactCta = ({ locale }: { locale: Locale }) => {
  const t = getT(locale);

  return (
    <section id="contact-cta" className="py-12 md:py-14 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30" aria-hidden="true" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
              {t("contact.kicker")}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron">
            {t("contact.title")}
            <span className="text-accent">{t("contact.titleAccent")}</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t("contact.subtitle")}</p>
          <p className="text-sm text-muted-foreground mt-3">{t("contact.replyTime")}</p>

          <div className="mt-10 flex justify-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold px-8 py-6 text-lg font-orbitron"
            >
              <Link href={`/${locale}/contact`}>{t("hero.ctaContact")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCta;
