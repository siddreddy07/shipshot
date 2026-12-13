"use client";

import { useEffect, useState } from "react";

const steps = [
  {
    title: "Get it",
    say: "Copy shipshot to your computer.",
    code: "git clone https://github.com/siddreddy07/shipshot\ncd shipshot",
  },
  {
    title: "Set it up",
    say: "You only do this once.",
    code: "pnpm install\npnpm --filter @shipshot/core exec playwright install chromium",
  },
  {
    title: "Ship",
    say: "Run it in your project, while your app is running.",
    code: "node path/to/shipshot/packages/core/src/index.ts",
  },
];

// A small terminal that types each step, then moves on to the next one.
export function Setup() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0); // letters shown so far
  const [auto, setAuto] = useState(true); // stops when you pick a step
  const [copied, setCopied] = useState(false);

  const { say, code } = steps[step]!;
  const done = typed >= code.length;

  function show(index: number) {
    setStep(index);
    setTyped(0);
    setCopied(false);
  }

  useEffect(() => {
    // type a few more letters
    if (!done) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timer = setTimeout(() => setTyped(calm ? code.length : typed + 2), 30);
      return () => clearTimeout(timer);
    }

    // finished typing: wait a moment, then go to the next step
    if (auto) {
      const timer = setTimeout(() => show((step + 1) % steps.length), 2600);
      return () => clearTimeout(timer);
    }
  }, [typed, done, auto, step, code]);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setAuto(false); // don't change the step right after copying
  }

  return (
    <div className="min-w-0 rounded-2xl bg-paper p-5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] sm:p-6">
      {/* one button per step, with a line that fills as you go */}
      <div className="grid grid-cols-3 gap-2">
        {steps.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={i === step}
            onClick={() => {
              setAuto(false);
              show(i);
            }}
            className={`cursor-pointer text-left text-sm font-medium transition-colors ${i === step ? "text-ink" : "text-mute hover:text-ink"}`}
          >
            <span
              className={`mb-3 block h-0.5 rounded-full transition-colors duration-500 ${i <= step ? "bg-sky" : "bg-[#262626]"}`}
            />
            {item.title}
          </button>
        ))}
      </div>

      <p className="mt-6 font-display text-[clamp(22px,2.6vw,30px)] leading-tight">
        {say}
      </p>

      {/* fixed height, so the page does not jump between steps */}
      <pre className="mt-4 min-h-28 text-[13px] leading-loose wrap-anywhere whitespace-pre-wrap text-sky">
        <code>
          {code.slice(0, typed)}
          <span className="animate-pulse text-ink">▍</span>
        </code>
      </pre>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={copy}
          className="cursor-pointer rounded-full bg-[#1e1e1e] px-4 py-2 text-sm transition-transform active:scale-95"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
    </div>
  );
}
