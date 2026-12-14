import { MessagesSquare, FileText, Code2, Rocket, Languages, Briefcase, Receipt } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/messages";

// AI eszközök listája: új eszközhöz elég ide felvenni egy nevet.
const AI_TOOLS = ["Claude Code", "Claude", "ChatGPT", "Cursor", "GitHub Copilot"];

const HowIWork = ({ locale }: { locale: Locale }) => {
  const t = getT(locale);

  const steps = [
    { icon: MessagesSquare, key: "consult", color: "primary" },
    { icon: FileText, key: "spec", color: "accent" },
    { icon: Code2, key: "dev", color: "cyber-purple" },
    { icon: Rocket, key: "handover", color: "primary" },
  ] as const;

  const infos = [
    { icon: Languages, key: "languages" },
    { icon: Briefcase, key: "workType" },
    { icon: Receipt, key: "billing" },
  ] as const;

  return (
    <section id="how-i-work" className="py-12 md:py-14 relative overflow-hidden bg-background/50">
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12 animate-fade-in">
            <div className="inline-block mb-4">
              <span className="text-primary text-sm uppercase tracking-widest font-orbitron">
                {t("workflow.kicker")}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 neon-text font-orbitron">
              {t("workflow.title")}
              <span className="text-accent">{t("workflow.titleAccent")}</span>
            </h2>
          </div>

          {/* Steps */}
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <li
                key={step.key}
                className="relative bg-card border border-primary/20 p-6 hover:border-primary transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 bg-${step.color}/10 border border-${step.color}/30`}>
                    <step.icon className={`w-6 h-6 text-${step.color}`} aria-hidden="true" />
                  </div>
                  <span className="text-3xl font-bold text-primary/60 font-orbitron" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {t(`workflow.steps.${step.key}.title`)}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {t(`workflow.steps.${step.key}.desc`)}
                </p>
              </li>
            ))}
          </ol>

          {/* AI tools */}
          <div className="mt-8 text-center animate-fade-in">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
              {t("workflow.aiToolsLabel")}
            </div>
            <ul className="flex flex-wrap justify-center gap-2">
              {AI_TOOLS.map((tool) => (
                <li key={tool} className="text-xs px-2 py-1 bg-secondary text-muted-foreground">
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          {/* Info blocks */}
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {infos.map((info) => (
              <div
                key={info.key}
                className="flex items-start gap-3 bg-card/50 border border-primary/20 p-5 animate-fade-in"
              >
                <info.icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                    {t(`workflow.info.${info.key}.label`)}
                  </div>
                  <div className="text-sm text-foreground">{t(`workflow.info.${info.key}.value`)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
