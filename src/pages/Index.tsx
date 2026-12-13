import { lazy, Suspense, useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy load components for better performance
const About = lazy(() => import("@/components/About"));
const Projects = lazy(() => import("@/components/Projects"));
const Skills = lazy(() => import("@/components/Skills"));
const HowIWork = lazy(() => import("@/components/HowIWork"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

const SectionSkeleton = () => (
  <div className="py-24 space-y-8">
    <div className="container mx-auto px-4">
      <Skeleton className="h-12 w-64 mx-auto mb-8" />
      <div className="grid md:grid-cols-2 gap-8">
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    </div>
  </div>
);

/**
 * A hero alatti szekciók csak az oldal betöltése és a hero első kirajzolása után
 * kezdenek letöltődni, így nem versenyeznek a hero (az LCP elem) megjelenésével.
 */
const useDeferredSections = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let rafId: number | undefined;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const scheduleIdle = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => setReady(true), { timeout: 500 });
      } else {
        timeoutId = globalThis.setTimeout(() => setReady(true), 0);
      }
    };

    // Két animációs képkocka: a második akkor fut, amikor az első (a hero) már ki van rajzolva.
    const show = () => {
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(scheduleIdle);
      });
    };

    if (document.readyState === "complete") {
      show();
    } else {
      window.addEventListener("load", show, { once: true });
    }

    return () => {
      window.removeEventListener("load", show);
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
    };
  }, []);

  return ready;
};

/** Ha az oldalt horgonnyal nyitják meg (pl. /#skills), a szekciók betöltése után odagörget. */
const ScrollToHash = () => {
  useEffect(() => {
    const { hash } = window.location;
    if (hash.length > 1) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }
  }, []);

  return null;
};

const Index = () => {
  const sectionsReady = useDeferredSections();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      {sectionsReady ? (
        <Suspense fallback={<SectionSkeleton />}>
          <About />
          <Projects />
          <Skills />
          <HowIWork />
          <Contact />
          <Footer />
          <ScrollToHash />
        </Suspense>
      ) : (
        <SectionSkeleton />
      )}
    </div>
  );
};

export default Index;
