"use client";

import Image from "next/image";
import { useState } from "react";
import after from "@/public/after.png";
import before from "@/public/before.png";
import { wrap } from "@/components/home/shared";
import { QuickConnect } from "./QuickConnect";
import { Typed } from "./Typed";

const post =
  "day 5 of building shipshot: it shows you the post before you post it now";
const views = ["Before", "After", "Compare"] as const;

const enter = "motion-safe:animate-tab [animation-fill-mode:both]";

function Picture({ image, label }: { image: typeof before; label: string }) {
  return (
    <figure className="relative min-w-0 overflow-hidden rounded-xl border border-white/10">
      <Image src={image} alt={`The shipshot homepage ${label.toLowerCase()} a change`} priority />
      <figcaption className="absolute bottom-2 left-2 rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-medium text-paper">
        {label}
      </figcaption>
    </figure>
  );
}

// The top of the docs: a huge title, then the preview page you get at the end.
export function Hero() {
  const [view, setView] = useState<(typeof views)[number]>("After");

  return (
    <div className={`${wrap} pt-28 text-center lg:pt-36`}>
      <h1 className="font-display text-[clamp(44px,12.5vw,172px)] leading-[0.88] tracking-tight">
        <span className={`block ${enter}`}>Ask once.</span>
        <span
          className={`block bg-linear-to-b from-light to-blue bg-clip-text pb-[0.1em] text-transparent ${enter}`}
          style={{ animationDelay: "120ms" }}
        >
          Get your post.
        </span>
      </h1>
      <p
        className={`mx-auto mt-4 max-w-[46ch] text-base leading-relaxed text-mute lg:text-lg ${enter}`}
        style={{ animationDelay: "260ms" }}
      >
        shipshot takes the pictures of what you changed, and your coding agent writes the post.
      </p>

      <div className={enter} style={{ animationDelay: "320ms" }}>
        <QuickConnect />
      </div>

      <div
        className={`mt-10 rounded-[28px] bg-linear-to-b from-light to-blue p-3 pb-0 sm:p-8 sm:pb-0 lg:mt-14 lg:px-14 lg:pt-14 ${enter}`}
        style={{ animationDelay: "380ms" }}
      >
        {/* what you ask */}
        <p className="relative z-[1] mx-auto -mb-5 w-fit max-w-full rounded-full border border-white/15 bg-paper px-5 py-3 text-left text-sm shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] sm:text-base">
          <span className="mr-3 text-sky">&gt;</span>
          <Typed text="use shipshot and write my post" delay={900} speed={55} />
        </p>

        {/* what you get */}
        <div className="overflow-hidden rounded-t-2xl bg-paper text-left shadow-[0_-10px_60px_-10px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3 pt-8 sm:pt-3">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full bg-[#2e2e2e] max-sm:hidden" />
            ))}
            <span className="truncate text-xs text-mute sm:ml-3">.shipshot/preview.html</span>
            <span className="ml-auto flex shrink-0 gap-1">
              {views.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={view === name}
                  onClick={() => setView(name)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-xs transition-colors ${view === name ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
                >
                  {name}
                </button>
              ))}
            </span>
          </div>

          <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[5fr_8fr] lg:items-center lg:gap-8 lg:p-8">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-sky font-medium text-paper">
                  S
                </span>
                <span className="text-sm font-medium">Siddharth Reddy</span>
              </div>
              <p className="mt-3 font-display text-2xl leading-snug sm:text-3xl">
                <Typed text={post} delay={2800} speed={32} />
              </p>
              <p className="mt-4 text-xs text-mute">You copy it. Nothing is posted for you.</p>
            </div>

            <div className={`grid min-w-0 gap-2 ${view === "Compare" ? "grid-cols-2" : ""}`}>
              {view !== "After" && <Picture image={before} label="Before" />}
              {view !== "Before" && <Picture image={after} label="After" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
