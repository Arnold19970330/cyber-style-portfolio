"use client";

import type { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/context";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, type Locale } from "@/i18n/config";

const options: { code: Locale; label: string }[] = [
  { code: "hu", label: "HU" },
  { code: "en", label: "EN" },
  { code: "ro", label: "RO" },
];

/** A választott nyelv megjegyzése: a gyökér (/) átirányítása ezt a cookie-t követi. */
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

/**
 * Az aktuális oldal útvonala a megadott nyelven: csak az első (nyelvi) szegmens cserélődik,
 * pl. /hu/about → /en/about. Horgonyt nem visz át (az aloldalakon nincs rá szükség).
 */
function localizedPath(pathname: string, locale: Locale): string {
  const rest = pathname.split("/").slice(2).join("/");
  return rest ? `/${locale}/${rest}` : `/${locale}`;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, code: Locale) => {
    rememberLocale(code);
    const plainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (code === locale && plainClick) {
      event.preventDefault();
    }
    // Egyébként a navigációt a böngésző végzi (sima link, teljes oldalbetöltés az új nyelvre).
  };

  return (
    <div
      className={cn(
        "flex rounded-sm border border-primary/30 overflow-hidden bg-background/40 font-orbitron",
        className,
      )}
      role="group"
      aria-label={t("lang.switch")}
    >
      {options.map(({ code, label }) => (
        <a
          key={code}
          href={localizedPath(pathname, code)}
          hrefLang={code}
          lang={code}
          onClick={(event) => handleClick(event, code)}
          className={cn(
            "px-2 sm:px-3 max-[359px]:px-1.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors min-w-[2.25rem] max-[359px]:min-w-[2rem] sm:min-w-[2.75rem] text-center",
            locale === code
              ? "bg-primary/20 text-primary border-b-2 border-primary shadow-[0_0_12px_rgba(0,212,255,0.25)]"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/80",
          )}
          aria-current={locale === code ? "page" : undefined}
          aria-label={`${label} – ${t(`lang.${code}`)}`}
        >
          {label}
        </a>
      ))}
    </div>
  );
}
