import { Github, Linkedin, Mail, Globe } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { CONTACT_EMAIL } from "@/lib/config";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

// Server component: csak az űrlap (ContactForm) fut a böngészőben.
// A /contact oldalon a szekció címe az oldal h1-e; a megjelenés ugyanaz.
const Contact = ({ locale, headingLevel: Heading = "h2" }: { locale: Locale; headingLevel?: "h1" | "h2" }) => {
  const t = getT(locale);

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/Arnold19970330?tab=repositories", color: "primary" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/arnold-galaczi-63793a225/", color: "accent" },
    { icon: Mail, label: "Email", href: `mailto:${CONTACT_EMAIL}`, color: "primary" }
  ];

  return (
    <section id="contact" className="py-12 md:py-14 relative overflow-hidden bg-background/50" aria-labelledby="contact-heading">
      <Sonner />
      <div className="absolute inset-0 cyber-grid opacity-20" aria-hidden="true" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12 animate-fade-in">
            <div className="inline-block mb-4">
              <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                {t("contact.kicker")}
              </span>
            </div>
            <Heading
              id="contact-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron"
            >
              {t("contact.title")}
              <span className="text-accent">{t("contact.titleAccent")}</span>
            </Heading>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              {t("contact.subtitle")}
            </p>
            <p className="text-sm text-muted-foreground mt-3">
              {t("contact.replyTime")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ContactForm />

            {/* Contact Info & Social */}
            <div className="space-y-8 animate-slide-in-right">
              {/* Info Box */}
              <div className="bg-card border border-primary/20 p-8 cyber-border">
                <h3 
                  className="text-2xl font-bold text-foreground mb-6 font-orbitron"
                >
                  {t("contact.infoTitle")}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{t("contact.email")}</p>
                      <a 
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-foreground hover:text-primary transition-colors"
                        aria-label={t("contact.emailAria", { email: CONTACT_EMAIL })}
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-accent mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{t("contact.locationLabel")}</p>
                      <p className="text-foreground">{t("contact.location")}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-card border border-primary/20 p-8">
                <h3 
                  className="text-2xl font-bold text-foreground mb-6 font-orbitron"
                >
                  {t("contact.followTitle")}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-4 bg-secondary border border-${social.color}/20 hover:border-${social.color} transition-all duration-300 group`}
                      aria-label={`Visit my ${social.label} profile`}
                    >
                      <social.icon className={`w-5 h-5 text-${social.color}`} aria-hidden="true" />
                      <span className="text-sm font-medium text-foreground group-hover:text-primary">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability Status */}
              <div className="bg-gradient-to-br from-primary/10 via-cyber-purple/10 to-accent/10 border border-primary/30 p-6 cyber-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse-glow" aria-hidden="true" />
                  <span 
                    className="text-lg font-bold text-foreground font-orbitron"
                  >
                    {t("contact.available")}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t("contact.availableDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
