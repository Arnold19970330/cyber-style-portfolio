import type { Metadata } from "next";
import NotFoundPage from "@/components/NotFoundPage";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { getClientMessages, getMessages } from "@/i18n/messages";
import { inter, orbitron } from "./fonts";
import "../index.css";

// Érvénytelen nyelvi útvonal (pl. /valami) 404-e. Itt a nyelv nem ismert, ezért az
// alapértelmezett (x-default) angol nyelven jelenik meg, ugyanazzal a 404 dizájnnal.
export const metadata: Metadata = {
  title: getMessages(DEFAULT_LOCALE).meta.title,
};

export default function GlobalNotFound() {
  return (
    <html lang={DEFAULT_LOCALE} className={`${inter.variable} ${orbitron.variable}`}>
      <body>
        <I18nProvider locale={DEFAULT_LOCALE} messages={getClientMessages(DEFAULT_LOCALE)}>
          <NotFoundPage />
        </I18nProvider>
      </body>
    </html>
  );
}
