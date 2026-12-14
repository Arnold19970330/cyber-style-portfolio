"use client";

import type { MouseEvent } from "react";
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
 * Az a szekció, ahol a látogató éppen tart: ha az URL-ben van horgony, az; különben az utolsó
 * olyan szekció, amelynek a teteje már a képernyő felső harmada fölé ért. A hero tetején üres.
 */
function currentSectionHash(): string {
  if (window.location.hash.length > 1) return window.location.hash;
  const threshold = window.innerHeight / 3;
  let current = "";
  document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
    if (section.getBoundingClientRect().top <= threshold) current = section.id;
  });
  return current ? `#${current}` : "";
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, code: Locale) => {
    rememberLocale(code);
    const plainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (code === locale && plainClick) {
      event.preventDefault();
      return;
    }
    // A navigációt a böngésző végzi (teljes oldalbetöltés): kattintáskor csak a cél horgonyát
    // tesszük a linkre, így új lapon nyitva is ugyanarra a szekcióra visz.
    event.currentTarget.href = `/${code}${currentSectionHash()}`;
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
          href={`/${code}`}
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
