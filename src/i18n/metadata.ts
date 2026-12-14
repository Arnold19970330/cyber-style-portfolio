import "server-only";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, OG_LOCALES, locales, type Locale } from "./config";

export const SITE_NAME = "Galaczi Arnold";
const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630 };

type PagePath =
  /** A nyelvi előtag utáni rész, ha a slug minden nyelven ugyanaz: "" (főoldal) vagy pl. "/about". */
  | { path: "" | `/${string}`; paths?: never }
  /** Lokalizált slugoknál a teljes útvonal nyelvenként (pl. routes.ts pathsByLocale). */
  | { paths: Record<Locale, string>; path?: never };

/**
 * Egy oldal nyelvfüggő metaadatai: title, description, canonical, hreflang (x-default → angol), og, twitter.
 * A relatív URL-eket a layout `metadataBase`-e teszi abszolúttá.
 */
export function buildPageMetadata({
  locale,
  title,
  description,
  ...pagePath
}: {
  locale: Locale;
  title: string;
  description: string;
} & PagePath): Metadata {
  const paths: Record<Locale, string> =
    pagePath.paths ??
    (Object.fromEntries(locales.map((l) => [l, `/${l}${pagePath.path}`])) as Record<Locale, string>);
  const url = paths[locale];

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...paths,
        "x-default": paths[DEFAULT_LOCALE],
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
