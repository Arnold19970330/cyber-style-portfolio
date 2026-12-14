import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

// A főoldal rövid Rólam bevezetője: a Rólam szekció fejléce és első két mondata, plusz link a teljes /about oldalra.
// Server component; az id eltér a régi "about"-tól, mert a régi #about horgonyt a LegacyHashRedirect kezeli.
const AboutIntro = ({ locale }: { locale: Locale }) => {
  const t = getT(locale);

  return (
    <section id="about-intro" className="py-12 md:py-14 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12 animate-fade-in">
            <div className="inline-block mb-4">
              <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                {t("about.kicker")}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron">
              {t("about.title")}
              <span className="text-accent">{t("about.titleAccent")}</span>
            </h2>
          </div>

          <div className="space-y-8 animate-fade-in">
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
              <p className="text-lg text-muted-foreground leading-relaxed">{t("about.p2")}</p>
            </div>

            <div className="flex justify-center">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-primary/40 text-foreground hover:border-primary hover:text-primary bg-transparent font-semibold px-8 py-6 text-lg font-orbitron"
              >
                <Link href={`/${locale}/about`}>
                  {t("about.more")}
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
