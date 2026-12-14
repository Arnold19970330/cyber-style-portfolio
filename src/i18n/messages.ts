import "server-only";
import { en, type Messages } from "./locales/en";
import { hu } from "./locales/hu";
import { ro } from "./locales/ro";
import type { Locale } from "./config";
import { createTranslator, type TranslateFn } from "./translate";

// A teljes szótár csak a szerveren töltődik be; a böngészőbe csak a kész HTML
// és a kliens-szigetek által használt névterek (getClientMessages) jutnak el.
const dictionaries: Record<Locale, Messages> = { hu, en, ro };

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

export function getT(locale: Locale): TranslateFn {
  return createTranslator(dictionaries[locale]);
}

/** A kliens komponensek (menü, nyelvváltó, űrlap, hibaoldalak) által használt névterek. */
export type ClientMessages = Pick<
  Messages,
  "nav" | "navAria" | "lang" | "contact" | "notFound" | "errorBoundary"
>;

export function getClientMessages(locale: Locale): ClientMessages {
  const { nav, navAria, lang, contact, notFound, errorBoundary } = dictionaries[locale];
  return { nav, navAria, lang, contact, notFound, errorBoundary };
}
