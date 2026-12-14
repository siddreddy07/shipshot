"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

// Scroll animations for the page.
// The page marks an element with a data- attribute; this animates it.
export function Reveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    // scrolling down plays it, scrolling up rewinds it
    const onScroll = (
      element: Element,
      start = "clamp(top 90%)",
      end = "clamp(top 40%)",
    ) =>
      gsap.timeline({
        defaults: { ease: "power2.out", duration: 1 },
        scrollTrigger: { trigger: element, start, end, scrub: 1 },
      });

    const all = (name: string) => gsap.utils.toArray<HTMLElement>(name);

    // nothing moves for people who ask their computer for less motion
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // the picture panel is there from the start. It grows as you scroll down
      // and shrinks back as you scroll up.
      all("[data-panel]").forEach((panel) => {
        gsap.fromTo(
          panel,
          { scale: 0.86 },
          {
            scale: 1,
            ease: "none",
            // from the very top of the page until the panel reaches the header
            scrollTrigger: {
              start: 0,
              end: () => panel.offsetTop - 80,
              scrub: 1,
            },
          },
        );
      });

      // each section rises into place the first time you reach it, then stays
      all("[data-section]").forEach((section) => {
        gsap.from(section, {
          y: 90,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "clamp(top 88%)",
            once: true,
          },
        });
      });

      // these follow the scrollbar: down plays them, up rewinds them
      // first heading: the words light up one after another, like reading
      all("[data-light]").forEach((heading) => {
        onScroll(heading, "clamp(top 90%)", "clamp(top 35%)").from(
          heading.querySelectorAll("[data-word]"),
          { opacity: 0.12, stagger: 0.5 },
        );
      });

      // last heading: words rise out of a line
      all("[data-words]").forEach((heading) => {
        onScroll(heading).from(heading.querySelectorAll("[data-word]"), {
          yPercent: 110,
          stagger: 0.3,
        });
      });

      // terminal: rises softly into place
      all("[data-float]").forEach((box) => {
        onScroll(box, "clamp(top 95%)", "clamp(top 55%)").from(box, {
          y: 70,
          opacity: 0.2,
        });
      });

      // sign-off: plays once. Words rise, the name drops in letter by letter,
      // then the pen underlines it. Nothing here changes the layout.
      all("[data-signoff]").forEach((line) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: line,
              start: "clamp(top 95%)",
              once: true,
            },
          })
          .from(line.querySelectorAll("[data-word]"), {
            yPercent: 110,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
          })
          .from(
            line.querySelectorAll("[data-letter]"),
            {
              y: -18,
              opacity: 0,
              duration: 0.45,
              ease: "back.out(2.5)",
              stagger: 0.05,
            },
            "-=0.3",
          )
          .from(
            line.querySelector("[data-pen]"),
            { strokeDashoffset: 1, duration: 0.7, ease: "power1.inOut" },
            "-=0.2",
          );
      });
    });

    // only on big screens: smaller ones keep these behind tabs
    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        // list of changes: each circle pops, then its tick draws itself
        all("[data-checks]").forEach((list) => {
          const timeline = onScroll(list, "clamp(top 85%)", "clamp(top 35%)");
          list.querySelectorAll("li").forEach((item, i) => {
            timeline
              .from(
                item.querySelector("[data-dot]"),
                { scale: 0, ease: "back.out(3)" },
                i,
              )
              .from(
                item.querySelector("path"),
                { strokeDashoffset: 1 },
                i + 0.5,
              )
              .from(
                item.querySelector("[data-text]"),
                { opacity: 0.2 },
                i + 0.3,
              );
          });
        });

        // posts: start as one pile of cards, then get dealt apart
        all("[data-posts]").forEach((group) => {
          const [x, linkedIn] = group.querySelectorAll("article");
          onScroll(group, "clamp(top 90%)", "clamp(top 30%)")
            .from(x!, { xPercent: 52, rotate: -9 })
            .from(linkedIn!, { xPercent: -52, rotate: 7 }, 0);
        });
      },
    );

    return () => media.revert();
  }, []);

  return null;
}
