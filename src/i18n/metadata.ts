import "server-only";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, OG_LOCALES, locales, type Locale } from "./config";

export const SITE_NAME = "Galaczi Arnold";
const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630 };

/**
 * Egy oldal nyelvfüggő metaadatai: title, description, canonical, hreflang (x-default → angol), og, twitter.
 * A `path` a nyelvi előtag utáni rész, pl. "" (főoldal) vagy "/about"; a slug minden nyelven ugyanaz.
 * A relatív URL-eket a layout `metadataBase`-e teszi abszolúttá.
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: "" | `/${string}`;
  title: string;
  description: string;
}): Metadata {
  const url = `/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${DEFAULT_LOCALE}${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: OG_LOCALES[locale],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      images: [OG_IMAGE.url],
    },
  };
}
