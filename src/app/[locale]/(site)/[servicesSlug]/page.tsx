import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesOverview } from "@/components/ServicesOverview";
import { getServicesContent } from "@/content/services";
import { isLocale } from "@/i18n/config";
import { buildPageMetadata } from "@/i18n/metadata";
import { SERVICES_SEGMENT, pathsByLocale, servicesPath } from "@/i18n/routes";

// Szolgáltatások áttekintő: /hu/szolgaltatasok, /en/services, /ro/servicii.
// A szegmens nyelvenként más (routes.ts), ezért dinamikus; nyelvenként csak a saját slug generálódik,
// minden más érték (pl. /hu/services vagy /hu/valami) 404 a dynamicParams = false miatt.
// A fix nevű testvérmappák (about, projects, contact) elsőbbséget élveznek ezzel szemben.

type PageParams = { params: Promise<{ locale: string; servicesSlug: string }> };

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return isLocale(params.locale) ? [{ servicesSlug: SERVICES_SEGMENT[params.locale] }] : [];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale, servicesSlug } = await params;
  if (!isLocale(locale) || servicesSlug !== SERVICES_SEGMENT[locale]) return {};
  const { overview } = getServicesContent(locale);

  return buildPageMetadata({
    locale,
    paths: pathsByLocale(servicesPath),
    title: overview.metaTitle,
    description: overview.metaDescription,
  });
}

export default async function ServicesOverviewPage({ params }: PageParams) {
  const { locale, servicesSlug } = await params;
  if (!isLocale(locale) || servicesSlug !== SERVICES_SEGMENT[locale]) notFound();

  return <ServicesOverview locale={locale} />;
}
