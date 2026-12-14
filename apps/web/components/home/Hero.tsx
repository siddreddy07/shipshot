import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { GradientBorder } from "./GradientBorder";
import { Motion } from "./Motion";
import { button } from "./shared";

// The headline and its two buttons.
export function Hero() {
  return (
    <Motion>
      <main className="px-6 pt-[clamp(110px,16vh,140px)] pb-11 text-center">
        <h1
          data-rise
          className="mx-auto max-w-[9.5em] font-display text-[clamp(52px,8vw,104px)] leading-none text-balance"
        >
          Shipped something?{" "}
          <AnimatedGradientText colorFrom="var(--light)" colorTo="var(--sky)">
            Post about it.
          </AnimatedGradientText>
        </h1>
        <p data-rise className="mx-auto mt-4 max-w-[34em] text-balance text-[clamp(15px,2vw,19px)] text-mute">
          Ask your coding agent. Our MCP handles the proof.
        </p>
        <div data-rise className="mt-6 flex flex-wrap justify-center gap-2.5">
          <a
            className={`${button} relative shadow-[0_0_24px_rgba(143,179,209,0.45),inset_0_-8px_12px_rgba(143,179,209,0.18)]`}
            href="#try"
          >
            <GradientBorder />
            <AnimatedGradientText colorFrom="var(--light)" colorTo="var(--sky)">
              Try it
            </AnimatedGradientText>
          </a>
          <a className={`${button} bg-[#1e1e1e]`} href="#how">
            How it works
          </a>
        </div>
      </main>
    </Motion>
  );
}
