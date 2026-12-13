"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import after from "../public/after.png";
import before from "../public/before.png";

const shots = [
  { image: before, label: "Before" },
  { image: after, label: "After" },
];

// The two screenshots softly fade into each other, over and over.
export function Compare() {
  const [shown, setShown] = useState(0); // 0 = before, 1 = after

  useEffect(() => {
    const timer = setInterval(() => setShown((n) => (n + 1) % 2), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto aspect-video max-w-[880px] overflow-hidden rounded-xl bg-paper shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)]">
      {shots.map(({ image, label }, i) => (
        <figure
          key={label}
          aria-hidden={i !== shown}
          className={`absolute inset-0 transition-[opacity,filter,scale] duration-[1400ms] ease-in-out motion-reduce:transition-none ${
            i === shown
              ? "blur-none scale-100 opacity-100"
              : "scale-[1.02] opacity-0 blur-md"
          }`}
        >
          <Image
            src={image}
            alt={`The shipshot homepage ${label.toLowerCase()} a change`}
            className="h-full w-full"
            priority
          />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper sm:bottom-4 sm:left-4 sm:text-sm">
            {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
