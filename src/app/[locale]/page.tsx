import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import HowIWork from "@/components/HowIWork";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { DEFAULT_LOCALE, OG_LOCALES, isLocale, locales } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getMessages(locale);

  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": `/${DEFAULT_LOCALE}`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      siteName: "Galaczi Arnold",
      type: "website",
      locale: OG_LOCALES[locale],
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og-image.png"],
    },
  };
}

// Server component: a szöveg a szerveren, az URL nyelve szerint kerül a statikus HTML-be.
// A böngészőben csak a kliens-szigetek futnak (menü, nyelvváltó, görgető gombok, profilkép, űrlap).
export default async function Index({ params }: PageParams) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero locale={locale} />
      <About locale={locale} />
      <Projects locale={locale} />
      <Skills locale={locale} />
      <HowIWork locale={locale} />
      <Contact locale={locale} />
      <Footer locale={locale} />
    </div>
  );
}
