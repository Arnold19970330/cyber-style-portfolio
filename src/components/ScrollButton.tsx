"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

/** A shadcn Button, ami kattintásra a megadott szekcióhoz görget (a szöveget a szerver adja). */
export function ScrollButton({
  targetId,
  ...props
}: ComponentProps<typeof Button> & { targetId: string }) {
  return <Button {...props} onClick={() => scrollToSection(targetId)} />;
}

/** Sima <button>, ami kattintásra a megadott szekcióhoz görget (pl. a hero görgetésjelzője). */
export function ScrollTrigger({
  targetId,
  ...props
}: ComponentProps<"button"> & { targetId: string }) {
  return <button {...props} onClick={() => scrollToSection(targetId)} />;
}
