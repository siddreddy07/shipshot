"use client";

import Image from "next/image";
import {
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import after from "@/public/after.png";
import avatar from "@/public/avatar.png";
import before from "@/public/before.png";
import { GradientBorder } from "./GradientBorder";
import { TabContext } from "./Tabs";

// The same day of work, written five ways. "name" is the value in .shipshot.json.
const styles = [
  {
    name: "day",
    about: "A build diary: the day number, then what changed.",
    x: "day 5 of building shipshot: it shows you the post before you post it now",
    linkedin:
      "day 5 of building shipshot.\n\nadded a preview page. you see the post like it would look, pictures and all. then you copy it.",
  },
  {
    name: "wonder",
    about: "Opens with a question, then what you built for it.",
    x: "ever ship something and then just stare at the empty post box? i made the post write itself from my code changes",
    linkedin:
      "ever finish something and have no idea what to say about it?\n\nthat was me every time. so shipshot reads the changes and drafts it. i fix the words and post.",
  },
  {
    name: "story",
    about: "What went wrong or surprised you, and what you did.",
    x: "changed only the footer and got a picture of the whole page. useless. now it crops to the bit that changed",
    linkedin:
      "i changed one line in the footer and the before/after was the entire page. you couldn't spot it.\n\nnow it only shows the part that changed.",
  },
  {
    name: "before-after",
    about: "How it was, how it is now. Nothing else.",
    x: "before: screenshot, crop, open paint, repeat. now: i ask and the pictures are just there",
    linkedin:
      "before: take screenshots by hand, crop them, forget which one is old.\n\nnow: ask once, get before, after and a gif.",
  },
  {
    name: "list",
    about: "Everything you shipped, one short line each.",
    x: "shipped today:\n- five post styles\n- a preview page\n- secrets get hidden",
    linkedin:
      "shipped today:\n- five post styles to pick from\n- a preview for x and linkedin\n- keys and emails get hidden before the ai sees them",
  },
];

// where each popover lines up, so none runs off the edge
const sides = ["left-0", "left-0", "left-1/2 -translate-x-1/2", "right-0", "right-0"];

// is the screen this narrow right now?
function useMedia(query: string) {
  return useSyncExternalStore(
    (changed) => {
      const media = matchMedia(query);
      media.addEventListener("change", changed);
      return () => media.removeEventListener("change", changed);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

// The post text, typed out letter by letter. All the styles sit on top of each
// other (only one visible), so the card keeps the height of the longest.
function Typed(props: { site: "x" | "linkedin"; on: number; run: number }) {
  const { site, on, run } = props;
  return (
    <div className="grid whitespace-pre-line">
      {styles.map((style, i) => (
        <p
          key={style.name}
          className={`col-start-1 row-start-1 ${i === on ? "" : "invisible"}`}
        >
          {i !== on
            ? style[site]
            : [...style[site]].map((letter, n) => (
                <span
                  key={`${run}-${n}`}
                  className="motion-safe:animate-type"
                  style={{ animationDelay: `${n * 22}ms` }}
                >
                  {letter}
                </span>
              ))}
        </p>
      ))}
    </div>
  );
}

const shots = [
  { image: before, label: "Before" },
  { image: after, label: "After" },
];

// The two screenshots side by side, the way both sites show two images.
function Shots({ className }: { className: string }) {
  return (
    <div className={`grid grid-cols-2 gap-0.5 overflow-hidden ${className}`}>
      {shots.map(({ image, label }) => (
        <figure key={label} className="relative bg-paper">
          <Image
            src={image}
            alt={`The homepage ${label.toLowerCase()}`}
            className="aspect-4/3 h-full w-full object-cover"
          />
          <figcaption className="absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-bold text-white">
            {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

// A small line icon. "path" is the drawing inside it.
function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}

const icons = {
  comment: "M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.4A8.4 8.4 0 1 1 21 11.5Z",
  repost: "M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3",
  heart: "M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.500C21 14.5 12 20 12 20Z",
  share: "M12 15V3m0 0L7 8m5-5 5 5M4 14v6h16v-6",
  like: "M7 11v9H4v-9h3Zm0 0 4-8c2 0 3 1 2.500 3L13 9h6a2 2 0 0 1 2 2.400l-1.5 7A2 2 0 0 1 17.500 20H7",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z",
};

function XLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-label="X">
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L8.3 3.900H6.5L17.8 20Z" />
    </svg>
  );
}

function XPost({ on, run }: { on: number; run: number }) {
  return (
    <article className="rounded-2xl border border-[#2f3336] bg-black p-3 lg:p-4 text-[#e7e9ea]">
      <header className="flex items-center gap-3">
        <Image src={avatar} alt="" className="size-10 rounded-full" />
        <p className="min-w-0 leading-tight">
          <span className="block text-[15px] font-bold">Siddharth Reddy</span>
          <span className="text-sm text-[#71767b]">@siddreddy007 · 2h</span>
        </p>
        <XLogo className="ml-auto size-5" />
      </header>

      <div className="mt-3 text-[15px] leading-normal">
        <Typed site="x" on={on} run={run} />
      </div>

      <Shots className="mt-3 rounded-2xl border border-[#2f3336]" />

      <footer className="mt-3 flex justify-between px-1 text-[#71767b]">
        <Icon path={icons.comment} />
        <Icon path={icons.repost} />
        <Icon path={icons.heart} />
        <Icon path={icons.share} />
      </footer>
    </article>
  );
}

function LinkedInPost({ on, run }: { on: number; run: number }) {
  return (
    <article className="overflow-hidden rounded-lg bg-white text-[#191919]">
      <header className="flex items-center gap-3 px-3 pt-3 lg:px-4 lg:pt-4">
        <Image src={avatar} alt="" className="size-12 rounded-full" />
        <p className="min-w-0 leading-tight">
          <span className="block text-sm font-bold">N Siddharth Reddy</span>
          <span className="block text-xs text-black/60">
            Full Stack Developer, Backend &amp; AI
          </span>
          <span className="text-xs text-black/60">2h</span>
        </p>
        {/* the LinkedIn logo */}
        <span
          aria-label="LinkedIn"
          className="ml-auto grid size-6 place-items-center self-start rounded bg-[#0a66c2] text-sm leading-none font-bold text-white"
        >
          in
        </span>
      </header>

      <div className="px-3 py-2 text-[13px] leading-normal lg:px-4 lg:py-3 lg:text-sm lg:leading-relaxed">
        <Typed site="linkedin" on={on} run={run} />
      </div>

      <Shots className="" />

      <footer className="flex justify-around py-2.5 text-xs lg:py-3 font-bold text-black/60">
        {(
          [
            ["Like", icons.like],
            ["Comment", icons.comment],
            ["Repost", icons.repost],
            ["Send", icons.send],
          ] as const
        ).map(([label, path]) => (
          <span key={label} className="flex items-center gap-1.5">
            <Icon path={path} />
            {label}
          </span>
        ))}
      </footer>
    </article>
  );
}

export function Posts() {
  // the style, which post shows on a phone (0 X, 1 LinkedIn), and a counter
  // that restarts the timers on every step or tap
  const [{ on, site, run }, setStep] = useState({ on: 0, site: 0, run: 0 });
  const go = (on: number, site: number) =>
    setStep((step) => ({ on, site, run: step.run + 1 }));
  const tab = useContext(TabContext); // the Build / Pictures / Post tabs
  const phone = useMedia("(max-width: 767px)"); // one post at a time
  const small = useMedia("(max-width: 1023px)"); // one step card at a time
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // only move on while the posts are on screen
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) =>
      setSeen(Boolean(entry?.isIntersecting)),
    );
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);

  // opening the Post tab starts from the first style again
  const [tabRun, setTabRun] = useState(tab.run);
  if (tab.run !== tabRun) {
    setTabRun(tab.run);
    go(0, 0);
  }

  // the Post tab's border shows how far through the styles we are
  const { active, report } = tab;
  useEffect(() => {
    if (active) report((on + (phone ? site / 2 : 0)) / styles.length);
  }, [active, report, on, site, phone, run]);

  const playing = seen && (!small || active);

  // the next style, and after the last one the next tab
  function advance() {
    go((on + 1) % styles.length, 0);
    if (small && on === styles.length - 1) tab.next();
  }

  return (
    <div ref={box} data-posts className="w-full">
      {/* pick a style: the one playing gets circled by hand */}
      <div className="group/styles relative z-20 mb-5 flex justify-center gap-1 sm:gap-4">
        {styles.map((style, i) => (
          <span key={style.name} className="group relative grid">
            <button
              type="button"
              aria-describedby={`about-${style.name}`}
              aria-pressed={i === on}
              onClick={() => go(i, 0)}
              className={`relative cursor-pointer px-1.5 py-2.5 text-[11px] whitespace-nowrap transition-colors duration-300 sm:px-3 sm:text-sm ${i === on ? "font-bold text-ink" : "text-mute hover:text-ink"}`}
            >
              <span className="relative">{style.name}</span>
              {/* a marker circles the style; when the loop closes, the next one */}
              {i === on && (
                <svg
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                  aria-hidden
                  className="pointer-events-none absolute -inset-x-1 inset-y-0 h-full w-[calc(100%+8px)] overflow-visible fill-none stroke-sky"
                >
                  <path
                    key={run}
                    d="M16 8C38 0 86 2 96 17C104 32 74 39 46 38C18 37 0 31 3 20C6 9 34 3 72 7"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    // on a phone the X / LinkedIn ring below is in charge
                    onAnimationEnd={phone ? undefined : advance}
                    style={{ animationDelay: phone ? `${site * -4}s` : "0s" }}
                    className={`group-hover/styles:[animation-play-state:paused]! ${playing ? "motion-safe:animate-draw" : ""}`}
                  />
                </svg>
              )}
            </button>
            {/* what this style is, on hover, keyboard focus or a tap */}
            <span
              role="tooltip"
              id={`about-${style.name}`}
              className={`pointer-events-none invisible absolute top-full z-20 w-52 pt-2.5 font-sans opacity-0 transition-all duration-300 ease-out translate-y-1 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-has-focus-visible:visible group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100 [@media(hover:none)]:group-focus-within:visible [@media(hover:none)]:group-focus-within:opacity-100 [@media(hover:none)]:group-focus-within:animate-peek motion-reduce:transition-none ${sides[i]}`}
            >
              <span className="relative block rounded-2xl bg-[#141a20]/95 px-3.5 py-3 text-left text-[13px] leading-snug text-ink shadow-[0_16px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(143,179,209,0.18)] backdrop-blur-xl">
                <GradientBorder />
                <b className="mb-0.5 block font-mono text-xs text-sky">{style.name}</b>
                {style.about}
              </span>
            </span>
          </span>
        ))}
      </div>

      {/* phones show one post at a time: pick it by its logo */}
      <div className="mb-3 flex justify-center gap-3 md:hidden">
        {["X", "LinkedIn"].map((name, i) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={i === site}
            onClick={() => go(on, i)}
            className={`relative grid size-7 cursor-pointer place-items-center rounded-full text-[11px] font-bold transition-all duration-300 ${i !== site ? "bg-white/[0.06] text-mute" : i === 0 ? "bg-white text-black" : "bg-[#0a66c2] text-white"}`}
          >
            {i === 0 ? <XLogo className="size-3" /> : "in"}
            {/* the ring draws round, then the other post, then the next style */}
            {i === site && (
              <span
                key={run}
                aria-hidden
                onAnimationEnd={() => (site === 0 ? go(on, 1) : advance())}
                style={{
                  animationDuration: "4s",
                  mask: "conic-gradient(#000 var(--turn), transparent 0)",
                }}
                className={`absolute -inset-[3px] rounded-full border-[1.5px] border-sky ${playing && phone ? "motion-safe:animate-sweep" : ""}`}
              />
            )}
          </button>
        ))}
      </div>

      <div className="grid w-full items-start gap-4 md:grid-cols-2">
        {[
          <XPost key="x" on={on} run={run} />,
          <LinkedInPost key="in" on={on} run={run} />,
        ].map((post, i) => (
          <div
            key={i}
            className={`min-w-0 max-md:col-start-1 max-md:row-start-1 ${i === site ? "max-md:motion-safe:animate-tab" : "max-md:invisible"}`}
          >
            {post}
          </div>
        ))}
      </div>
    </div>
  );
}
