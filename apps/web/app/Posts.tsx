import Image from "next/image";
import after from "../public/after.png";
import avatar from "../public/avatar.png";
import before from "../public/before.png";
import { Tabs } from "./Tabs";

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

function XPost() {
  return (
    <article className="rounded-2xl border border-[#2f3336] bg-black p-3 lg:p-4 text-[#e7e9ea]">
      <header className="flex items-center gap-3">
        <Image src={avatar} alt="" className="size-10 rounded-full" />
        <p className="min-w-0 leading-tight">
          <span className="block text-[15px] font-bold">Siddharth Reddy</span>
          <span className="text-sm text-[#71767b]">@siddreddy007 · 2h</span>
        </p>
        {/* the X logo */}
        <svg viewBox="0 0 24 24" className="ml-auto size-5 fill-current" aria-label="X">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L8.3 3.900H6.5L17.8 20Z" />
        </svg>
      </header>

      <p className="mt-3 text-[15px] leading-normal">
        spent way too long picking colours for the shipshot homepage today lol.
        think i&apos;m done. maybe.
      </p>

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

function LinkedInPost() {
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
        <p>
          Worked on the shipshot homepage today. Mostly buttons, the footer, and
          me changing the colours again and again.
        </p>
        <p className="mt-2">
          Still not finished, but I like it a lot more than yesterday. Screenshots
          below if you want to see.
        </p>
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
  return (
    <div data-posts className="w-full">
      <Tabs
        labels={["X", "LinkedIn"]}
        seconds={3} // so both posts show while the Post tab is open
        barClass="md:hidden"
        stackClass="max-md:col-start-1 max-md:row-start-1"
        hideClass="max-md:invisible"
        className="grid w-full items-start gap-4 md:grid-cols-2"
      >
        <XPost />
        <LinkedInPost />
      </Tabs>
    </div>
  );
}
