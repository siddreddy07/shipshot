import { github } from "./shared";

// The bar at the top. Full width glass: only a blur, no border or fill.
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-[clamp(20px,5vw,64px)] py-3.5 backdrop-blur-[14px]">
      <span className="font-display text-2xl">shipshot</span>
      <a className="py-2 text-sm" href={github}>
        GitHub
      </a>
    </header>
  );
}
