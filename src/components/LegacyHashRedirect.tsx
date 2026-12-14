"use client";

import { useEffect } from "react";
import { useI18n } from "@/i18n/context";

// Az egyoldalas változat horgonyai → az új aloldalak. A horgony a szerverre nem jut el
// (a proxy sem látja), ezért ezt csak a böngésző tudja átirányítani.
const LEGACY_HASH_TARGETS: Record<string, string> = {
  "#about": "/about",
  "#skills": "/about#skills",
  "#projects": "/projects",
  "#contact": "/contact",
};

/**
 * A főoldalon fut: a régi /hu#contact típusú linkeket (és a gyökérről érkező /#contact-ot, amit a
 * proxy /hu#contact-ra irányít) a megfelelő aloldalra viszi. location.replace: a régi URL nem marad
 * az előzményekben, így a Vissza gomb nem dob vissza ide. Nem renderel semmit.
 */
export function LegacyHashRedirect() {
  const { locale } = useI18n();

  useEffect(() => {
    const redirect = () => {
      const target = LEGACY_HASH_TARGETS[window.location.hash];
      if (target) window.location.replace(`/${locale}${target}`);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [locale]);

  return null;
}
