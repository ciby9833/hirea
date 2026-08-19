"use client";

import { useRevealOnScroll } from "@/lib/reveal";

export function RevealProvider() {
  useRevealOnScroll();
  return null;
}
