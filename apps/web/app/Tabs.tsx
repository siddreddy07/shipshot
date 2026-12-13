"use client";

import { Children, useEffect, useRef, useState } from "react";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { GradientBorder } from "./GradientBorder";

type Props = {
  labels: string[];
  seconds: number; // how long each tab stays
  children: React.ReactNode;
  className: string; // the grid around the panels
  barClass: string; // hides the buttons on big screens
  stackClass: string; // puts the panels on top of each other on small screens
  hideClass: string; // hides a panel on small screens only
  panelClasses?: string[]; // extra classes for each panel
};

// On small screens: one panel at a time, so there is less to scroll. The tabs
// move on by themselves. On big screens the buttons disappear and all show.
export function Tabs(props: Props) {
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // only count time while the tabs are on screen
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) =>
      setSeen(Boolean(entry?.isIntersecting)),
    );
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={box} className="w-full min-w-0">
      <div className={`relative mx-auto mb-2 w-fit ${props.barClass}`}>
        {/* soft light behind the bar, so there is something to see through it */}
        <span
          aria-hidden
          className="animate-gradient absolute -inset-x-3 -inset-y-1 rounded-full bg-linear-to-r from-blue via-light/60 to-blue bg-size-[300%_100%] opacity-60 blur-lg"
        />

        <div className="relative grid auto-cols-fr grid-flow-col rounded-full border border-white/15 bg-white/[0.06] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-8px_14px_rgba(255,255,255,0.05),0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-200">
          {/* the glass drop: it slides to the open tab with a little bounce */}
          <span
            aria-hidden
            className="absolute inset-y-1 left-1 rounded-full bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),inset_0_-6px_10px_rgba(143,179,209,0.3),0_0_14px_rgba(143,179,209,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.45,0.64,1)] motion-reduce:transition-none"
            style={{
              width: `calc((100% - 8px) / ${props.labels.length})`,
              transform: `translateX(${on * 100}%)`,
            }}
          >
            {/* the same gradient, faint, on the part not drawn yet */}
            <span className="absolute inset-0 rounded-[inherit] opacity-40">
              <GradientBorder />
            </span>
            {/* its border draws round, then the next tab opens. The timer is
                this animation. A tab inside a hidden panel waits. */}
            <span
              key={on}
              onAnimationEnd={() => setOn((on + 1) % props.labels.length)}
              style={{
                animationDuration: `${props.seconds}s`,
                mask: "conic-gradient(#000 var(--turn), transparent 0)",
              }}
              className={`absolute inset-0 rounded-[inherit] in-data-off:animate-none ${seen ? "motion-safe:animate-sweep" : ""}`}
            >
              <GradientBorder />
            </span>
          </span>

          {props.labels.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === on}
              onClick={() => setOn(i)}
              className={`relative h-8 cursor-pointer rounded-full px-4 text-xs font-medium transition-colors duration-300 ${i === on ? "text-ink" : "text-ink/60"}`}
            >
              {i !== on && label}
              {i === on && (
                <AnimatedGradientText
                  colorFrom="var(--light)"
                  colorTo="var(--sky)"
                >
                  {label}
                </AnimatedGradientText>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* stacked panels keep the height of the tallest, so nothing jumps */}
      <div className={props.className}>
        {Children.map(props.children, (panel, i) => (
          <div
            data-off={i === on ? undefined : true}
            className={`grid min-w-0 ${props.stackClass} ${props.panelClasses?.[i] ?? ""} ${i === on ? "motion-safe:animate-tab" : props.hideClass}`}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
