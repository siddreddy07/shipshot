"use client";

import gsap from "gsap";
import { useEffect } from "react";

// The opening animation: the text rises in, then the post.
export function Motion({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const ease = "expo.out";
      gsap.from("[data-rise]", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1.2,
        ease,
      });
      gsap.from("[data-post]", {
        y: 24,
        opacity: 0,
        delay: 0.5,
        duration: 1,
        ease,
      });
    });

    return () => context.revert();
  }, []);

  return children;
}
