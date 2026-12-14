import Image from "next/image";
import portfolio from "@/app/og.png";

// The name in the footer. On hover the letters jump up one by one and a
// picture of the portfolio pops up above it.
export function Signature() {
  return (
    <a
      href="https://siddharth-reddy.cv"
      target="_blank"
      rel="noreferrer"
      aria-label="Siddharth, open portfolio"
      className="group relative inline-block whitespace-nowrap"
    >
      {/* the preview card, hidden until hover */}
      <span className="pointer-events-none absolute bottom-full left-1/2 mb-4 w-64 origin-bottom -translate-x-1/2 translate-y-6 scale-50 -rotate-12 rounded-2xl bg-linear-to-b from-light to-blue p-1.5 opacity-0 shadow-[0_0_60px_rgba(143,179,209,0.5)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:-rotate-3 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:-rotate-3 group-focus-visible:opacity-100 motion-reduce:transition-none max-sm:hidden sm:w-80 [@media(hover:none)]:hidden">
        <Image src={portfolio} alt="" className="h-auto w-full rounded-[10px]" />
      </span>

      {/* one span per letter, each starting a little later than the last */}
      <span aria-hidden>
        {[..."Siddharth"].map((letter, i) => (
          // outer span: drops in on scroll. inner span: jumps on hover.
          <span key={i} data-letter className="inline-block">
            <span
              style={{ transitionDelay: `${i * 35}ms` }}
              className="inline-block transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1.5 group-hover:text-sky group-hover:[text-shadow:0_0_18px_var(--sky)] group-focus-visible:-translate-y-1.5 group-focus-visible:text-sky motion-reduce:transition-none"
            >
              {letter}
            </span>
          </span>
        ))}
      </span>

      {/* a pen stroke under the name */}
      <svg
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        aria-hidden
        className="absolute -bottom-1.5 left-0 h-2.5 w-full overflow-visible fill-none stroke-sky"
      >
        <path
          data-pen
          d="M2 7C22 2 44 11 66 6C80 3 92 4 98 6"
          pathLength="1"
          strokeDasharray="1"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </a>
  );
}
