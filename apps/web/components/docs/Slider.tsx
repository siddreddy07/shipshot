"use client";

import { useState } from "react";

function Signoff({ after }: { after?: boolean }) {
  return (
    <p className="font-display text-[clamp(19px,4.4vw,34px)] whitespace-nowrap">
      Made with{" "}
      <span role="img" aria-label="love" className="text-sky">
        {"\u2665\uFE0E"}
      </span>{" "}
      by{" "}
      <span className="relative inline-block">
        Siddharth
        {after ? (
          <svg
            viewBox="0 0 100 12"
            preserveAspectRatio="none"
            aria-hidden
            className="absolute -bottom-1.5 left-0 h-2.5 w-full fill-none stroke-sky"
          >
            <path d="M2 7C22 2 44 11 66 6C80 3 92 4 98 6" strokeWidth="3" strokeLinecap="round" />
          </svg>
        ) : (
          <span className="absolute bottom-0 left-0 h-px w-1/3 bg-ink" />
        )}
      </span>
      .
    </p>
  );
}

const label = "absolute bottom-3 rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper";

// A before and after you can drag, redrawn from a real change to this website.
export function Slider() {
  const [at, setAt] = useState(66);

  return (
    <div className="rounded-3xl bg-linear-to-b from-light to-blue p-3 sm:p-6">
      <div className="relative h-44 overflow-hidden rounded-2xl bg-paper select-none has-focus-visible:outline-3 has-focus-visible:outline-ink sm:h-56">
        <div className="absolute inset-0 grid place-items-center">
          <Signoff after />
        </div>
        {/* the old one lies on top and is cut off at the handle */}
        <div
          className="absolute inset-0 grid place-items-center bg-paper"
          style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}
        >
          <Signoff />
        </div>
        <span className={`${label} left-3`}>Before</span>
        <span className={`${label} right-3`}>After</span>
        <span className="absolute inset-y-0 w-0.5 bg-sky" style={{ left: `${at}%` }}>
          <span className="absolute top-3 left-1/2 size-4 -translate-x-1/2 rounded-full bg-sky" />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          onChange={(event) => setAt(Number(event.target.value))}
          aria-label="Drag to compare before and after"
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
