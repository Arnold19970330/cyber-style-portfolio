import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import ErrorBoundary from "@/components/ErrorBoundary";
import { isLocale, locales } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { getClientMessages, getMessages } from "@/i18n/messages";
import { inter, orbitron } from "../fonts";
import "../../index.css";

type LayoutParams = { params: Promise<{ locale: string }> };

// Mindhárom nyelv buildkor statikusan generálódik; más érték (pl. /valami) 404.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

// Az oldal-specifikus metaadatok (canonical, hreflang, og) a page.tsx-ben vannak,
// hogy a nyelvi 404 oldalak ne kapjanak canonical linket.
export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getMessages(locale);

  return {
    // A relatív URL-eket (og:image, canonical, hreflang) ehhez képest teszi abszolúttá a Next.
    metadataBase: new URL("https://www.galacziarnold.eu"),
    title: meta.title,
    description: meta.description,
    authors: [{ name: "Galaczi Arnold" }],
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Galaczi Arnold",
  jobTitle: "Full stack fejlesztő",
  url: "https://www.galacziarnold.eu",
  knowsLanguage: ["hu", "ro", "en"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gyimesfelsőlok",
    addressRegion: "Hargita",
    addressCountry: "RO",
  },
  sameAs: [
    "https://github.com/Arnold19970330",
    "https://www.linkedin.com/in/arnold-galaczi-63793a225/",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Galaxy Informatics SRL",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutParams & { children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={`${inter.variable} ${orbitron.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <I18nProvider locale={locale} messages={getClientMessages(locale)}>
          <ErrorBoundary>{children}</ErrorBoundary>
        </I18nProvider>
      </body>
    </html>
  );
}
