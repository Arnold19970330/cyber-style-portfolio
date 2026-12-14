import Link from "next/link";
import { AppWindow, ArrowRight, Server, ShoppingCart, Wrench, type LucideIcon } from "lucide-react";
import type { ServiceId } from "@/i18n/routes";

// Szolgáltatás-kártya (áttekintő oldal és a főoldali blokk), a „Hogyan dolgozom” kártyáinak stílusával.
// Az egész kártya egy link a szolgáltatásoldalra (server component).

const SERVICE_ICONS: Record<ServiceId, { icon: LucideIcon; color: string; iconBox: string }> = {
  laravel: { icon: Server, color: "text-primary", iconBox: "bg-primary/10 border-primary/30" },
  webshop: { icon: ShoppingCart, color: "text-accent", iconBox: "bg-accent/10 border-accent/30" },
  webapp: { icon: AppWindow, color: "text-cyber-purple", iconBox: "bg-cyber-purple/10 border-cyber-purple/30" },
  maintenance: { icon: Wrench, color: "text-primary", iconBox: "bg-primary/10 border-primary/30" },
};

export function ServiceCard({
  id,
  href,
  title,
  summary,
  detailsLabel,
  index,
  headingLevel: Heading = "h3",
}: {
  id: ServiceId;
  href: string;
  title: string;
  summary: string;
  detailsLabel: string;
  /** A beúszó animáció késleltetéséhez. */
  index: number;
  headingLevel?: "h2" | "h3";
}) {
  const { icon: Icon, color, iconBox } = SERVICE_ICONS[id];

  return (
    <Link
      href={href}
      className="group flex flex-col h-full bg-card border border-primary/20 p-6 hover:border-primary transition-all duration-300 animate-fade-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={`self-start p-3 border ${iconBox} mb-4`}>
        <Icon className={`w-6 h-6 ${color}`} aria-hidden="true" />
      </div>
      <Heading className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </Heading>
      <p className="text-sm text-gray-300 leading-relaxed mb-6">{summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary font-orbitron">
        {detailsLabel}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
