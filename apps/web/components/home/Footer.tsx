import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { Signature } from "./Signature";
import { Words } from "./Words";
import { github, wrap } from "./shared";

// The bottom of the page.
export function Footer() {
  return (
    <footer className={`${wrap} px-2 py-7 lg:py-10`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Image src={logo} alt="" className="size-10" />
          <p>
            <span className="block font-display text-2xl">shipshot</span>
            <span className="text-sm text-mute">Build it. Snap it. Post it.</span>
          </p>
        </div>
        <nav className="flex gap-5 text-sm [&>a]:flex [&>a]:min-h-11 [&>a]:items-center">
          <Link href="/docs">Docs</Link>
          <Link href="/contact">Contact</Link>
          <a href={github}>GitHub</a>
        </nav>
      </div>

      <div className="mt-5 border-t border-[#262626] pt-5 text-center lg:mt-8 lg:pt-8">
        {/* on small screens the name gets its own line, a bit bigger */}
        <p data-signoff className="font-display text-2xl">
          <Words text="Made with" />
          {/* the second mark keeps it a plain heart, not an emoji */}
          <span role="img" aria-label="love" className="text-sky">
            <Words text={"\u2665\uFE0E"} />
          </span>
          <Words text="by" />
          <span className="max-lg:mt-1 max-lg:block max-lg:text-4xl">
            <Signature />.
          </span>
        </p>
        <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-relaxed text-mute">
          shipshot is free, open source and new. If something breaks, tell us on the{" "}
          <Link className="underline underline-offset-4 hover:text-ink" href="/contact">
            contact page
          </Link>
          . Posts shown here are examples.
        </p>
        <p className="mt-2 text-sm text-mute">© {new Date().getFullYear()} Siddharth Reddy</p>
      </div>
    </footer>
  );
}
