import Image from "next/image";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import after from "../public/after.png";
import before from "../public/before.png";
import gif from "../public/home.gif";
import { Compare } from "./Compare";
import { Motion } from "./Motion";
import { Setup } from "./Setup";
import { Signature } from "./Signature";

const github = "https://github.com/siddreddy07/shipshot";

// classes that are used more than once
const button =
  "inline-block rounded-full px-6 py-3.5 text-[15px] font-medium transition-transform hover:-translate-y-0.5 active:scale-[0.97]";
const wrap = "mx-auto w-[calc(100%-24px)] max-w-[1168px]";
const bigTitle =
  "font-display text-[clamp(40px,6vw,72px)] leading-none text-balance";
const card = "flex min-w-0 flex-col rounded-3xl bg-[#151515] p-[clamp(22px,3vw,36px)]";
const cardTitle = "font-display text-[clamp(30px,3.4vw,40px)] leading-[1.05]";
const cardText = "mt-2.5 leading-normal text-mute";

export default function Home() {
  return (
    <>
      {/* full width glass: only a blur, no border or fill */}
      <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-[clamp(20px,5vw,64px)] py-3.5 backdrop-blur-[14px]">
        <span className="font-display text-2xl">shipshot</span>
        <a className="py-2 text-sm" href={github}>
          GitHub
        </a>
      </header>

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
              {/* the moving border: a gradient with its middle cut out */}
              <span
                aria-hidden
                className="animate-gradient absolute inset-0 rounded-[inherit] bg-linear-to-r from-light via-blue to-light bg-size-[300%_100%] p-[2px]"
                style={{
                  mask: "linear-gradient(#fff 0 0) content-box exclude, linear-gradient(#fff 0 0)",
                }}
              />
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

      {/* real screenshots of this website, before and after a redesign */}
      <section
        className={`${wrap} rounded-3xl bg-linear-to-b from-light to-blue p-[clamp(12px,4vw,48px)]`}
      >
        <Compare />
      </section>

      <section className={`${wrap} pt-[clamp(96px,13vw,168px)]`} id="how">
        <h2 className={`${bigTitle} mb-12`}>From a change to a post.</h2>

        <div className="grid grid-cols-1 gap-3 min-[800px]:grid-cols-[5fr_7fr]">
          <article className={card}>
            <h3 className={cardTitle}>You build something.</h3>
            <p className={`${cardText} mb-7`}>Work like you normally do.</p>
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {["A new headline", "A glowing button", "A fresh footer"].map(
                (change) => (
                  <li key={change} className="rounded-[14px] bg-paper px-5 py-4">
                    ✓ {change}
                  </li>
                ),
              )}
            </ul>
          </article>

          <article className={card}>
            <h3 className={cardTitle}>shipshot takes the pictures.</h3>
            <p className={`${cardText} mb-7`}>
              Before, after and a short moving clip of every screen you changed.
            </p>
            <Image
              src={gif}
              alt="A moving clip of this homepage, recorded by shipshot"
              className="h-auto w-full rounded-[14px]"
              unoptimized
            />
          </article>

          <article
            className={`${card} items-center gap-6 min-[800px]:col-span-2 min-[800px]:grid min-[800px]:grid-cols-[5fr_7fr]`}
          >
            <div className="self-start min-[800px]:self-center">
              <h3 className={cardTitle}>You post it.</h3>
              <p className={cardText}>Add your words and share it.</p>
            </div>
            {/* what the post looks like with the pictures attached */}
            <div className="rounded-2xl bg-paper p-[clamp(18px,2.5vw,28px)]">
              <p className="mb-4 text-[clamp(16px,2vw,20px)] leading-snug">
                Day 12: gave the homepage some colour. It finally looks awake.
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <Image
                  src={before}
                  alt="The homepage before"
                  className="h-auto w-full rounded-[10px] border border-[#262626]"
                />
                <Image
                  src={after}
                  alt="The homepage after"
                  className="h-auto w-full rounded-[10px] border border-[#262626]"
                />
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* the top of this panel is light, so its words and button are dark */}
      <section
        className={`${wrap} mt-[clamp(96px,13vw,168px)] grid grid-cols-1 items-center gap-8 rounded-3xl bg-linear-to-b from-light to-blue p-[clamp(24px,5vw,64px)] min-[800px]:grid-cols-[5fr_7fr]`}
        id="try"
      >
        <div>
          <h2 className={`${bigTitle} mb-8 text-paper`}>
            Build something. Then show it off.
          </h2>
          <a className={`${button} bg-paper text-ink`} href={github}>
            Get it on GitHub
          </a>
        </div>
        <Setup />
      </section>

      <footer className={`${wrap} px-2 py-10`}>
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl">shipshot</span>
          <a className="text-sm" href={github}>
            GitHub
          </a>
        </div>

        <div className="mt-8 border-t border-[#262626] pt-8 text-center">
          <p className="font-display text-2xl">
            Made with creativity by <Signature />.
          </p>
          <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-relaxed text-mute">
            Disclaimer: shipshot is still being built, including its MCP server.
            The sample post on this page was written by hand.
          </p>
          <p className="mt-2 text-sm text-mute">© 2026 Siddharth Reddy</p>
        </div>
      </footer>
    </>
  );
}
