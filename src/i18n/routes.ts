import { isLocale, locales, type Locale } from "./config";

// Nyelvenként lokalizált útvonalak központi configja. Ebből dolgozik a routing (generateStaticParams),
// a nyelvváltó (localizePath), a canonical és a hreflang. Nem server-only: a nyelvváltó is használja.

export const SERVICE_IDS = ["laravel", "webshop", "webapp", "maintenance"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

/** A szolgáltatások áttekintő oldalának szegmense nyelvenként: /hu/szolgaltatasok, /en/services, /ro/servicii. */
export const SERVICES_SEGMENT: Record<Locale, string> = {
  hu: "szolgaltatasok",
  en: "services",
  ro: "servicii",
};

/** Szolgáltatás id → slug nyelvenként. Új szolgáltatás: id a SERVICE_IDS-be, slugok ide, tartalom a content/services alá. */
export const SERVICE_SLUGS: Record<ServiceId, Record<Locale, string>> = {
  laravel: {
    hu: "laravel-fejlesztes",
    en: "laravel-development",
    ro: "dezvoltare-laravel",
  },
  webshop: {
    hu: "webshop-keszites",
    en: "webshop-development",
    ro: "creare-magazin-online",
  },
  webapp: {
    hu: "webalkalmazas-fejlesztes",
    en: "web-application-development",
    ro: "dezvoltare-aplicatii-web",
  },
  maintenance: {
    hu: "karbantartas-tovabbfejlesztes",
    en: "maintenance-and-development",
    ro: "mentenanta-si-dezvoltare",
  },
};

export const servicesPath = (locale: Locale) => `/${locale}/${SERVICES_SEGMENT[locale]}`;

export const servicePath = (locale: Locale, id: ServiceId) =>
  `${servicesPath(locale)}/${SERVICE_SLUGS[id][locale]}`;

/** A slug az adott nyelven melyik szolgáltatásé (más nyelv slugja nem érvényes → undefined). */
export function findServiceBySlug(locale: Locale, slug: string): ServiceId | undefined {
  return SERVICE_IDS.find((id) => SERVICE_SLUGS[id][locale] === slug);
}

/** Egy oldal útvonala mindhárom nyelven (a hreflang/canonical számára). */
export function pathsByLocale(toPath: (locale: Locale) => string): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, toPath(l)])) as Record<Locale, string>;
}

/**
 * Az aktuális útvonal a célnyelven. A szolgáltatás-útvonalak az id-n keresztül fordítódnak
 * (/hu/szolgaltatasok/webshop-keszites → /ro/servicii/creare-magazin-online); minden más
 * útvonalon csak a nyelvi szegmens cserélődik (/hu/about → /en/about).
 */
export function localizePath(pathname: string, target: Locale): string {
  const [, current, ...rest] = pathname.split("/");

  if (isLocale(current) && rest[0] === SERVICES_SEGMENT[current]) {
    if (rest.length === 1) return servicesPath(target);
    const id = rest.length === 2 ? findServiceBySlug(current, rest[1]) : undefined;
    if (id) return servicePath(target, id);
  }

  const tail = rest.join("/");
  return tail ? `/${target}/${tail}` : `/${target}`;
}
