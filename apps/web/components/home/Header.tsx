import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { github } from "./shared";

// The bar at the top. Full width glass: only a blur, no border or fill.
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-[clamp(16px,5vw,64px)] py-2 backdrop-blur-[14px] sm:py-2.5">
      <Link className="flex min-h-11 items-center gap-2 font-display text-[22px] sm:text-2xl" href="/">
        <Image src={logo} alt="" className="size-7 sm:size-8" priority />
        shipshot
      </Link>
      <nav className="flex gap-4 sm:gap-6">
        <Link className="flex min-h-11 items-center text-[13px] sm:text-sm" href="/docs">
          Docs
        </Link>
        <Link className="flex min-h-11 items-center text-[13px] sm:text-sm" href="/contact">
          Contact
        </Link>
        <a className="flex min-h-11 items-center text-[13px] sm:text-sm" href={github}>
          GitHub
        </a>
      </nav>
    </header>
  );
}
