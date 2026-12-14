"use client";

import { useEffect, useRef, useState } from "react";
import { scenes } from "./Scenes";

const steps = [
  ["You ask", "One sentence to your coding agent."],
  ["It reads the change", "Committed or not. Secrets are taken out."],
  ["It takes pictures", "Before and after, of the part that changed."],
  ["Your agent writes", "For X, LinkedIn or both. No extra API key."],
  ["You post", "Copy it from the preview page."],
];

const stage =
  "grid place-items-center overflow-hidden rounded-3xl bg-linear-to-b from-light to-blue p-4 sm:p-8";

// The steps scroll past while the picture beside them changes. On small screens
// each step has its own picture, which plays when you reach it.
export function Story() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<boolean[]>([]);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  // the active step is the one crossing the middle of the screen
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = items.current.indexOf(entry.target as HTMLLIElement);
          setActive(i);
          setSeen((old) => Object.assign([...old], { [i]: true }));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((item) => watcher.observe(item!));
    return () => watcher.disconnect();
  }, []);

  const Scene = scenes[active]!;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <ol className="flex min-w-0 flex-col gap-12 lg:gap-0">
        {steps.map(([name, what], i) => {
          const Small = scenes[i]!;
          return (
            <li
              key={name}
              ref={(el) => {
                items.current[i] = el;
              }}
              className={`flex flex-col justify-center transition-opacity duration-500 lg:min-h-[62vh] ${i === active ? "" : "lg:opacity-30"}`}
            >
              <span className="font-display text-6xl leading-none text-sky">{i + 1}</span>
              <h3 className="mt-2 font-display text-4xl leading-none">{name}</h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-mute">{what}</p>
              <div className={`${stage} mt-5 min-h-[340px] lg:hidden`} aria-hidden>
                {seen[i] && <Small />}
              </div>
            </li>
          );
        })}
      </ol>

      {/* big screens: one stage that stays put */}
      <div className="max-lg:hidden" aria-hidden>
        <div className={`${stage} sticky top-[calc(50vh-230px)] h-[460px]`}>
          {/* a new key starts the scene again */}
          <Scene key={active} />
        </div>
      </div>
    </div>
  );
}
