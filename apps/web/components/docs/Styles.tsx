"use client";

import { useState } from "react";
import { Typed } from "./Typed";

const styles = [
  ["day", "A build diary", "day 14 of building tinylist: added drag to reorder. you can move stuff around now"],
  ["wonder", "Opens with a question", "ever ship something and then stare at the empty post box? i made the post write itself from the diff"],
  ["story", "Something that went wrong", "the footer looked fine on my laptop. on my phone it was a mess. fixed it today"],
  ["before-after", "Then and now", "before: you typed the url every run. now: it asks once and remembers"],
  ["list", "What shipped", "shipped today:\n- full page screenshots\n- only the changed bit gets cropped"],
];

// Big style names on the left. Pick one and watch how it sounds.
export function Styles() {
  const [on, setOn] = useState(0);
  const [name, what, example] = styles[on]!;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
      <div className="flex min-w-0 flex-col items-start">
        {styles.map(([style], i) => (
          <button
            key={style}
            type="button"
            aria-pressed={i === on}
            onClick={() => setOn(i)}
            onMouseEnter={() => setOn(i)}
            className={`cursor-pointer font-display text-[clamp(40px,7vw,64px)] leading-[1.1] transition-[color,translate] duration-300 motion-reduce:transition-none ${i === on ? "translate-x-3 text-ink" : "text-[#4a4a4a] hover:text-mute"}`}
          >
            {style}
          </button>
        ))}
      </div>

      <figure className="flex min-h-[300px] min-w-0 flex-col justify-between gap-6 rounded-3xl bg-linear-to-b from-light to-blue p-6 text-paper sm:p-10">
        <blockquote
          key={name}
          className="font-display text-[clamp(26px,3.4vw,40px)] leading-[1.15] whitespace-pre-line"
        >
          <Typed text={example!} speed={18} />
        </blockquote>
        <figcaption className="text-sm font-medium">
          {what}. Set <code>&quot;postStyle&quot;: &quot;{name}&quot;</code>
        </figcaption>
      </figure>
    </div>
  );
}
