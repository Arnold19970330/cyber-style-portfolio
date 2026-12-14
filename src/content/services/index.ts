import "server-only";
import type { Locale } from "@/i18n/config";
import type { ServiceId } from "@/i18n/routes";
import { en } from "./en";
import { hu } from "./hu";
import { ro } from "./ro";
import type { ServicesContent } from "./types";

// A szolgáltatásoldalak szövegei csak a szerveren töltődnek be: a böngészőbe a kész HTML jut.
const content: Record<Locale, ServicesContent> = { hu, en, ro };

export function getServicesContent(locale: Locale): ServicesContent {
  return content[locale];
}

/**
 * A technológiák szolgáltatásonként (nyelvfüggetlen). Csak olyan elem kerülhet ide,
 * ami a projektek, a készségek vagy a megerősített tapasztalat (Stripe, SmartBill) alapján igazolható.
 */
export const SERVICE_TECH: Record<ServiceId, string[]> = {
  laravel: ["Laravel", "PHP", "Livewire", "Alpine.js", "MySQL", "REST API", "Tailwind CSS"],
  webshop: ["Laravel", "PHP", "Livewire", "React", "MySQL", "Stripe", "SmartBill", "Tailwind CSS"],
  webapp: ["React", "Next.js", "TypeScript", "Laravel", "Node.js", "Express", "MongoDB", "PostgreSQL"],
  maintenance: ["Laravel", "PHP", "React", "Next.js", "Git", "Docker", "CI/CD", "Vercel"],
};
