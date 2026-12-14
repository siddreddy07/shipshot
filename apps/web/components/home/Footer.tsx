import { Signature } from "./Signature";
import { github, wrap } from "./shared";

// The bottom of the page.
export function Footer() {
  return (
    <footer data-section className={`${wrap} px-2 py-7 lg:py-10`}>
      <div className="flex items-center justify-between">
        <p>
          <span className="block font-display text-2xl">shipshot</span>
          <span className="text-sm text-mute">
            Build it. Snap it. Post it.
          </span>
        </p>
        <a className="text-sm" href={github}>
          GitHub
        </a>
      </div>

      <div className="mt-5 border-t border-[#262626] pt-5 text-center lg:mt-8 lg:pt-8">
        <p data-signoff className="font-display text-2xl">
          Made with creativity by <Signature />.
        </p>
        <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-relaxed text-mute">
          Disclaimer: shipshot is still being built, including its MCP server.
          The sample posts on this page were written by hand.
        </p>
        <p className="mt-2 text-sm text-mute">© {new Date().getFullYear()} Siddharth Reddy</p>
      </div>
    </footer>
  );
}
