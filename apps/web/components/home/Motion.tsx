"use client";

import gsap from "gsap";
import { useEffect } from "react";

// The opening animation: the text rises in.
export function Motion({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from("[data-rise]", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
      });
    });

    return () => context.revert();
  }, []);

  return children;
}
