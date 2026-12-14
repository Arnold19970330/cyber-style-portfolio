import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import AboutIntro from "@/components/AboutIntro";
import ServicesTeaser from "@/components/ServicesTeaser";
import Projects from "@/components/Projects";
import HowIWork from "@/components/HowIWork";
import ContactCta from "@/components/ContactCta";
import { LegacyHashRedirect } from "@/components/LegacyHashRedirect";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buildPageMetadata } from "@/i18n/metadata";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getMessages(locale);

  return buildPageMetadata({ locale, path: "", title: meta.title, description: meta.description });
}

// Server component: a szöveg a szerveren, az URL nyelve szerint kerül a statikus HTML-be.
// A böngészőben csak a kliens-szigetek futnak (menü, nyelvváltó, görgetésjelző, régi horgonyok átirányítása).
export default async function HomePage({ params }: PageParams) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <LegacyHashRedirect />
      <Hero locale={locale} />
      <AboutIntro locale={locale} />
      <ServicesTeaser locale={locale} />
      <Projects locale={locale} variant="featured" />
      <HowIWork locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
