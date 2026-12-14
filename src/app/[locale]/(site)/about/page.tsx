import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/components/About";
import Skills from "@/components/Skills";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buildPageMetadata } from "@/i18n/metadata";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = getMessages(locale).meta.pages.about;

  return buildPageMetadata({ locale, path: "/about", title, description });
}

// A felső térköz a fix menüsáv magassága (h-16 / md:h-20): az aloldalakon nincs hero, ami alá csúszhatna.
export default async function AboutPage({ params }: PageParams) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div className="pt-16 md:pt-20">
      <About locale={locale} headingLevel="h1" />
      <Skills locale={locale} />
    </div>
  );
}
