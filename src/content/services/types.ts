import type { ServiceId } from "@/i18n/routes";

// A szolgáltatásoldalak szövegei nyelvenként (hu.ts, en.ts, ro.ts). A típus garantálja, hogy
// minden szolgáltatás minden nyelven teljes legyen: ha egy mező hiányzik, a build elbukik.
//
// Szabály: csak igazolható állítás kerülhet ide. Ahol egy tény még nem igazolt,
// a szöveg „[ELLENŐRIZNI: …]” jelölést kap (ez az oldalon is látszik, amíg ki nem javítják).

export type FaqItem = { q: string; a: string };

export type ServiceContent = {
  metaTitle: string;
  metaDescription: string;
  /** A fő kulcsszó (pl. „Laravel fejlesztés”); a megjelenítés CSS-sel nagybetűs. */
  h1: string;
  /** Egy mondat az áttekintő oldal és a főoldali blokk kártyájára. */
  summary: string;
  /** Bevezető: kinek és milyen problémára; az első bekezdés kiemelt. */
  intro: string[];
  /** Mit vállalok: 4–6 pont. */
  offerings: string[];
  /** GYIK: 3–4 kérdés-válasz. */
  faq: FaqItem[];
};

export type ServicesContent = {
  overview: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    intro: string[];
  };
  services: Record<ServiceId, ServiceContent>;
};
