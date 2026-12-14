"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "./config";
import type { ClientMessages } from "./messages";
import { createTranslator, type TranslateFn } from "./translate";

// A nyelv az URL-ből jön (a szerver adja át), így a szerveren generált HTML és a kliens
// mindig ugyanazt a nyelvet rendereli: nincs localStorage, nincs nyelvi villanás.
type I18nContextValue = {
  locale: Locale;
  t: TranslateFn;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: ClientMessages;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ locale, t: createTranslator(messages) }),
    [locale, messages],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}
