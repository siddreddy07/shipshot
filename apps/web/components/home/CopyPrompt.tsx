"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { installPrompt } from "@/lib/install";
import { GradientBorder } from "./GradientBorder";

const agents = [
  ["Claude Code", "claude"],
  ["Codex", "codex"],
  ["OpenCode", "opencode"],
  ["Kimi Code", "kimi"],
];

// The agents it works with on the left, one button on the right that copies the
// whole setup as a prompt.
export function CopyPrompt() {
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");

  async function copy() {
    try {
      await navigator.clipboard.writeText(installPrompt);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("ready"), 2500);
  }

  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col items-center gap-2.5 sm:gap-3">
      {/* liquid glass, with the flowing border and a soft glow behind it */}
      <div className="relative flex w-fit max-w-full items-center justify-between gap-3 rounded-full bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-10px_18px_rgba(143,179,209,0.14),0_0_34px_rgba(143,179,209,0.35),0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-200 py-1.5 pr-1.5 pl-2.5 sm:w-full sm:py-2 sm:pr-2 sm:pl-4">
        <GradientBorder />
        <div className="flex items-center gap-2.5">
          <ul aria-label="Works with" className="flex -space-x-1.5">
            {agents.map(([name, logo]) => (
              <li
                key={name}
                title={name}
                className="grid size-7 place-items-center rounded-full border-2 sm:size-9 border-[#1b2127] bg-light"
              >
                <Image src={`/logos/${logo}.svg`} alt={name!} width={20} height={20} unoptimized className="size-3.5 sm:size-5" />
              </li>
            ))}
          </ul>
          <span className="text-sm text-mute max-sm:hidden">and more</span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="relative flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-linear-to-b from-light to-sky px-4 py-2.5 text-[13px] font-medium whitespace-nowrap text-paper transition-transform hover:-translate-y-0.5 active:scale-[0.97] sm:gap-2 sm:px-6 sm:py-3 sm:text-[15px]"
        >
          {state === "copied" ? (
            <CheckIcon aria-hidden className="size-4" />
          ) : (
            <CopyIcon aria-hidden className="size-4" />
          )}
          {state === "copied" ? "Copied" : "Copy AI prompt"}
        </button>
      </div>
      <p role="status" className="text-xs text-balance text-mute sm:text-sm">
        {state === "failed" ? (
          <>
            Your browser blocked copying.{" "}
            <a className="underline underline-offset-4" href="/install.md">
              Open the prompt
            </a>{" "}
            and copy it from there.
          </>
        ) : (
          <>
            Paste it into your coding agent and it installs shipshot for you.{" "}
            <a className="underline underline-offset-4 hover:text-ink" href="/docs#install">
              Or do it yourself
            </a>
          </>
        )}
      </p>
    </div>
  );
}
