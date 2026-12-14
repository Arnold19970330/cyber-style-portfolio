"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Home, AlertTriangle } from "lucide-react";
import { useI18n } from "@/i18n/context";

// A nyelvi oldalak 404-e ([locale]/not-found) és a globális 404 (global-not-found) is ezt rendereli.
const NotFoundPage = () => {
  const { t, locale } = useI18n();
  // A 404 oldal statikusan generálódik, ezért a tényleges útvonal csak a böngészőben ismert:
  // hydration után olvassuk ki, hogy a szerver- és kliens-HTML egyezzen.
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    const current = window.location.pathname;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- szándékos: hydration utáni szinkronizálás
    setPathname(current);
    console.error("404 Error: User attempted to access non-existent route:", current);
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" aria-hidden="true" />
      
      <div className="max-w-2xl w-full relative z-10 text-center space-y-8 animate-fade-in">
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse-glow" />
            <AlertTriangle className="w-24 h-24 text-destructive relative z-10" aria-hidden="true" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 
            className="text-6xl md:text-8xl font-bold text-primary font-orbitron neon-text"
            aria-label={t("notFound.aria404")}
          >
            404
          </h1>
          <h2 
            className="text-2xl md:text-4xl font-bold text-foreground font-orbitron"
          >
            {t("notFound.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            {t("notFound.body")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 py-6 text-lg cyber-border animate-pulse-glow font-orbitron"
          >
            <Link href={`/${locale}`} aria-label={t("notFound.ariaHome")}>
              <Home className="mr-2 h-5 w-5" aria-hidden="true" />
              {t("notFound.home")}
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.history.back()}
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold px-8 py-6 text-lg font-orbitron"
            aria-label={t("notFound.ariaBack")}
          >
            {t("notFound.back")}
          </Button>
        </div>

        <div className="mt-12 p-6 bg-card/50 border border-primary/20 rounded cyber-border">
          <p className="text-sm text-muted-foreground">
            <span className="text-primary font-orbitron">{t("notFound.details")}</span>
            <br />
            <code className="text-xs mt-2 block font-mono text-foreground/70">
              {t("notFound.route")} {pathname}
            </code>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
