import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { isLocale } from "@/i18n/config";

type LayoutParams = { params: Promise<{ locale: string }> };

// A tartalmi oldalak (főoldal, /about, /projects, /contact) közös kerete: menü + lábléc.
// A (site) route group nem jelenik meg az URL-ben; a 404 oldalak ([locale]/not-found)
// a csoporton kívül vannak, így továbbra is menü nélkül, teljes képernyősen jelennek meg.
export default async function SiteLayout({
  children,
  params,
}: LayoutParams & { children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
