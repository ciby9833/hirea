"use client";

import { useEffect } from "react";

/**
 * Reveals every [data-reveal] element once it scrolls into view.
 * Mounted once in the layout so section components stay server-rendered.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "shown");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal=""]').forEach((el) => {
        if (prefersReduced) {
          el.setAttribute("data-reveal", "shown");
        } else {
          observer.observe(el);
        }
      });
    };

    scan();

    // Re-scan after client navigation adds new sections.
    const mutation = new MutationObserver(scan);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);
}
