import Image from "next/image";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import gif from "../public/home.gif";
import { Compare } from "./Compare";
import { GradientBorder } from "./GradientBorder";
import { Motion } from "./Motion";
import { Posts } from "./Posts";
import { Setup } from "./Setup";
import { Reveal } from "./Reveal";
import { Signature } from "./Signature";
import { Tabs } from "./Tabs";
import { Words } from "./Words";

const github = "https://github.com/siddreddy07/shipshot";

// classes that are used more than once
const button =
  "inline-block rounded-full px-6 py-3.5 text-[15px] font-medium transition-transform hover:-translate-y-0.5 active:scale-[0.97]";
const wrap = "mx-auto w-[calc(100%-24px)] max-w-[1168px]";
const bigTitle =
  "font-display text-[clamp(34px,6vw,72px)] leading-none text-balance";
const card = "flex min-w-0 flex-col rounded-2xl bg-[#151515] p-4 lg:rounded-3xl lg:p-[clamp(22px,3vw,36px)]";
const cardTitle = "font-display text-2xl leading-[1.05] lg:text-[clamp(30px,3.4vw,40px)]";
const cardText = "mt-1 text-sm leading-normal text-mute lg:mt-2.5 lg:text-base";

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

      {/* real screenshots of this website, before and after a redesign */}
      <section
        data-panel
        className={`${wrap} rounded-3xl bg-linear-to-b from-light to-blue p-[clamp(12px,4vw,48px)]`}
      >
        <Compare />
      </section>

      <section
        data-section
        className={`${wrap} overflow-x-clip pt-14 lg:pt-[clamp(96px,13vw,168px)]`}
        id="how"
      >
        <h2 data-light className={`${bigTitle} mb-6 lg:mb-12`}>
          <Words text="From a change to a post." />
        </h2>

        <Tabs
          labels={["Build", "Pictures", "Post"]}
          seconds={6}
          barClass="lg:hidden"
          stackClass="max-lg:col-start-1 max-lg:row-start-1"
          hideClass="max-lg:invisible"
          className="grid grid-cols-1 gap-3 lg:grid-cols-[5fr_7fr]"
          panelClasses={["", "", "lg:col-span-2"]}
        >
          <article className={card}>
            <h3 className={cardTitle}>You build something.</h3>
            <p className={`${cardText} mb-4 lg:mb-7`}>Work like you normally do.</p>
            <ul
              data-checks
              className="flex flex-1 flex-col justify-center gap-2"
            >
              {["A new headline", "A glowing button", "A fresh footer"].map(
                (change) => (
                  <li
                    key={change}
                    className="flex items-center gap-3 rounded-[14px] bg-paper px-3 py-2.5 text-sm lg:px-4 lg:py-3.5 lg:text-base"
                  >
                    <span
                      data-dot
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-sky text-paper"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" strokeDasharray="1" />
                      </svg>
                    </span>
                    <span data-text>{change}</span>
                  </li>
                ),
              )}
            </ul>
          </article>

          <article className={card}>
            <h3 className={cardTitle}>shipshot takes the pictures.</h3>
            <p className={`${cardText} mb-4 lg:mb-7`}>
              Before, after and a short moving clip of every screen you changed.
            </p>
            <Image
              src={gif}
              alt="A moving clip of this homepage, recorded by shipshot"
              className="h-auto w-full rounded-[14px]"
              unoptimized
            />
          </article>

          <article className={card}>
            <h3 className={`${cardTitle} mb-7 max-lg:hidden`}>Post it.</h3>
            <Posts />
          </article>
        </Tabs>
      </section>

      {/* the top of this panel is light, so its words and button are dark */}
      <section
        data-section
        className={`${wrap} mt-14 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl bg-linear-to-b from-light to-blue p-4 sm:p-8 lg:mt-[clamp(96px,13vw,168px)] lg:grid-cols-[5fr_7fr] lg:gap-8 lg:p-[clamp(24px,5vw,64px)]`}
        id="try"
      >
        <div className="max-lg:pt-3 max-lg:text-center">
          <h2 data-words className={`${bigTitle} mb-5 text-paper lg:mb-8`}>
            <Words text="Build something. Then show it off." />
          </h2>
          <a className={`${button} bg-paper text-ink`} href={github}>
            Get it on GitHub
          </a>
        </div>
        <div data-float className="mx-auto w-full max-w-[620px] min-w-0 lg:max-w-none">
          <Setup />
        </div>
      </section>

      <footer data-section className={`${wrap} px-2 py-7 lg:py-10`}>
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl">shipshot</span>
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
          <p className="mt-2 text-sm text-mute">© 2026 Siddharth Reddy</p>
        </div>
      </footer>

      <Reveal />
    </>
  );
}
