import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/ServicePage";
import { getServicesContent } from "@/content/services";
import { isLocale } from "@/i18n/config";
import { buildPageMetadata } from "@/i18n/metadata";
import {
  SERVICES_SEGMENT,
  SERVICE_IDS,
  SERVICE_SLUGS,
  findServiceBySlug,
  pathsByLocale,
  servicePath,
} from "@/i18n/routes";

// Egy szolgáltatásoldal, pl. /ro/servicii/creare-magazin-online. Nyelvenként csak az adott nyelv
// slugjai generálódnak (routes.ts); ismeretlen vagy más nyelvű slug 404 a dynamicParams = false miatt.

type PageParams = { params: Promise<{ locale: string; servicesSlug: string; serviceSlug: string }> };

// A szülő [servicesSlug] generateStaticParams-a a page.tsx-ben van (nem layoutban), ezért itt csak a
// locale érkezik meg: a servicesSlug-ot is ennek kell visszaadnia.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!isLocale(locale)) return [];
  return SERVICE_IDS.map((id) => ({
    servicesSlug: SERVICES_SEGMENT[locale],
    serviceSlug: SERVICE_SLUGS[id][locale],
  }));
}

export const dynamicParams = false;

async function resolveService(params: PageParams["params"]) {
  const { locale, servicesSlug, serviceSlug } = await params;
  if (!isLocale(locale) || servicesSlug !== SERVICES_SEGMENT[locale]) return null;
  const id = findServiceBySlug(locale, serviceSlug);
  return id ? { locale, id } : null;
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const resolved = await resolveService(params);
  if (!resolved) return {};
  const { locale, id } = resolved;
  const service = getServicesContent(locale).services[id];

  return buildPageMetadata({
    locale,
    paths: pathsByLocale((l) => servicePath(l, id)),
    title: service.metaTitle,
    description: service.metaDescription,
  });
}

export default async function ServiceDetailPage({ params }: PageParams) {
  const resolved = await resolveService(params);
  if (!resolved) notFound();

  return <ServicePage locale={resolved.locale} id={resolved.id} />;
}
