"use client";

import { useEffect, useRef, useState } from "react";
import { commands, installPrompt } from "@/lib/install";

const steps = [
  {
    title: "Copy",
    say: "Copy the setup prompt.",
    code: "Install shipshot for me. It is a free MCP server that takes before and after pictures of what I changed…",
    copy: installPrompt,
  },
  {
    title: "Paste",
    say: "Paste it into your coding agent. It does the rest.",
    code: "npx -y -p shipshot@latest …\n" + commands.claude,
    copy: installPrompt,
  },
  {
    title: "Ask",
    say: "Restart your agent, start your app and ask.",
    code: "use shipshot and write my post",
    copy: "use shipshot and write my post",
  },
];

// Three setup steps that play in a loop. Click one to jump to it.
export function Setup() {
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // wait until the box is on screen, so the first command isn't typed unseen
  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => entry?.isIntersecting && setSeen(true),
      { threshold: 0.6 },
    );
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);

  function show(next: number) {
    setStep(next);
    setCopied(false);
  }

  async function copy() {
    await navigator.clipboard.writeText(steps[step]!.copy);
    setCopied(true);
  }

  return (
    <div
      ref={box}
      className="min-w-0 rounded-2xl bg-paper p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] sm:p-6">
      <div className="grid grid-cols-3 gap-1.5">
        {steps.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={i === step}
            onClick={() => show(i)}
            className={`cursor-pointer text-left text-sm font-medium transition-colors duration-300 ${i === step ? "text-ink" : "text-mute hover:text-ink"}`}
          >
            <span className="mb-3 block h-0.5 overflow-hidden rounded-full bg-[#262626]">
              {/* when the current line is full, go to the next step */}
              {i <= step && (
                <span
                  onAnimationEnd={() => show((step + 1) % steps.length)}
                  className={`block h-full origin-left bg-sky ${i === step ? (seen ? "motion-safe:animate-step" : "motion-safe:scale-x-0") : ""}`}
                />
              )}
            </span>
            {item.title}
          </button>
        ))}
      </div>

      {/* all three sit in the same spot, so the height never jumps */}
      <div className="mt-6 grid">
        {steps.map((item, i) => (
          <div
            key={item.title}
            aria-hidden={i !== step}
            className={`col-start-1 row-start-1 min-w-0 transition-[opacity,translate,visibility] duration-500 ease-out motion-reduce:transition-none ${i === step ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
          >
            <p className="font-display text-[clamp(22px,2.6vw,30px)] leading-tight">
              {item.say}
            </p>
            <pre className="mt-4 text-[13px] leading-loose wrap-anywhere whitespace-pre-wrap text-sky">
              <code>
                {[...item.code].map((letter, n) => (
                  <span
                    key={n}
                    className={
                      seen && i === step
                        ? "motion-safe:animate-type"
                        : "motion-safe:opacity-0"
                    }
                    style={{ animationDelay: `${300 + n * 22}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={copy}
          className="cursor-pointer rounded-full bg-[#1e1e1e] px-4 py-2 text-sm transition-transform active:scale-95"
        >
          {copied ? "Copied ✓" : step === 2 ? "Copy" : "Copy prompt"}
        </button>
      </div>
    </div>
  );
}
