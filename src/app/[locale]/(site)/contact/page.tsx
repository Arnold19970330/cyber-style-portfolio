import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buildPageMetadata } from "@/i18n/metadata";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = getMessages(locale).meta.pages.contact;

  return buildPageMetadata({ locale, path: "/contact", title, description });
}

export default async function ContactPage({ params }: PageParams) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div className="pt-16 md:pt-20">
      <Contact locale={locale} headingLevel="h1" />
    </div>
  );
}
