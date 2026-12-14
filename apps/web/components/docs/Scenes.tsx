import Image from "next/image";
import after from "@/public/after.png";
import { Typed } from "./Typed";

// The little pictures of each step in "How it works". Each one plays from the
// start every time it appears.

const window_ =
  "w-full max-w-[420px] min-w-0 rounded-2xl bg-paper p-5 text-left text-[13px] leading-relaxed shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65)]";
const later = (ms: number) => ({ animationDelay: `${ms}ms` });
const appear = "motion-safe:animate-tab [animation-fill-mode:both]";

function Ask() {
  return (
    <div className={window_}>
      <p className="text-mute">Claude Code · tinylist</p>
      <p className="mt-6 rounded-xl border border-white/15 px-4 py-3 text-sm">
        <span className="mr-2 text-sky">&gt;</span>
        <Typed text="use shipshot and write my post" delay={300} speed={60} />
      </p>
      <p className={`mt-4 text-mute ${appear}`} style={later(2400)}>
        Calling shipshot…
      </p>
    </div>
  );
}

function Diff() {
  const lines = [
    ["", "app/list/page.tsx"],
    ["-", "<List items={items} />"],
    ["+", "<List items={items} draggable />"],
    ["+", "onReorder={saveOrder}"],
    ["+", 'const key = "[hidden]"'],
  ];
  return (
    <div className={`${window_} font-mono`}>
      {lines.map(([sign, line], i) => (
        <p
          key={i}
          style={later(200 + i * 350)}
          className={`rounded px-2 py-0.5 wrap-anywhere ${appear} ${sign === "+" ? "bg-[#12261a] text-[#7fd18b]" : sign === "-" ? "bg-[#2a1517] text-[#e08a8a]" : "text-mute"}`}
        >
          {sign} {line}
        </p>
      ))}
      <p className={`mt-4 font-sans text-mute ${appear}`} style={later(2200)}>
        The key never reaches your agent.
      </p>
    </div>
  );
}

function Shoot() {
  return (
    <div className="w-full max-w-[420px] min-w-0">
      <div className="relative overflow-hidden rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65)]">
        <Image src={after} alt="" />
        {/* a line reads down the page, then a frame locks on the change */}
        <span className="absolute inset-x-0 top-0 h-0.5 bg-sky motion-safe:animate-scan motion-reduce:hidden" />
        <span
          className={`absolute top-[68%] left-[37%] h-[12%] w-[26%] rounded-md border-2 border-sky shadow-[0_0_0_999px_rgba(0,0,0,0.45)] ${appear}`}
          style={later(1700)}
        />
      </div>
      <p
        className={`mx-auto mt-4 w-fit rounded-full bg-paper px-4 py-2 text-xs ${appear}`}
        style={later(2100)}
      >
        before · after · compare · GIF
      </p>
    </div>
  );
}

function Write() {
  return (
    <div className={window_}>
      <p className="flex gap-2">
        {["day", "wonder", "story"].map((style, i) => (
          <span
            key={style}
            className={`rounded-full px-3 py-1 text-xs ${i === 0 ? "bg-ink text-paper" : "text-mute"}`}
          >
            {style}
          </span>
        ))}
      </p>
      <p className="mt-5 font-display text-2xl leading-snug">
        <Typed
          text="day 14 of building tinylist: added drag to reorder. you can move stuff around now"
          delay={300}
          speed={30}
        />
      </p>
    </div>
  );
}

function Post() {
  return (
    <div className={window_}>
      <p className="text-mute">preview.html</p>
      <div className="mt-4 flex flex-col gap-2">
        {["X", "LinkedIn"].map((place, i) => (
          <p
            key={place}
            style={later(300 + i * 300)}
            className={`flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm ${appear}`}
          >
            {place} post
            <span className="rounded-full bg-[#1e1e1e] px-3 py-1 text-xs">Copy</span>
          </p>
        ))}
      </div>
      <p className={`mt-4 text-sky ${appear}`} style={later(1400)}>
        Copied ✓ Now paste it and post.
      </p>
    </div>
  );
}

export const scenes = [Ask, Diff, Shoot, Write, Post];
