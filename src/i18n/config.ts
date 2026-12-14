// Nyelvi beállítások: szerver, kliens és proxy egyaránt használja (nincs benne szótár).
export const locales = ["hu", "en", "ro"] as const;

export type Locale = (typeof locales)[number];

/** Ide irányít a hreflang x-default, és ez a tartalék nyelv az átirányításnál. */
export const DEFAULT_LOCALE: Locale = "en";

/** A nyelvváltóval választott nyelv cookie-ja; a gyökér (/) átirányítása ezt követi. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 év

export const OG_LOCALES: Record<Locale, string> = {
  hu: "hu_HU",
  en: "en_US",
  ro: "ro_RO",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
