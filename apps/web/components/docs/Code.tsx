"use client";

import { useState } from "react";

// A box of commands with a copy button.
export function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-border bg-[#111111] p-4">
      <pre className="min-w-0 flex-1 text-[13px] leading-loose wrap-anywhere whitespace-pre-wrap text-sky">
        <code>{children}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 cursor-pointer rounded-full bg-[#1e1e1e] px-3 py-1.5 text-xs transition-transform active:scale-95"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
