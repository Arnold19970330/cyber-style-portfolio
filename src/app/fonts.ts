import { Inter, Orbitron } from "next/font/google";

// Ugyanazok a fontok, mint korábban (Inter latin + latin-ext, Orbitron latin, változó vastagság).
// A next/font buildkor letölti és saját domainről szolgálja ki őket, a preloadot is ő intézi.
export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

export const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
});
