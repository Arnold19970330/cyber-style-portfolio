import path from "node:path";
import type { NextConfig } from "next";

// Szándékosan nincs `output: "export"`: később API route jön (kapcsolati űrlap).
// A nyelvi oldalak (/hu, /en, /ro) így is statikusan generálódnak (SSG).
const nextConfig: NextConfig = {
  reactStrictMode: true,
  // A projekt gyökere egyértelmű legyen (a szülőkönyvtárakban lévő lockfile-ok ne zavarjanak be).
  turbopack: {
    root: path.join(__dirname),
  },
  experimental: {
    // Érvénytelen nyelvi útvonal (pl. /valami) 404-e: a root layout a [locale] alatt van,
    // ezért ehhez a globális 404 oldal kell (src/app/global-not-found.tsx).
    globalNotFound: true,
  },
};

export default nextConfig;
