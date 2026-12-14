import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Projects from "@/components/Projects";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buildPageMetadata } from "@/i18n/metadata";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = getMessages(locale).meta.pages.projects;

  return buildPageMetadata({ locale, path: "/projects", title, description });
}

export default async function ProjectsPage({ params }: PageParams) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div className="pt-16 md:pt-20">
      <Projects locale={locale} variant="all" headingLevel="h1" />
    </div>
  );
}
