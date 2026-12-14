"use client";

import { useState, useEffect } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/context";
import { servicesPath } from "@/i18n/routes";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const Navigation = () => {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const homeHref = `/${locale}`;
  const navItems = [
    { labelKey: "nav.home", href: homeHref },
    { labelKey: "nav.about", href: `/${locale}/about` },
    // A Szolgáltatások az áttekintőn és minden szolgáltatásoldalon (alútvonalon) is aktív.
    { labelKey: "nav.services", href: servicesPath(locale), matchSubpaths: true },
    { labelKey: "nav.projects", href: `/${locale}/projects` },
    { labelKey: "nav.contact", href: `/${locale}/contact` },
  ] as const;

  const isActiveItem = (item: (typeof navItems)[number]) =>
    pathname === item.href || ("matchSubpaths" in item && pathname.startsWith(`${item.href}/`));

  // Menüpont kattintás: a mobilmenü bezárul. Ha a link az éppen nyitott oldalra mutat,
  // nincs navigáció, csak finoman az oldal tetejére görget (mint korábban a "Kezdőlap").
  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMobileMenuOpen(false);
    const plainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (plainClick && href === pathname) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-primary/20"
            : "bg-transparent"
        }`}
        aria-label={t("navAria.main")}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20 gap-2">
            {/* Logo */}
            <Link
              href={homeHref}
              onClick={(e) => handleNavClick(e, homeHref)}
              className="max-[359px]:text-xs text-sm sm:text-base md:text-xl lg:text-2xl font-bold neon-text-logo cursor-pointer font-orbitron whitespace-nowrap flex-shrink min-w-0"
            >
              <span className="text-primary">&lt;</span>
              GALACZI
              <span className="text-accent">_</span>
              ARNOLD
              <span className="text-primary">/&gt;</span>
              <span className="sr-only"> – {t("navAria.logo")}</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8 flex-shrink-0">
              {navItems.map((item) => {
                const isActive = isActiveItem(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "text-sm font-semibold hover:text-primary transition-colors relative group",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {t(item.labelKey)}
                    {/* Aktív oldalon a hover-állapot aláhúzása állandóan látszik */}
                    <span
                      className={cn(
                        "absolute bottom-0 left-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300",
                        isActive ? "w-full" : "w-0",
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
              <LanguageSwitcher />
            </div>

            {/* Mobile right side */}
            {/* 360px alatt (3 nyelvi gomb mellett) kicsit szűkebb, hogy a logó ne csússzon rá a nyelvváltóra */}
            <div className="flex md:hidden items-center gap-1.5 max-[359px]:gap-1 flex-shrink-0">
              <LanguageSwitcher />
              <Button
                variant="ghost"
                size="sm"
                className="text-primary px-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? t("navAria.closeMenu") : t("navAria.openMenu")}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-background/98 backdrop-blur-lg transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-4">
          {navItems.map((item) => {
            const isActive = isActiveItem(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "text-2xl font-semibold hover:text-primary transition-colors",
                  isActive ? "text-primary" : "text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {t(item.labelKey)}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navigation;
