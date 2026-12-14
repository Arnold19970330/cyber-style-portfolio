"use client";

import type { ComponentProps } from "react";

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

/** Sima <button>, ami kattintásra a megadott szekcióhoz görget (pl. a hero görgetésjelzője). */
export function ScrollTrigger({
  targetId,
  ...props
}: ComponentProps<"button"> & { targetId: string }) {
  return <button {...props} onClick={() => scrollToSection(targetId)} />;
}
